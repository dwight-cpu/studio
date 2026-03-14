'use server';

import { revalidatePath } from 'next/cache';
import { initializeFirebase as initializeFirebaseAdmin } from '@/firebase/server';
import { getFirestore as getFirestoreAdmin } from 'firebase-admin/firestore';
import { getAuth as getAuthAdmin } from 'firebase-admin/auth';
import { z } from 'zod';

const roleSchema = z.enum(['Admin', 'Seller', 'Buyer', 'Support']);

/**
 * Placeholder for legacy invitation logic.
 * Note: Invitations are now managed via client-side Firestore for better performance and reliability.
 */
export async function inviteUser(formData: { email: string; role: string }) {
    console.log("Legacy invitation action called. Redirecting to client-side logic.");
    return { success: false, error: 'Legacy action deprecated. Use client-side invitation logic.' };
}

export async function updateUserRole(userId: string, role: string) {
    try {
        const validatedRole = roleSchema.parse(role);
        
        initializeFirebaseAdmin();
        const firestore = getFirestoreAdmin();
        const auth = getAuthAdmin();

        const userDocRef = firestore.collection('users').doc(userId);
        // Firestore update is the primary source of truth for rules
        await userDocRef.update({ role: validatedRole });

        // Attempt Auth claim update, but don't block on it as identity services can be unstable
        try {
            const claims = validatedRole === 'Admin' ? { admin: true } : {};
            await auth.setCustomUserClaims(userId, claims);
        } catch (authError) {
            console.warn("Identity Service claim sync failed (non-blocking):", authError);
            // We continue because the Firestore role field is checked by rules as a fallback
        }

        revalidatePath('/dashboard/admin/users');
        return { success: true, message: `Access level for identity updated to ${validatedRole}.` };

    } catch (error: any) {
        console.error("Error updating user role:", error);
        return { success: false, error: error.message || 'Failed to update access level.' };
    }
}

export async function deleteUser(userId: string) {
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
