
import { initializeApp, getApps, getApp, App } from 'firebase-admin/app';
import { firebaseConfig } from '@/firebase/config';

// The most reliable way to initialize in a managed environment like App Hosting
// is to call initializeApp() without arguments. However, to resolve potential
// ambiguity, we can explicitly provide the project ID.
export function initializeFirebase(): { firebaseApp: App } {
  if (!getApps().length) {
    const firebaseApp = initializeApp({
        projectId: firebaseConfig.projectId,
    });
    return { firebaseApp };
  }
  return { firebaseApp: getApp() };
}
