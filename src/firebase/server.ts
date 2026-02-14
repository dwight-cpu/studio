
import { initializeApp, getApps, getApp, App, applicationDefault } from 'firebase-admin/app';

// The original implicit initialization was failing with a token refresh error.
// Explicitly using `applicationDefault()` for the credential makes the
// authentication process more robust in server environments like App Hosting.
export function initializeFirebase(): { firebaseApp: App } {
  if (!getApps().length) {
    const firebaseApp = initializeApp({
      credential: applicationDefault()
    });
    return { firebaseApp };
  }
  return { firebaseApp: getApp() };
}
