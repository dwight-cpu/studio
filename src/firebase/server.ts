
import { initializeApp, getApps, getApp, App, applicationDefault } from 'firebase-admin/app';

// In a managed Google Cloud environment like App Hosting or Cloud Run,
// using applicationDefault() is the most reliable method to use the
// environment's service account.
export function initializeFirebase(): { firebaseApp: App } {
  if (!getApps().length) {
    const firebaseApp = initializeApp({
        credential: applicationDefault(),
    });
    return { firebaseApp };
  }
  return { firebaseApp: getApp() };
}
