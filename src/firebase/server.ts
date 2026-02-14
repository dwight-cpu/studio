
import { initializeApp, getApps, getApp, App } from 'firebase-admin/app';

// The most reliable way to initialize in a managed environment like App Hosting
// is to call initializeApp() without arguments. This allows the Admin SDK to
// automatically detect and use the service account credentials provided by the environment.
export function initializeFirebase(): { firebaseApp: App } {
  if (!getApps().length) {
    const firebaseApp = initializeApp();
    return { firebaseApp };
  }
  return { firebaseApp: getApp() };
}
