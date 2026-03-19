'use client';

import React, { useState, useEffect, type ReactNode } from 'react';
import { FirebaseProvider } from './provider';
import { initializeFirebase } from './core';

interface FirebaseClientProviderProps {
  children: ReactNode;
}

/**
 * Client-side entry point for Firebase services.
 * Ensures initialization occurs exactly once and ONLY on the client to avoid SSR issues.
 */
export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  const [firebaseServices, setFirebaseServices] = useState<any>(null);

  useEffect(() => {
    // Initialize Firebase strictly on the client side after hydration.
    const sdks = initializeFirebase();
    setFirebaseServices(sdks);
  }, []);

  // We always wrap in the provider to ensure the context is defined for hooks like useUser.
  // Before initialization (during SSR and first client render), the provider will 
  // receive null/undefined SDK props, which it now handles gracefully.
  return (
    <FirebaseProvider
      firebaseApp={firebaseServices?.firebaseApp}
      auth={firebaseServices?.auth}
      firestore={firebaseServices?.firestore}
      storage={firebaseServices?.storage}
    >
      {children}
    </FirebaseProvider>
  );
}
