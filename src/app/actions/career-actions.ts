
'use server';

import { revalidatePath } from 'next/cache';
import { initializeFirebase as initializeFirebaseAdmin } from '@/firebase/server';
import { getFirestore } from 'firebase-admin/firestore';
import { z } from 'zod';

const applicationSchema = z.object({
  jobId: z.string(),
  jobTitle: z.string(),
  applicantUid: z.string(),
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  resumeSource: z.enum(['file', 'link']),
  resumeUrl: z.string().optional(),
  resumeStoragePath: z.string().optional(),
  coverLetter: z.string().min(10, 'Cover letter must be at least 10 characters'),
});

type ApplicationFormValues = z.infer<typeof applicationSchema>;

export async function submitJobApplication(formData: ApplicationFormValues) {
  try {
    const validatedData = applicationSchema.parse(formData);
    
    initializeFirebaseAdmin();
    const firestore = getFirestore();
    const collectionRef = firestore.collection('jobApplications');

    const docId = collectionRef.doc().id;
    
    const dataToSave = {
        ...validatedData,
        id: docId,
        status: 'pending',
        createdAt: new Date(),
    };

    await collectionRef.doc(docId).set(dataToSave);

    // Also create a notification for the Admin
    await firestore.collection('notifications').add({
        type: 'JOB_APPLICATION',
        title: 'New Job Application',
        message: `${validatedData.name} applied for ${validatedData.jobTitle}`,
        applicationId: docId,
        read: false,
        createdAt: new Date()
    });

    revalidatePath('/dashboard');
    return { success: true, id: docId };

  } catch (error: any) {
    console.error("Error submitting application:", error);
    return { success: false, error: error.message || 'Failed to submit application.' };
  }
}
