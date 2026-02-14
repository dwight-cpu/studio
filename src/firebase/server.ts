
import { initializeApp, getApps, getApp, App } from 'firebase-admin/app';
import { firebaseConfig } from '@/firebase/config';

// The most reliable way to initialize in a managed environment like App Hosting
// is to call initializeApp() without arguments. This allows the Admin SDK to
// automatically detect and use the service account credentials provided by the environment.
// However, to be more robust against environment issues, we explicitly provide the Project ID.
export function initializeFirebase(): { firebaseApp: App } {
  if (!getApps().length) {
    const firebaseApp = initializeApp({
      projectId: firebaseConfig.projectId,
    });
    return { firebaseApp };
  }
  return { firebaseApp: getApp() };
}
