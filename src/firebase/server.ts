import { initializeApp, getApps, getApp, App } from 'firebase-admin/app';

/**
 * Initializes the Firebase Admin SDK for server-side operations.
 * Hardened to ensure project visibility during cloud credential discovery.
 */
export function initializeFirebase(): { firebaseApp: App } {
  if (!getApps().length) {
    // We attempt to initialize the default app. 
    // The environment should provide the necessary configuration automatically.
    const firebaseApp = initializeApp();
    return { firebaseApp };
  }
  return { firebaseApp: getApp() };
}
