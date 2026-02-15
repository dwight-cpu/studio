
'use server';

import { revalidatePath } from 'next/cache';
import { initializeFirebase as initializeFirebaseAdmin } from '@/firebase/server';
import { getFirestore } from 'firebase-admin/firestore';
import { z } from 'zod';
import { getAuth } from 'firebase-auth';
import { useUser } from '@/firebase';

const advertisementSchema = z.object({
  companyName: z.string().min(1, 'Company Name is required'),
  adCopy: z.string().min(10, 'Ad copy must be at least 10 characters'),
  imageUrl: z.string().url('A valid image URL is required'),
  imageHint: z.string().optional(),
  targetUrl: z.string().url('A valid target URL is required'),
  advertiserId: z.string().min(1, 'Advertiser ID is missing'),
});

type AdvertisementFormValues = z.infer<typeof advertisementSchema>;

export async function submitAdvertisement(formData: AdvertisementFormValues) {
  try {
    const validatedData = advertisementSchema.parse(formData);
    
    initializeFirebaseAdmin();
    const firestore = getFirestore();
    const collectionRef = firestore.collection('advertisements');

    const docId = collectionRef.doc().id;
    
    const dataToSave = {
        ...validatedData,
        id: docId,
        status: 'pending',
        createdAt: new Date(),
    };

    await collectionRef.doc(docId).set(dataToSave, { merge: true });

    revalidatePath('/dashboard/admin/advertisements');
    return { success: true, id: docId };

  } catch (error: any) {
    console.error("Error submitting advertisement:", error);
    if (error instanceof z.ZodError) {
      return { success: false, error: "Invalid data provided." };
    }
    return { success: false, error: error.message || 'Failed to submit advertisement.' };
  }
}
