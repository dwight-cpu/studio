
import { initializeApp, getApps, getApp, App } from 'firebase-admin/app';

// In a managed Google Cloud environment, it's best to initialize without arguments.
// The SDK will automatically detect the project credentials.
export function initializeFirebase(): { firebaseApp: App } {
  if (!getApps().length) {
    const firebaseApp = initializeApp();
    return { firebaseApp };
  }
  return { firebaseApp: getApp() };
}
