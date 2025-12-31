"use server";

import { initializeFirebase } from '@/firebase/server';
import { z } from 'zod';
import { getAuth } from 'firebase-admin/auth';

const registerSchema = z.object({
  displayName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  companyName: z.string().min(2, "Company name must be at least 2 characters."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export async function registerUser(input: RegisterInput): Promise<{ success: boolean; message: string }> {
  try {
    const validatedData = registerSchema.parse(input);
    
    const { firebaseApp } = initializeFirebase();
    const auth = getAuth(firebaseApp);

    const userRecord = await auth.createUser({
      email: validatedData.email,
      password: validatedData.password,
      displayName: validatedData.displayName,
    });

    // Here you could also save the companyName to Firestore in a 'users' collection
    // with the userRecord.uid as the document ID.

    console.log("Successfully created new user:", userRecord.uid);
    return { success: true, message: "Registration successful!" };

  } catch (error: any) {
    console.error("Registration failed:", error);
    
    let errorMessage = "An unexpected error occurred. Please try again.";
    if (error.code === 'auth/email-already-exists') {
      errorMessage = "This email is already in use. Please try another one.";
    } else if (error instanceof z.ZodError) {
      errorMessage = "Invalid form data.";
    }
    
    return { success: false, message: errorMessage };
  }
}
