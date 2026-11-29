import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import fs from 'fs';
import * as schema from './schema.ts';
import * as dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

function cleanEnv(value: string | undefined): string {
  if (!value || typeof value !== 'string') return '';
  return value.trim().replace(/^["']|["']$/g, '').trim();
}

const connectionString =
  cleanEnv(process.env.DATABASE_URL) ||
  cleanEnv(process.env.POSTGRES_URL) ||
  cleanEnv(process.env.POSTGRES_PRISMA_URL) ||
  cleanEnv(process.env.NEON_DATABASE_URL) ||
  '';

const sqlHost = cleanEnv(process.env.SQL_HOST) || cleanEnv(process.env.PGHOST);
const sqlUser = cleanEnv(process.env.SQL_USER) || cleanEnv(process.env.PGUSER);
const sqlPassword = cleanEnv(process.env.SQL_PASSWORD) || cleanEnv(process.env.PGPASSWORD);
const sqlDbName = cleanEnv(process.env.SQL_DB_NAME) || cleanEnv(process.env.PGDATABASE);

// If SQL_HOST is a local Unix socket path (e.g. /cloudsql/...), verify that the socket directory exists
// so Vercel serverless functions do not attempt to connect to a non-existent local socket.
function isSqlHostReachable(): boolean {
  if (!sqlHost) return false;
  if (sqlHost.startsWith('/')) {
    try {
      return fs.existsSync(sqlHost);
    } catch {
      return false;
    }
  }
  return Boolean(sqlUser && sqlDbName);
}

export const isDatabaseConfigured = Boolean(
  connectionString.length > 0 || isSqlHostReachable()
);

// Circuit breaker to avoid repeated multi-second connection timeouts in serverless environments
let dbUnavailableUntil = 0;

export function isDatabaseHealthy(): boolean {
  if (!isDatabaseConfigured) return false;
  return Date.now() >= dbUnavailableUntil;
}

export function markDatabaseFailure(context: string, err: unknown): void {
  const msg = err instanceof Error ? err.message : String(err);
  const causeMsg =
    err && typeof err === 'object' && 'cause' in err && (err as any).cause instanceof Error
      ? (err as any).cause.message
      : '';
  const combined = `${msg} ${causeMsg}`.toLowerCase();

  // Put database queries on a 25-second cooldown if a connection timeout or refusal occurs
  if (
    combined.includes('timeout') ||
    combined.includes('econnrefused') ||
    combined.includes('enotfound') ||
    combined.includes('enoent') ||
    combined.includes('terminated') ||
    combined.includes('connect') ||
    combined.includes('failed query')
  ) {
    dbUnavailableUntil = Date.now() + 25_000;
  }
  if (process.env.VERCEL) {
    console.warn(`[db] Query fallback in ${context}: ${causeMsg || msg}`);
  }
}

declare global {
  var _postgresPool: pg.Pool | undefined;
}

export const createPool = () => {
  if (!global._postgresPool) {
    const isVercel = Boolean(process.env.VERCEL);
    const timeoutMs = isVercel ? 4000 : 15000;

    if (connectionString) {
      const requiresSsl =
        !connectionString.includes('localhost') &&
        !connectionString.includes('127.0.0.1');

      global._postgresPool = new Pool({
        connectionString,
        ssl: requiresSsl ? { rejectUnauthorized: false } : false,
        max: isVercel ? 3 : 10,
        idleTimeoutMillis: 20000,
        connectionTimeoutMillis: timeoutMs,
      });
    } else {
      const isUnixSocket = sqlHost.startsWith('/');
      const requiresSsl =
        isVercel && !isUnixSocket && sqlHost !== 'localhost' && sqlHost !== '127.0.0.1';

      global._postgresPool = new Pool({
        host: sqlHost || 'localhost',
        user: sqlUser,
        password: sqlPassword,
        database: sqlDbName,
        ssl: requiresSsl ? { rejectUnauthorized: false } : false,
        max: isVercel ? 3 : 10,
        idleTimeoutMillis: 20000,
        connectionTimeoutMillis: timeoutMs,
      });
    }

    global._postgresPool.on('error', () => {
      // Prevent unhandled idle pool errors from crashing the Node process
    });
  }
  return global._postgresPool;
};

export const pool = createPool();

export const db = drizzle(pool, { schema });
