'use server';

import { Resend } from 'resend';

interface RegistrationInfo {
  firstName: string;
  lastName: string;
  email: string;
  companyName: string;
  title: string;
  addressStreet: string;
  addressCity: string;
  addressState: string;
  addressZip: string;
}

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendRegistrationEmail(userInfo: RegistrationInfo) {
    if (!process.env.RESEND_API_KEY) {
        console.warn("RESEND_API_KEY is not set. Skipping registration notification email.");
        return { success: true };
    }
    
    try {
        const { data, error } = await resend.emails.send({
            from: 'Letnix IT Marketplace <noreply@letnix.com>',
            to: ['contactus@letnix.com'],
            subject: 'New User Registration on Letnix',
            html: `
                <p>A new user has registered on the Letnix platform.</p>
                <p><strong>Name:</strong> ${userInfo.firstName} ${userInfo.lastName}</p>
                <p><strong>Title:</strong> ${userInfo.title}</p>
                <p><strong>Email:</strong> ${userInfo.email}</p>
                <p><strong>Company:</strong> ${userInfo.companyName}</p>
                <p><strong>Physical Address:</strong><br/>
                   ${userInfo.addressStreet}<br/>
                   ${userInfo.addressCity}, ${userInfo.addressState} ${userInfo.addressZip}
                </p>
            `,
        });

        if (error) return { success: false, error: error.message };
        return { success: true, data };
    } catch (error: any) {
        return { success: false, error: 'Registration email dispatch error.' };
    }
}
