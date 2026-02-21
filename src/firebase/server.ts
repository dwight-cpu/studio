
import { initializeApp, getApps, getApp, App, applicationDefault } from 'firebase-admin/app';
import { firebaseConfig } from '@/firebase/config';

// In a managed Google Cloud environment, it's best to initialize without arguments.
// The SDK will automatically detect the project credentials.
// However, if auto-detection fails, explicitly providing the project ID can resolve issues.
export function initializeFirebase(): { firebaseApp: App } {
  if (!getApps().length) {
    const firebaseApp = initializeApp({
      // Using applicationDefault() tells the SDK to use the service account credentials
      // provided by the hosting environment.
      credential: applicationDefault(),
      // Explicitly setting the project ID can help in environments where auto-detection is unreliable.
      projectId: firebaseConfig.projectId,
    });
    return { firebaseApp };
  }
  return { firebaseApp: getApp() };
}
