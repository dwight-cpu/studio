
'use server';

import { revalidatePath } from 'next/cache';
import { initializeFirebase as initializeFirebaseAdmin } from '@/firebase/server';
import { getFirestore as getFirestoreAdmin } from 'firebase-admin/firestore';
import { getAuth as getAuthAdmin } from 'firebase-admin/auth';
import { getStorage as getAdminStorage } from 'firebase-admin/storage';
import { z } from 'zod';
import { firebaseConfig } from '@/firebase/config';

const roleSchema = z.enum(['Admin', 'Seller', 'Buyer', 'Support']);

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
    
