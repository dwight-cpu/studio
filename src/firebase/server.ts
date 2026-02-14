
import { initializeApp, getApps, getApp, App, applicationDefault } from 'firebase-admin/app';
import { firebaseConfig } from '@/firebase/config';

// The original implicit initialization was failing with a token refresh error.
// Explicitly using `applicationDefault()` and providing the `projectId` makes the
// authentication process more robust in server environments like App Hosting.
export function initializeFirebase(): { firebaseApp: App } {
  if (!getApps().length) {
    const firebaseApp = initializeApp({
      credential: applicationDefault(),
      projectId: firebaseConfig.projectId,
    });
    return { firebaseApp };
  }
  return { firebaseApp: getApp() };
}
