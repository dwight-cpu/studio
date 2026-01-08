
import type { Metadata } from 'next';
import './globals.css';
import { AppLayout } from '@/components/app-layout';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import { Assistant, AssistantProvider } from '@/components/assistant/assistant';

export const metadata: Metadata = {
  title: 'Volicron IT Marketplace',
  description: 'A dedicated marketplace for IT technology service sales.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased" suppressHydrationWarning>
        <FirebaseClientProvider>
            <AssistantProvider>
                <AppLayout>{children}</AppLayout>
                <Assistant />
            </AssistantProvider>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
