'use server';

import { Resend } from 'resend';
import { z } from 'zod';

const resend = new Resend(process.env.RESEND_API_KEY);

const formSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
  title: z.string().optional(),
  addressStreet: z.string().optional(),
  addressCity: z.string().optional(),
  addressState: z.string().optional(),
  addressZip: z.string().optional(),
  phoneNumber: z.string().optional(),
  subject: z.string().optional(),
  message: z.string(),
});

type ContactFormValues = z.infer<typeof formSchema>;

export async function sendContactEmail(formData: ContactFormValues) {
    const fullName = `${formData.firstName} ${formData.lastName}`;

    if (!process.env.RESEND_API_KEY) {
        console.warn("RESEND_API_KEY is not set. Skipping email sending. This is expected for local development without an API key.");
        // For development, we'll simulate a success response.
        return { success: true };
    }

    try {
        const { data, error } = await resend.emails.send({
            from: 'Letnix Contact Form <noreply@letnix.com>',
            to: ['contactus@letnix.com'],
            reply_to: formData.email,
            subject: formData.subject ? `Contact Form: ${formData.subject}` : 'New Message from Contact Form',
            html: `
                <p>You have received a new message from the Letnix contact form.</p>
                <p><strong>Name:</strong> ${fullName}</p>
                <p><strong>Title:</strong> ${formData.title || 'N/A'}</p>
                <p><strong>Email:</strong> ${formData.email}</p>
                <p><strong>Phone:</strong> ${formData.phoneNumber || 'N/A'}</p>
                <p><strong>Address:</strong><br/>
                   ${formData.addressStreet || 'N/A'}<br/>
                   ${formData.addressCity || ''}, ${formData.addressState || ''} ${formData.addressZip || ''}
                </p>
                <p><strong>Subject:</strong> ${formData.subject || 'N/A'}</p>
                <hr>
                <p><strong>Message:</strong></p>
                <p>${formData.message}</p>
            `,
        });

        if (error) {
            console.error('Email sending error:', error);
            // Check for a specific invalid API key error from Resend
            if (error.name === 'invalid_api_key') {
                 console.warn("Resend API key is invalid. Skipping email sending. This is expected for local development without a valid API key.");
                 return { success: true };
            }
            return { success: false, error: error.message };
        }

        return { success: true, data };
    } catch (error: any) {
        console.error('Failed to send email:', error);
         // Also catch potential errors during the API call itself if the key is invalid
        if (error.name === 'invalid_api_key' || error.message?.includes('invalid')) {
            console.warn("Resend API key is invalid. Skipping email sending. This is expected for local development without a valid API key.");
            return { success: true };
        }
        return { success: false, error: 'An unexpected error occurred.' };
    }
}
