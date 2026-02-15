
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
            return { success: false, error: 'User with this email already exists.' };
        }
    } catch (error: any) {
        if (error.code !== 'auth/user-not-found') {
            throw error; // Re-throw unexpected errors
        }
        // User does not exist, which is what we want. Continue.
    }

    // 1. Create user in Auth
    const userRecord = await auth.createUser({
      email: email,
      emailVerified: true, // Marking as verified since it's an admin action.
    });

    // 2. Create user profile in Firestore
    const userDocRef = firestore.collection('users').doc(userRecord.uid);
    const profileData = {
        id: userRecord.uid,
        displayName: email.split('@')[0], // Default display name
        email: email,
        role: role,
    };
    await userDocRef.set(profileData);

    // 3. Set custom claims if admin
    if (role === 'Admin') {
      await auth.setCustomUserClaims(userRecord.uid, { admin: true });
    }
    
    revalidatePath('/dashboard/admin/users');
    return { success: true, message: `Successfully invited ${email} as a(n) ${role}. They need to use the 'Forgot Password' link to set their password.` };

  } catch (error: any) {
    console.error("Error inviting user:", error);
    if (error instanceof z.ZodError) {
      return { success: false, error: "Invalid email or role provided." };
    }
    return { success: false, error: error.message || 'Failed to invite user.' };
  }
}


export async function updateUserRole(userId: string, role: string) {
    try {
        const validatedRole = roleSchema.parse(role);
        
        initializeFirebaseAdmin();
        const firestore = getFirestoreAdmin();

        const userDocRef = firestore.collection('users').doc(userId);
        await userDocRef.update({ role: validatedRole });

        // Setting custom claims requires the Admin SDK, which this environment supports.
        const auth = getAuthAdmin();
        // Ensure the role is one of the allowed values for security.
        const claims = validatedRole === 'Admin' ? { admin: true } : {};
        await auth.setCustomUserClaims(userId, claims);

        revalidatePath('/dashboard/admin/users');
        return { success: true, message: `User role updated to ${validatedRole}.` };

    } catch (error: any) {
        console.error("Error updating user role:", error);
        if (error instanceof z.ZodError) {
             return { success: false, error: "Invalid role selected." };
        }
        return { success: false, error: error.message || 'Failed to update user role.' };
    }
}

export async function deleteUser(userId: string) {
    try {
        initializeFirebaseAdmin();
        const firestore = getFirestoreAdmin();
        const auth = getAuthAdmin();

        // Delete from Firebase Authentication
        await auth.deleteUser(userId);

        // Delete from Firestore
        await firestore.collection('users').doc(userId).delete();

        revalidatePath('/dashboard/admin/users');
        return { success: true, message: 'User deleted successfully.' };
    } catch (error: any) {
        console.error("Error deleting user:", error);
        return { success: false, error: error.message || 'Failed to delete user.' };
    }
}

export async function uploadCompanyLogo(formData: FormData) {
    try {
        const file = formData.get('logo') as File | null;
        const logoPath = formData.get('logoPath') as string | null;

        if (!file || !logoPath) {
            throw new Error('File or logo path not provided in FormData.');
        }

        initializeFirebaseAdmin();
        const storage = getAdminStorage();
        const bucket = storage.bucket(firebaseConfig.storageBucket);

        // Convert the file to a buffer to upload with the Admin SDK
        const buffer = Buffer.from(await file.arrayBuffer());

        const storageFile = bucket.file(logoPath);
        await storageFile.save(buffer, {
            contentType: file.type,
            public: true, // Make the file publicly readable
        });
        
        // Revalidate paths to ensure the new logo is fetched on the client
        revalidatePath('/dashboard/admin/company-logos');
        revalidatePath('/services');
        revalidatePath('/commerce');
        
        return { success: true, message: `Logo uploaded successfully to ${logoPath}` };
    } catch (error: any) {
        console.error("Error uploading company logo:", error);
        return { success: false, error: error.message || 'Failed to upload logo.' };
    }
}

export async function deleteCompanyLogo(logoPath: string) {
    try {
        initializeFirebaseAdmin();
        const storage = getAdminStorage();
        const bucket = storage.bucket(firebaseConfig.storageBucket);

        await bucket.file(logoPath).delete({ ignoreNotFound: true });

        revalidatePath('/dashboard/admin/company-logos');
        revalidatePath('/services');
        revalidatePath('/commerce');

        return { success: true, message: `Logo deleted successfully from ${logoPath}` };
    } catch (error: any) {
        console.error("Error deleting company logo:", error);
        return { success: false, error: error.message || 'Failed to delete logo.' };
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

        // Update the public document that holds the currently approved ad
        const publicAdRef = firestore.collection('publicContent').doc('currentAdvertisement');
        if (validatedStatus === 'approved') {
            const adDoc = await adRef.get();
            if (adDoc.exists) {
                // Set the approved ad to the public document
                await publicAdRef.set(adDoc.data()!);
            }
        } else {
            // If the ad being rejected/updated is the one currently public, delete it.
            const publicAdDoc = await publicAdRef.get();
            if (publicAdDoc.exists && publicAdDoc.data()?.id === adId) {
                await publicAdRef.delete();
            }
        }
        
        revalidatePath('/dashboard/admin/advertisements');
        revalidatePath('/commerce');
        return { success: true, message: `Ad status updated to ${validatedStatus}.` };
    } catch (error: any) {
        console.error("Error updating ad status:", error);
        return { success: false, error: error.message || 'Failed to update ad status.' };
    }
}

export async function deleteAdvertisement(adId: string) {
    try {
        initializeFirebaseAdmin();
        const firestore = getFirestoreAdmin();
        await firestore.collection('advertisements').doc(adId).delete();

        // Also check if this ad was the public one and delete it if so.
        const publicAdRef = firestore.collection('publicContent').doc('currentAdvertisement');
        const publicAdDoc = await publicAdRef.get();
        if (publicAdDoc.exists && publicAdDoc.data()?.id === adId) {
            await publicAdRef.delete();
        }

        revalidatePath('/dashboard/admin/advertisements');
        revalidatePath('/commerce');
        return { success: true, message: 'Advertisement deleted.' };
    } catch (error: any) {
        console.error("Error deleting advertisement:", error);
        return { success: false, error: error.message || 'Failed to delete advertisement.' };
    }
}
