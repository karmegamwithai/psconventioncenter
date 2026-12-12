import * as dotenv from 'dotenv';

const defineConfig = <T>(config: T): T => config;

dotenv.config({ quiet: true });

function cleanEnv(val: unknown): string {
  if (typeof val !== 'string') return '';
  return val.trim().replace(/^["']|["']$/g, '').trim();
}

const connectionString =
  cleanEnv(process.env.SUPABASE_DIRECT_URL) ||
  cleanEnv(process.env.DIRECT_URL) ||
  cleanEnv(process.env.SUPABASE_DB_URL) ||
  cleanEnv(process.env.DATABASE_URL) ||
  cleanEnv(process.env.POSTGRES_URL);

const sqlHost = cleanEnv(process.env.SUPABASE_DB_HOST || process.env.SQL_HOST);
const sqlPort = Number(cleanEnv(process.env.SUPABASE_DB_PORT || process.env.SQL_PORT)) || 5432;
const sqlDbName =
  cleanEnv(process.env.SUPABASE_DB_NAME || process.env.SQL_DB_NAME) ||
  (process.env.SUPABASE_DB_HOST ? 'postgres' : '');
const user =
  cleanEnv(process.env.SUPABASE_DB_USER || process.env.SQL_ADMIN_USER || process.env.SQL_USER) ||
  (process.env.SUPABASE_DB_HOST ? 'postgres' : '');
const password = cleanEnv(
  process.env.SUPABASE_DB_PASSWORD || process.env.SQL_ADMIN_PASSWORD || process.env.SQL_PASSWORD
);

if (!connectionString) {
  if (!sqlHost) {
    throw new Error('DATABASE_URL (or SUPABASE_DB_URL / SUPABASE_DB_HOST) must be set in environment variables.');
  }
  if (!sqlDbName) {
    throw new Error('SUPABASE_DB_NAME must be set in environment variables.');
  }
  if (!user) {
    throw new Error('SUPABASE_DB_USER must be set in environment variables.');
  }
  if (!password) {
    throw new Error('SUPABASE_DB_PASSWORD must be set in environment variables.');
  }
}

const isLocal =
  sqlHost.toLowerCase() === 'localhost' ||
  sqlHost === '127.0.0.1' ||
  sqlHost === '::1';

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  schemaFilter: ['public'],
  dbCredentials: connectionString
    ? {
        url: connectionString,
      }
    : {
        host: sqlHost,
        port: sqlPort,
        user,
        password,
        database: sqlDbName,
        ssl: isLocal ? false : { rejectUnauthorized: false },
      },
  verbose: true,
});
