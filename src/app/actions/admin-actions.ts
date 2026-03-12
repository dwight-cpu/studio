'use server';

import { revalidatePath } from 'next/cache';
import { initializeFirebase as initializeFirebaseAdmin } from '@/firebase/server';
import { getFirestore as getFirestoreAdmin } from 'firebase-admin/firestore';
import { getAuth as getAuthAdmin } from 'firebase-admin/auth';
import { getStorage as getAdminStorage } from 'firebase-admin/storage';
import { z } from 'zod';
import { firebaseConfig } from '@/firebase/config';

const roleSchema = z.enum(['Admin', 'Seller', 'Buyer', 'Support']);
const inviteUserSchema = z.object({
  email: z.string().email(),
  role: roleSchema,
});


export async function inviteUser(formData: { email: string; role: string }) {
  try {
    const { email, role } = inviteUserSchema.parse(formData);
    
    initializeFirebaseAdmin();
    const auth = getAuthAdmin();
    const firestore = getFirestoreAdmin();

    // Check if user already exists
    try {
        const existingUser = await auth.getUserByEmail(email);
        if (existingUser) {
            return { success: false, error: 'User with this email already exists in our directory.' };
        }
    } catch (error: any) {
        if (error.code !== 'auth/user-not-found') {
            throw error;
        }
    }

    // 1. Create user in Auth
    const userRecord = await auth.createUser({
      email: email,
      emailVerified: true,
    });

    // 2. Create user profile in Firestore
    const userDocRef = firestore.collection('users').doc(userRecord.uid);
    const profileData = {
        id: userRecord.uid,
        displayName: email.split('@')[0],
        email: email,
        role: role,
    };
    await userDocRef.set(profileData);

    // 3. Set custom claims if admin
    if (role === 'Admin') {
      await auth.setCustomUserClaims(userRecord.uid, { admin: true });
    }
    
    revalidatePath('/dashboard/admin/users');
    return { success: true, message: `Identity ${email} successfully provisioned as ${role}.` };

  } catch (error: any) {
    console.error("Error inviting user:", error);
    if (error.message?.includes('access token') || error.code === 14 || error.code === 'UNAVAILABLE') {
        return { success: false, error: 'Identity Service connection failed. This may be a transient network issue. Please retry.' };
    }
    return { success: false, error: error.message || 'Failed to provision identity.' };
  }
}


export async function updateUserRole(userId: string, role: string) {
    try {
        const validatedRole = roleSchema.parse(role);
        
        initializeFirebaseAdmin();
        const firestore = getFirestoreAdmin();
        const auth = getAuthAdmin();

        const userDocRef = firestore.collection('users').doc(userId);
        await userDocRef.update({ role: validatedRole });

        const claims = validatedRole === 'Admin' ? { admin: true } : {};
        // Attempt update with increased resilience logic
        await auth.setCustomUserClaims(userId, claims);

        revalidatePath('/dashboard/admin/users');
        return { success: true, message: `Access level for identity updated to ${validatedRole}.` };

    } catch (error: any) {
        console.error("Error updating user role:", error);
        // Improved error reporting for transient service account/network issues
        if (error.message?.includes('access token') || error.code === 14 || error.code === 'UNAVAILABLE') {
            return { success: false, error: 'Identity Service synchronization failed. The service is temporarily unreachable. Please wait a moment and retry.' };
        }
        return { success: false, error: error.message || 'Failed to update access level.' };
    }
}

export async function deleteUser(userId: string) {
    try {
        initializeFirebaseAdmin();
        const firestore = getFirestoreAdmin();
        const auth = getAuthAdmin();

        await auth.deleteUser(userId);
        await firestore.collection('users').doc(userId).delete();

        revalidatePath('/dashboard/admin/users');
        return { success: true, message: 'Identity permanently purged from directory.' };
    } catch (error: any) {
        console.error("Error deleting user:", error);
        if (error.message?.includes('access token') || error.code === 14) {
            return { success: false, error: 'Identity Service connection error.' };
        }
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
