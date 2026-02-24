
import { initializeApp, getApps, getApp, App, applicationDefault } from 'firebase-admin/app';
import { firebaseConfig } from '@/firebase/config';

// In a managed Google Cloud environment like App Hosting or Cloud Run,
// using applicationDefault() is the most reliable method to use the
// environment's service account. Explicitly providing the projectId
// and storageBucket ensures the SDK is fully configured.
export function initializeFirebase(): { firebaseApp: App } {
  if (!getApps().length) {
    const firebaseApp = initializeApp({
        credential: applicationDefault(),
        projectId: firebaseConfig.projectId,
        storageBucket: firebaseConfig.storageBucket,
    });
    return { firebaseApp };
  }
  return { firebaseApp: getApp() };
}

