
'use server';

import { revalidatePath } from 'next/cache';
import { initializeFirebase as initializeFirebaseAdmin } from '@/firebase/server';
import { getFirestore } from 'firebase-admin/firestore';
import { z } from 'zod';

const testimonialSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Name is required'),
  title: z.string().min(1, 'Title is required'),
  testimonial: z.string().min(10, 'Testimonial must be at least 10 characters'),
  avatar: z.string().url('Must be a valid URL'),
  imageHint: z.string().optional(),
});

type TestimonialFormValues = z.infer<typeof testimonialSchema>;

export async function addOrUpdateTestimonial(formData: TestimonialFormValues) {
  try {
    const validatedData = testimonialSchema.parse(formData);
    const { id, ...data } = validatedData;
    
    initializeFirebaseAdmin();
    const firestore = getFirestore();
    const collectionRef = firestore.collection('testimonials');

    const docId = id || collectionRef.doc().id;
    
    const dataToSave = {
        ...data,
        createdAt: new Date(),
    };

    await collectionRef.doc(docId).set(dataToSave, { merge: true });

    revalidatePath('/');
    revalidatePath('/dashboard/admin/homepage');
    return { success: true, id: docId };

  } catch (error: any) {
    console.error("Error saving testimonial:", error);
    if (error instanceof z.ZodError) {
      return { success: false, error: "Invalid data provided." };
    }
    return { success: false, error: error.message || 'Failed to save testimonial.' };
  }
}

export async function deleteTestimonial(id: string) {
    try {
        initializeFirebaseAdmin();
        const firestore = getFirestore();
        await firestore.collection('testimonials').doc(id).delete();

        revalidatePath('/');
        revalidatePath('/dashboard/admin/homepage');
        return { success: true };
    } catch (error: any) {
        console.error("Error deleting testimonial:", error);
        return { success: false, error: error.message || 'Failed to delete testimonial.' };
    }
}


const homepageContentSchema = z.object({
  id: z.string().min(1),
  imageUrl: z.string().url('Must be a valid URL.'),
  imageHint: z.string().min(1, 'Image hint is required.'),
});

type HomepageContentFormValues = z.infer<typeof homepageContentSchema>;

export async function updateHomepageContent(formData: HomepageContentFormValues) {
  try {
    const { id, ...data } = homepageContentSchema.parse(formData);
    
    initializeFirebaseAdmin();
    const firestore = getFirestore();
    const docRef = firestore.collection('homepageContent').doc(id);

    const dataToSave = {
        ...data,
        updatedAt: new Date(),
    };

    await docRef.set(dataToSave, { merge: true });

    revalidatePath('/');
    revalidatePath('/dashboard/admin/homepage');
    return { success: true };

  } catch (error: any) {
    console.error("Error saving homepage content:", error);
    if (error instanceof z.ZodError) {
      const formattedErrors = error.flatten().fieldErrors;
      return { success: false, error: "Invalid data provided.", errors: formattedErrors };
    }
    return { success: false, error: error.message || 'Failed to save content.' };
  }
}

    
