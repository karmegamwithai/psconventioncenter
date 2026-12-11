import crypto from 'crypto';
import fs from 'fs';

const GOOGLE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

let cachedCerts: Record<string, string> | null = null;
let cachedCertsExpiry = 0;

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

async function fetchGooglePublicCerts(): Promise<Record<string, string>> {
  if (cachedCerts && Date.now() < cachedCertsExpiry) {
    return cachedCerts;
  }
  const res = await fetch(GOOGLE_CERTS_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch Google public certificates (${res.status})`);
  }
  const cacheControl = res.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
  const maxAgeSec = maxAgeMatch ? Number(maxAgeMatch[1]) : 3600;
  cachedCerts = (await res.json()) as Record<string, string>;
  cachedCertsExpiry = Date.now() + maxAgeSec * 1000;
  return cachedCerts;
}

export const adminAuth = {
  async verifyIdToken(token: string): Promise<{ uid: string; email?: string }> {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Malformed Firebase ID token');
    }

    const [headerB64, payloadB64, signatureB64] = parts;
    const header = JSON.parse(Buffer.from(headerB64, 'base64url').toString('utf-8'));
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf-8'));

    if (header.alg !== 'RS256' || !header.kid) {
      throw new Error('Unsupported Firebase ID token algorithm');
    }

    const projectId = getFirebaseProjectId();
    const nowSec = Math.floor(Date.now() / 1000);

    if (typeof payload.exp !== 'number' || payload.exp <= nowSec) {
      throw new Error('Firebase ID token has expired');
    }
    if (payload.aud !== projectId) {
      throw new Error('Firebase ID token audience mismatch');
    }
    if (payload.iss !== `https://securetoken.google.com/${projectId}`) {
      throw new Error('Firebase ID token issuer mismatch');
    }
    if (typeof payload.sub !== 'string' || !payload.sub) {
      throw new Error('Firebase ID token subject missing');
    }

    const certs = await fetchGooglePublicCerts();
    const cert = certs[header.kid];
    if (!cert) {
      throw new Error('No matching Google public certificate found for token');
    }

    const verifier = crypto.createVerify('RSA-SHA256');
    verifier.update(`${headerB64}.${payloadB64}`);
    verifier.end();

    const isValid = verifier.verify(cert, Buffer.from(signatureB64, 'base64url'));
    if (!isValid) {
      throw new Error('Invalid Firebase ID token signature');
    }

    return {
      uid: payload.sub,
      email: typeof payload.email === 'string' ? payload.email : undefined,
    };
  },
};
