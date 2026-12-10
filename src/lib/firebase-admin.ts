import fs from 'fs';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth, type Auth } from 'firebase-admin/auth';

function getFirebaseProjectId(): string {
  try {
    const configUrl = new URL('../../firebase-applet-config.json', import.meta.url);
    const parsed = JSON.parse(fs.readFileSync(configUrl, 'utf-8'));
    if (parsed && typeof parsed.projectId === 'string' && parsed.projectId.trim()) {
      return parsed.projectId.trim();
    }
  } catch {
    // Fallback to configured project ID
  }
  return 'gen-lang-client-0063905374';
}

let adminAuthInstance: Auth | null = null;

try {
  if (!getApps().length) {
    initializeApp({
      projectId: getFirebaseProjectId(),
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
