// Applies a SQL migration file using the Supabase Postgres pooler connection.
// Usage: SUPABASE_DB_PASSWORD=... node scripts/apply-sql.mjs supabase/migrations/004_featured_collections.sql
import pg from 'pg';
import { readFileSync } from 'node:fs';

const file = process.argv[2];
if (!file) { console.error('Usage: node scripts/apply-sql.mjs <file.sql>'); process.exit(1); }
const password = process.env.SUPABASE_DB_PASSWORD;
if (!password) { console.error('Set SUPABASE_DB_PASSWORD'); process.exit(1); }

const client = new pg.Client({
  host: 'aws-0-ap-northeast-1.pooler.supabase.com',
  port: 6543,
  user: 'postgres.bjlljjbhqilrmgrpqkrj',
  password,
  database: 'postgres',
  ssl: { rejectUnauthorized: false },
  connectionTimeoutMillis: 10000,
});
await client.connect();
try {
  await client.query(readFileSync(file, 'utf8'));
  console.log('Applied', file);
} finally {
  await client.end();
}
