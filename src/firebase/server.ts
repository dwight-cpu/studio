
import { initializeApp, getApps, getApp, App } from 'firebase-admin/app';
import { firebaseConfig } from './config';
import {credential} from 'firebase-admin';

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase(): { firebaseApp: App } {
  if (!getApps().length) {
    const firebaseApp = initializeApp({
      credential: credential.applicationDefault(),
      projectId: firebaseConfig.projectId,
    });
    return { firebaseApp };
  }
  return { firebaseApp: getApp() };
}
