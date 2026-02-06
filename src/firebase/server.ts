
import { initializeApp, getApps, getApp, App } from 'firebase-admin/app';
import { firebaseConfig } from './config';

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase(): { firebaseApp: App } {
  if (!getApps().length) {
    // In a Google Cloud environment like App Hosting, initializeApp() with no arguments
    // will automatically use the available service account credentials.
    // We explicitly pass the storageBucket from the client-side config
    // to the admin SDK's initialization. This ensures the admin storage
    // instance knows which bucket to use, resolving the "Bucket name not specified" error.
    const firebaseApp = initializeApp({
        storageBucket: firebaseConfig.storageBucket,
    });
    return { firebaseApp };
  }
  return { firebaseApp: getApp() };
}
