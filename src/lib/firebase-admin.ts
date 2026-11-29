import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth, type Auth } from 'firebase-admin/auth';

const DEFAULT_FIREBASE_PROJECT_ID =
  process.env.FIREBASE_PROJECT_ID?.trim() ||
  process.env.VITE_FIREBASE_PROJECT_ID?.trim() ||
  'gen-lang-client-0063905374';

let adminAuthInstance: Auth | null = null;

try {
  if (!getApps().length) {
    initializeApp({
      projectId: DEFAULT_FIREBASE_PROJECT_ID,
    });
  }
  adminAuthInstance = getAuth();
} catch (error) {
  console.warn('[firebase-admin] Initialization skipped or unavailable:', error instanceof Error ? error.message : String(error));
}

export const adminAuth = adminAuthInstance;
