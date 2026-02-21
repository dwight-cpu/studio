
'use server';

import { initializeApp, getApps, getApp, App } from 'firebase-admin/app';

// In a managed Google Cloud environment like App Hosting or Cloud Run,
// calling initializeApp() with no arguments will automatically use the
// environment's service account and project ID. This is the most reliable method.
export function initializeFirebase(): { firebaseApp: App } {
  if (!getApps().length) {
    const firebaseApp = initializeApp();
    return { firebaseApp };
  }
  return { firebaseApp: getApp() };
}
