
import { initializeApp, getApps, getApp, App } from 'firebase-admin/app';

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase(): { firebaseApp: App } {
  if (!getApps().length) {
    // In a Google Cloud environment like App Hosting, initializeApp() with no arguments
    // will automatically use the available service account credentials and discover
    // other project resources like the default storage bucket.
    const firebaseApp = initializeApp();
    return { firebaseApp };
  }
  return { firebaseApp: getApp() };
}
