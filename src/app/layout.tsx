
import type { Metadata } from 'next';
import './globals.css';
import { AppLayout } from '@/components/app-layout';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import { AssistantProvider } from '@/components/assistant/assistant-context';
import { CartProvider } from '@/context/cart-context';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Letnix IT Marketplace',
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
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Source+Serif+4:opsz,wght@8..60,700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased" suppressHydrationWarning>
        <FirebaseClientProvider>
          <CartProvider>
            <AssistantProvider>
                <AppLayout>
                  <div className="flex flex-col min-h-screen">
                    <main className="flex-grow p-4 md:p-6 lg:p-8">
                      {children}
                    </main>
                    <footer className="p-4 md:p-6 border-t bg-background text-sm text-muted-foreground">
                      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center">
                        <p>&copy; {new Date().getFullYear()} TechConnect Marketplace. All rights reserved.</p>
                        <div className="flex gap-4 mt-2 sm:mt-0">
                          <Link href="/terms" className="hover:text-primary">Terms of Service</Link>
                          <Link href="/privacy" className="hover:text-primary">Privacy Policy</Link>
                        </div>
                      </div>
                    </footer>
                  </div>
                </AppLayout>
            </AssistantProvider>
          </CartProvider>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
