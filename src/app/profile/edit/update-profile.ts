
'use server';

import { initializeFirebase } from '@/firebase/server';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { z } from 'zod';

const updateProfileSchema = z.object({
  uid: z.string(),
  displayName: z.string().min(2, "Full name must be at least 2 characters."),
  title: z.string().min(2, "Title must be at least 2 characters."),
  companyName: z.string().min(2, "Company name must be at least 2 characters."),
  phoneNumber: z.string().optional(),
  location: z.string().optional(),
});

type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

export async function updateProfileAction(
  data: UpdateProfileInput
): Promise<{ success: boolean; error?: string }> {
  try {
    const validation = updateProfileSchema.safeParse(data);
    if (!validation.success) {
      return { success: false, error: validation.error.errors.map(e => e.message).join(', ') };
    }

    const { uid, displayName, title, companyName, phoneNumber, location } = validation.data;
    
    // Initialize Firebase Admin SDK
    initializeFirebase();
    const auth = getAuth();
    const firestore = getFirestore();

    // Start both updates in parallel
    const authUpdatePromise = auth.updateUser(uid, {
      displayName: displayName || '', // Ensure displayName is not null
    });

    const firestoreUpdatePromise = firestore.collection('users').doc(uid).set({
      displayName: displayName,
      title: title,
      companyName: companyName,
      phoneNumber: phoneNumber || null,
      location: location || null,
    }, { merge: true });

    // Wait for both to complete
    await Promise.all([authUpdatePromise, firestoreUpdatePromise]);

    return { success: true };
  } catch (error: any) {
    console.error('Error updating profile:', error);
    let errorMessage = 'An unexpected error occurred while updating your profile.';
    if (error.code) {
      switch (error.code) {
        case 'auth/user-not-found':
          errorMessage = 'User not found. Unable to update profile.';
          break;
        case 'permission-denied':
             errorMessage = 'You do not have permission to perform this action.';
             break;
        default:
          errorMessage = error.message;
      }
    }
    return { success: false, error: errorMessage };
  }
}
