import { initializeApp, getApps, getApp, App, cert } from 'firebase-admin/app';
import { firebaseConfig } from '@/firebase/config';

// This function initializes the Firebase Admin SDK for server-side operations.
export function initializeFirebase(): { firebaseApp: App } {
  // Check if an app is already initialized to prevent re-initialization errors.
  if (!getApps().length) {
    // Explicitly providing the project ID and storage bucket to remove ambiguity.
    // In many cloud environments, passing no arguments works, but for explicit
    // authentication stability, we provide the config details.
    const firebaseApp = initializeApp({
        projectId: firebaseConfig.projectId,
        storageBucket: firebaseConfig.storageBucket,
    });
    return { firebaseApp };
  }
  // If already initialized, return the existing app instance.
  return { firebaseApp: getApp() };
}
