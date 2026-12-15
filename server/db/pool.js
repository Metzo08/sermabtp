import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

let poolInstance = null;

function buildPoolConfig() {
  const connectionString = (process.env.DATABASE_URL || '').trim();
  const sslMode = (process.env.PGSSLMODE || '').trim().toLowerCase();

  if (connectionString) {
    const isRemoteCloud =
      !/localhost|127\.0\.0\.1|postgres:/i.test(connectionString) ||
      sslMode === 'require' ||
      connectionString.includes('sslmode=require');

    return {
      connectionString,
      max: Number(process.env.DB_POOL_MAX || 20),
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
      ...(isRemoteCloud ? { ssl: { rejectUnauthorized: false } } : {}),
    };
  }

  return {
    host: process.env.PGHOST || '127.0.0.1',
    port: Number(process.env.PGPORT || 5432),
    database: process.env.PGDATABASE || 'sermabtp_db',
    user: process.env.PGUSER || 'postgres',
    password: process.env.PGPASSWORD || '',
    max: Number(process.env.DB_POOL_MAX || 20),
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
  };
}

export function getPool() {
  if (!poolInstance) {
    poolInstance = new Pool(buildPoolConfig());
    poolInstance.on('error', (err) => {
      console.warn('[SERMA DB Pool] Erreur client inactif :', err.message);
    });
  }
  return poolInstance;
}

export async function dbQuery(text, params = []) {
  const pool = getPool();
  return pool.query(text, params);
}

export async function checkDbHealth() {
  try {
    await dbQuery(`SELECT 1 AS alive`);
    return { ok: true };
  } catch (err) {
    console.error('[SERMA DB Health] Erreur :', err?.message || err);
    return { ok: false };
  }
}

export async function closePool() {
  if (poolInstance) {
    await poolInstance.end();
    poolInstance = null;
  }
}
