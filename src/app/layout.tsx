import type { Metadata, Viewport } from 'next';
import { Poppins, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import { AppLayout } from '@/components/app-layout';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import { AssistantProvider } from '@/components/assistant/assistant-context';
import { CartProvider } from '@/context/cart-context';
import { LanguageProvider } from '@/context/language-context';

// Letnix Global Infrastructure v2.2 - Stability & Precision Update
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
});

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-source-serif',
});

export const metadata: Metadata = {
  title: 'Letnix IT Marketplace',
  description: 'A dedicated marketplace for IT technology service sales.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Letnix',
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#3b82f6',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${poppins.variable} ${sourceSerif.variable}`}>
      <head>
        <link rel="apple-touch-icon" href="https://picsum.photos/seed/letnix-icon/180/180" />
      </head>
      <body className="font-body antialiased" suppressHydrationWarning>
        <FirebaseClientProvider>
          <LanguageProvider>
            <CartProvider>
              <AssistantProvider>
                  <AppLayout>
                    {children}
                  </AppLayout>
              </AssistantProvider>
            </CartProvider>
          </LanguageProvider>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
