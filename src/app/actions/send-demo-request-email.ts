'use server';

import { Resend } from 'resend';
import { z } from 'zod';

const resend = new Resend(process.env.RESEND_API_KEY);

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  company: z.string().optional(),
  productName: z.string(),
});

type DemoRequestFormValues = z.infer<typeof formSchema>;

export async function sendDemoRequestEmail(formData: DemoRequestFormValues) {
    if (!process.env.RESEND_API_KEY) {
        console.warn("RESEND_API_KEY is not set. Skipping email sending.");
        // For development, we'll simulate a success response.
        return { success: true };
    }

    try {
        const { data, error } = await resend.emails.send({
            from: 'Letnix Demo Request <noreply@letnix.com>',
            to: ['contactus@letnix.com'],
            reply_to: formData.email,
            subject: `New Demo Request for ${formData.productName}`,
            html: `
                <p>You have received a new demo request for the following product:</p>
                <p><strong>Product:</strong> ${formData.productName}</p>
                <hr>
                <p><strong>Requester Details:</strong></p>
                <p><strong>Name:</strong> ${formData.name}</p>
                <p><strong>Email:</strong> ${formData.email}</p>
                <p><strong>Company:</strong> ${formData.company || 'N/A'}</p>
            `,
        });

        if (error) {
            console.error('Demo request email sending error:', error);
            if (error.name === 'invalid_api_key') {
                 console.warn("Resend API key is invalid. Skipping email sending.");
                 return { success: true };
            }
            return { success: false, error: error.message };
        }

        return { success: true, data };
    } catch (error: any) {
        console.error('Failed to send demo request email:', error);
        if (error.name === 'invalid_api_key' || error.message?.includes('invalid')) {
            console.warn("Resend API key is invalid. Skipping email sending.");
            return { success: true };
        }
        return { success: false, error: 'An unexpected error occurred.' };
    }
}
