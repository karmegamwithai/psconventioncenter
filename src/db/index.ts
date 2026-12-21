import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './schema.ts';
import * as dotenv from 'dotenv';

dotenv.config({ quiet: true });

const { Pool } = pg;

function cleanEnv(val: unknown): string {
  if (typeof val !== 'string') return '';
  return val.trim().replace(/^["']|["']$/g, '').trim();
}

function getRawConnectionString(): string {
  const candidates = [
    process.env.SUPABASE_DB_URL,
    process.env.DATABASE_URL,
    process.env.POSTGRES_URL,
    process.env.POSTGRES_PRISMA_URL,
    process.env.SUPABASE_DATABASE_URL,
  ];
  for (const val of candidates) {
    const cleaned = cleanEnv(val);
    if (cleaned.length > 0) return cleaned;
  }
  return '';
}

function isLocalHostname(host: string): boolean {
  const normalized = host.trim().toLowerCase();
  return (
    normalized === 'localhost' ||
    normalized === '127.0.0.1' ||
    normalized === '::1'
  );
}

function resolveSslConfig(
  connectionString: string,
  host: string
): boolean | { rejectUnauthorized: boolean } {
  const envSsl = cleanEnv(process.env.SUPABASE_DB_SSL || process.env.DB_SSL).toLowerCase();
  if (envSsl === 'false' || envSsl === '0' || envSsl === 'disable') {
    return false;
  }
  if (envSsl === 'true' || envSsl === '1' || envSsl === 'require') {
    return { rejectUnauthorized: false };
  }

  if (connectionString) {
    try {
      const parsed = new URL(connectionString);
      const sslMode = parsed.searchParams.get('sslmode')?.toLowerCase();
      if (sslMode === 'disable') return false;
      if (isLocalHostname(parsed.hostname) && !sslMode) return false;
      return { rejectUnauthorized: false };
    } catch {
      return { rejectUnauthorized: false };
    }
  }

  if (host && isLocalHostname(host)) {
    return false;
  }
  return { rejectUnauthorized: false };
}

function sanitizeConnectionString(connectionString: string): string {
  if (!connectionString) return '';
  try {
    const parsed = new URL(connectionString);
    // Remove Prisma/pgbouncer hints and sslmode so node-postgres uses the explicit `ssl` option
    parsed.searchParams.delete('sslmode');
    parsed.searchParams.delete('pgbouncer');
    return parsed.toString();
  } catch {
    return connectionString;
  }
}

const rawConnectionString = getRawConnectionString();
const dbHost = cleanEnv(process.env.SUPABASE_DB_HOST || process.env.SQL_HOST);
const dbPort = Number(cleanEnv(process.env.SUPABASE_DB_PORT || process.env.SQL_PORT)) || 5432;
const dbUser =
  cleanEnv(process.env.SUPABASE_DB_USER || process.env.SQL_USER) ||
  (cleanEnv(process.env.SUPABASE_DB_HOST) ? 'postgres' : '');
const dbPassword = cleanEnv(process.env.SUPABASE_DB_PASSWORD || process.env.SQL_PASSWORD);
const dbName =
  cleanEnv(process.env.SUPABASE_DB_NAME || process.env.SQL_DB_NAME) ||
  (cleanEnv(process.env.SUPABASE_DB_HOST) ? 'postgres' : '');

export const isDatabaseConfigured = Boolean(
  rawConnectionString || (dbHost && dbUser && dbName)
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
    combined.includes('econnreset') ||
    combined.includes('terminated') ||
    combined.includes('connect') ||
    combined.includes('ssl') ||
    combined.includes('certificate')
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
    if (!isDatabaseConfigured) {
      global._postgresPool = {
        query: async () => ({ rows: [] }),
        connect: async () => ({
          query: async () => ({ rows: [] }),
          release: () => {},
        }),
        on: () => global._postgresPool,
      } as unknown as pg.Pool;
      return global._postgresPool;
    }

    try {
      const ssl = resolveSslConfig(rawConnectionString, dbHost);
      const poolConfig: pg.PoolConfig = rawConnectionString
        ? {
            connectionString: sanitizeConnectionString(rawConnectionString),
            ssl,
            max: process.env.VERCEL ? 3 : 10,
            idleTimeoutMillis: 30000,
            connectionTimeoutMillis: 15000,
          }
        : {
            host: dbHost || undefined,
            port: dbPort,
            user: dbUser || undefined,
            password: dbPassword || undefined,
            database: dbName || undefined,
            ssl,
            max: process.env.VERCEL ? 3 : 10,
            idleTimeoutMillis: 30000,
            connectionTimeoutMillis: 15000,
          };

      global._postgresPool = new Pool(poolConfig);

      global._postgresPool.on('error', (err) => {
        console.error('Unexpected error on idle PostgreSQL pool client:', err);
      });
    } catch (err) {
      console.warn('[db] Database not connected — using mock fallback:', err);
      global._postgresPool = {
        query: async () => ({ rows: [] }),
        connect: async () => ({
          query: async () => ({ rows: [] }),
          release: () => {},
        }),
        on: () => global._postgresPool,
      } as unknown as pg.Pool;
    }
  }
  return global._postgresPool;
};

export const pool = createPool();

let dbInstance: ReturnType<typeof drizzle<typeof schema>>;
try {
  dbInstance = drizzle(pool, { schema });
} catch (err) {
  console.warn('[db] Drizzle initialization failed — using mock fallback:', err);
  const noOp = {
    findMany: async () => [],
    findFirst: async () => null,
    findUnique: async () => null,
    create: async (d: any) => d?.data ?? {},
    update: async (d: any) => d?.data ?? {},
    delete: async () => ({}),
  };
  dbInstance = new Proxy({} as any, {
    get: (_, prop) =>
      prop === 'query'
        ? new Proxy({}, { get: () => noOp })
        : async () => [],
  });
}

export const db = dbInstance;
