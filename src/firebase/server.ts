import { initializeApp, getApps, getApp, App } from 'firebase-admin/app';

/**
 * Initializes the Firebase Admin SDK for server-side operations.
 * This is used in Server Actions to perform administrative tasks like
 * user management and database overrides.
 */
export function initializeFirebase(): { firebaseApp: App } {
  // Check if an app is already initialized to prevent re-initialization errors.
  if (!getApps().length) {
    // We initialize without explicit arguments. This allows the SDK to automatically
    // detect credentials and project ID from the environment (Application Default Credentials).
    // This is the most reliable method for server-side execution in managed environments.
    const firebaseApp = initializeApp();
    return { firebaseApp };
  }
  // If already initialized, return the existing app instance.
  return { firebaseApp: getApp() };
}
