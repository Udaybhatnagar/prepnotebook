import pg from 'pg';

const { Pool } = pg;

// Keep plain DATE columns as 'YYYY-MM-DD' strings (no timezone shifting).
pg.types?.setTypeParser(1082, (v) => v);

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is missing. Copy server/.env.example to server/.env and fill it in.');
  process.exit(1);
}

// Neon adds channel_binding=require to its URLs; node-postgres doesn't need it,
// so it is removed here. sslmode=require stays and keeps the connection encrypted.
const url = new URL(process.env.DATABASE_URL);
url.searchParams.delete('channel_binding');

export const pool = new Pool({
  connectionString: url.toString(),
  max: 5,
  idleTimeoutMillis: 30_000,
});

pool.on('error', (err) => console.error('Postgres pool error:', err.message));

export const q = async (text, params) => (await pool.query(text, params)).rows;
export const one = async (text, params) => (await pool.query(text, params)).rows[0] || null;

export const TZ = process.env.APP_TIMEZONE || 'Asia/Kolkata';

export const CONTENT_LOCK = 730101;

export async function transaction(work) {
  const db = await pool.connect();
  try {
    await db.query('BEGIN');
    const result = await work(db);
    await db.query('COMMIT');
    return result;
  } catch (error) {
    await db.query('ROLLBACK').catch(() => {});
    throw error;
  } finally {
    db.release();
  }
}
