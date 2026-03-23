import type { Metadata, Viewport } from 'next';
import { Poppins, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import { AppLayout } from '@/components/app-layout';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import { AssistantProvider } from '@/components/assistant/assistant-context';
import { CartProvider } from '@/context/cart-context';
import { LanguageProvider } from '@/context/language-context';
import { Suspense } from 'react';
import { Loader2 } from 'lucide-react';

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
  description: 'The intelligent marketplace for enterprise IT hardware, connectivity, and security services.',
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

/**
 * Production-Grade Root Layout.
 * Hardened with global suspense to prevent ChunkLoadErrors on high-latency networks.
 */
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
                <Suspense fallback={
                  <div className="flex h-screen w-full flex-col items-center justify-center gap-4 bg-background">
                    <Loader2 className="h-10 w-10 animate-spin text-primary opacity-20" />
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/40">Platform Initializing...</p>
                  </div>
                }>
                  <AppLayout>
                    {children}
                  </AppLayout>
                </Suspense>
              </AssistantProvider>
            </CartProvider>
          </LanguageProvider>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
