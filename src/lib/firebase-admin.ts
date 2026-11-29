import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth, type Auth } from 'firebase-admin/auth';
import firebaseConfig from '../../firebase-applet-config.json' with { type: 'json' };

let adminAuthInstance: Auth | null = null;

try {
  if (!getApps().length) {
    initializeApp({
      projectId: firebaseConfig.projectId,
    });
  }
  adminAuthInstance = getAuth();
} catch (error) {
  console.warn(
    '[firebase-admin] Initialization skipped or unavailable:',
    error instanceof Error ? error.message : String(error)
  );
}

export const adminAuth = adminAuthInstance;
