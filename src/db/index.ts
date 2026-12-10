import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './schema.ts';
import * as dotenv from 'dotenv';

dotenv.config({ quiet: true });

const { Pool } = pg;

export const isDatabaseConfigured = Boolean(
  process.env.SQL_HOST && process.env.SQL_USER && process.env.SQL_DB_NAME
);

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

  if (
    combined.includes('timeout') ||
    combined.includes('econnrefused') ||
    combined.includes('enotfound') ||
    combined.includes('enoent') ||
    combined.includes('terminated') ||
    combined.includes('connect')
  ) {
    dbUnavailableUntil = Date.now() + 10_000;
  }
  console.warn(`[db] Query error in ${context}: ${causeMsg || msg}`);
}

declare global {
  var _postgresPool: pg.Pool | undefined;
}

export const createPool = () => {
  if (!global._postgresPool) {
    global._postgresPool = new Pool({
      host: process.env.SQL_HOST,
      user: process.env.SQL_USER,
      password: process.env.SQL_PASSWORD,
      database: process.env.SQL_DB_NAME,
      max: 10,
      connectionTimeoutMillis: 15000,
    });

    global._postgresPool.on('error', (err) => {
      console.error('Unexpected error on idle SQL pool client:', err);
    });
  }
  return global._postgresPool;
};

export const pool = createPool();

export const db = drizzle(pool, { schema });
