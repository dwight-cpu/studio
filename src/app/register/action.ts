"use server";

import { z } from 'zod';

const registerSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  companyName: z.string().min(2, "Company name must be at least 2 characters."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export async function registerUser(input: RegisterInput): Promise<{ success: boolean; message: string }> {
  try {
    const validatedData = registerSchema.parse(input);
    
    // In a real application, you would implement the logic to send an email here.
    // For this prototype, we'll just log the action to the console.
    console.log("New user registration received:");
    console.log(validatedData);
    console.log("Simulating sending registration email to contactus@volicron.com");

    return { success: true, message: "Registration successful! A confirmation has been sent to your email." };
  } catch (error) {
    console.error("Registration failed:", error);
    if (error instanceof z.ZodError) {
      return { success: false, message: "Invalid form data." };
    }
    return { success: false, message: "An unexpected error occurred. Please try again." };
  }
}
