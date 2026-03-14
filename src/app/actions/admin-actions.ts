'use server';

import { revalidatePath } from 'next/cache';
import { initializeFirebase as initializeFirebaseAdmin } from '@/firebase/server';
import { getFirestore as getFirestoreAdmin } from 'firebase-admin/firestore';
import { getAuth as getAuthAdmin } from 'firebase-admin/auth';
import { z } from 'zod';

const roleSchema = z.enum(['Admin', 'Seller', 'Buyer', 'Support']);

/**
 * Updates a user's role in both Firestore and Firebase Auth custom claims.
 * Hardened to prevent the "payload must be an object" error by verifying all inputs.
 */
export async function updateUserRole(userId: string, role: string) {
    if (!userId) {
        return { success: false, error: 'User identity is required for access level update.' };
    }

    try {
        const validatedRole = roleSchema.parse(role);
        
        initializeFirebaseAdmin();
        const firestore = getFirestoreAdmin();
        const auth = getAuthAdmin();

        const userDocRef = firestore.collection('users').doc(userId);
        
        // 1. Update Firestore (Primary source of truth for security rules)
        await userDocRef.update({ 
            role: validatedRole,
            updatedAt: new Date() 
        });

        // 2. Sync Custom Claims (Secondary speed-optimization for rules)
        // We wrap this in its own try/catch to ensure standard Firestore updates succeed
        // even if the identity service is under heavy load.
        try {
            const claims = validatedRole === 'Admin' ? { admin: true } : { admin: false };
            // Ensure claims is a plain object and not null
            if (claims && typeof claims === 'object') {
                await auth.setCustomUserClaims(userId, claims);
            }
        } catch (authError) {
            console.warn("Identity Service claim sync failed (non-blocking):", authError);
        }

        revalidatePath('/dashboard/admin/users');
        return { success: true, message: `Access level for identity updated to ${validatedRole}.` };

    } catch (error: any) {
        console.error("Error updating user role:", error);
        return { success: false, error: error.message || 'Failed to update access level.' };
    }
}

export async function deleteUser(userId: string) {
    if (!userId) return { success: false, error: 'Identity ID missing.' };

    try {
        initializeFirebaseAdmin();
        const firestore = getFirestoreAdmin();
        const auth = getAuthAdmin();

        try {
            await auth.deleteUser(userId);
        } catch (e) {
            console.warn("Auth deletion failed, proceeding with Firestore cleanup:", e);
        }
        await firestore.collection('users').doc(userId).delete();

        revalidatePath('/dashboard/admin/users');
        return { success: true, message: 'Identity permanently purged from directory.' };
    } catch (error: any) {
        console.error("Error deleting user:", error);
        return { success: false, error: error.message || 'Failed to purge identity.' };
    }
}

const adStatusSchema = z.enum(['approved', 'rejected']);

export async function updateAdvertisementStatus(adId: string, status: 'approved' | 'rejected') {
    try {
        const validatedStatus = adStatusSchema.parse(status);
        initializeFirebaseAdmin();
        const firestore = getFirestoreAdmin();
        
        const adRef = firestore.collection('advertisements').doc(adId);
        await adRef.update({
            status: validatedStatus
        });

        const publicAdRef = firestore.collection('publicContent').doc('currentAdvertisement');
        if (validatedStatus === 'approved') {
            const adDoc = await adRef.get();
            if (adDoc.exists) {
                await publicAdRef.set(adDoc.data()!);
            }
        } else {
            const publicAdDoc = await publicAdRef.get();
            if (publicAdDoc.exists && publicAdDoc.data()?.id === adId) {
                await publicAdRef.delete();
            }
        }
        
        revalidatePath('/dashboard/admin/advertisements');
        revalidatePath('/commerce');
        return { success: true, message: `Campaign status updated to ${validatedStatus}.` };
    } catch (error: any) {
        console.error("Error updating ad status:", error);
        return { success: false, error: error.message || 'Campaign moderation failed.' };
    }
}

export async function deleteAdvertisement(adId: string) {
    try {
        initializeFirebaseAdmin();
        const firestore = getFirestoreAdmin();
        await firestore.collection('advertisements').doc(adId).delete();

        const publicAdRef = firestore.collection('publicContent').doc('currentAdvertisement');
        const publicAdDoc = await publicAdRef.get();
        if (publicAdDoc.exists && publicAdDoc.data()?.id === adId) {
            await publicAdRef.delete();
        }

        revalidatePath('/dashboard/admin/advertisements');
        revalidatePath('/commerce');
        return { success: true, message: 'Campaign purged.' };
    } catch (error: any) {
        console.error("Error deleting advertisement:", error);
        return { success: false, error: error.message || 'Campaign purge failed.' };
    }
}
