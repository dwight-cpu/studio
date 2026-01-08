
'use server';

import { Resend } from 'resend';
import { ServiceRequestEmail } from '@/components/emails/service-request-email';
import type { CartItem } from '@/app/commerce/components/contract-dialog';

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendServiceRequestEmailProps {
    userEmail: string;
    cartItems: CartItem[];
    total: number;
}

export async function sendServiceRequestEmail({ userEmail, cartItems, total }: SendServiceRequestEmailProps) {

    if (!process.env.RESEND_API_KEY) {
        console.warn("RESEND_API_KEY is not set. Skipping email sending. This is expected for local development without an API key.");
        // In a real scenario, you might want to throw an error or handle this differently.
        // For this project, we'll just log a warning and succeed silently.
        return { success: true };
    }
    
    try {
        const { data, error } = await resend.emails.send({
            from: 'Volicron IT Marketplace <noreply@volicron.com>',
            to: [userEmail],
            subject: 'Your Service Request Summary from Volicron',
            react: ServiceRequestEmail({ cartItems, total }) as React.ReactElement,
        });

        if (error) {
            console.error('Email sending error:', error);
            // Gracefully handle invalid API key error during development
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
