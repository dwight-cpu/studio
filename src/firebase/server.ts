
'use server';

import { initializeApp, getApps, getApp, App, applicationDefault } from 'firebase-admin/app';
import { firebaseConfig } from '@/firebase/config';

// This function initializes the Firebase Admin SDK for server-side operations.
export function initializeFirebase(): { firebaseApp: App } {
  // Check if an app is already initialized to prevent re-initialization errors.
  if (!getApps().length) {
    // In a managed Google Cloud environment like App Hosting or Cloud Run,
    // using applicationDefault() is the most reliable method for authentication.
    // It automatically uses the service account credentials provided by the environment.
    const firebaseApp = initializeApp({
        credential: applicationDefault(),
        // We also provide the storage bucket from the client config to ensure
        // the Admin SDK can access storage without issue.
        storageBucket: firebaseConfig.storageBucket,
    });
    return { firebaseApp };
  }
  // If already initialized, return the existing app instance.
  return { firebaseApp: getApp() };
}
