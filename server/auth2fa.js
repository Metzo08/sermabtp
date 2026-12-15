import crypto from 'crypto';
import { dbQuery } from './db/pool.js';

const SESSION_COOKIE_NAME = 'serma_btp_admin_session';
const SESSION_TTL_SECONDS = 8 * 60 * 60;
const PENDING_2FA_TTL_SECONDS = 10 * 60;
const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

const loginAttempts = new Map();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const REQUIRE_2FA = process.env.SERMA_REQUIRE_2FA === 'true';

const PROFILES = {
  raf: {
    id: 'ADM-SERMA-RAF',
    username: 'raf-serma',
    displayName: 'Fatoumata BALDÉ',
    role: 'Responsable administrative & financière (RAF)',
    photo: '/img/team/2.jpeg',
    envPwdKey: 'SERMA_RAF_PASSWORD',
  },
  dg: {
    id: 'ADM-SERMA-DG',
    username: 'dg-serma',
    displayName: 'Mr. Magatte NIANG',
    role: 'Directeur général (DG)',
    photo: '/img/team/magatte-niang.jpg',
    envPwdKey: 'SERMA_DG_PASSWORD',
  },
};

function getAuthSecret() {
  const envSecret = process.env.SERMA_AUTH_SECRET || process.env.ADMIN_AUTH_SECRET;
  if (envSecret && envSecret.length >= 16) return envSecret;
  const seed = process.env.DATABASE_URL || process.env.VERCEL_PROJECT_ID || 'serma-btp-2fa-hmac-secret-2026';
  return crypto.createHash('sha256').update(seed).digest('hex');
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.startsWith('scrypt$')) return false;
  const parts = storedHash.split('$');
  if (parts.length !== 3) return false;
  const [, salt, hexKey] = parts;
  const derived = crypto.scryptSync(String(password), salt, 64);
  const expected = Buffer.from(hexKey, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function generateBase32Secret(byteLen = 20) {
  const bytes = crypto.randomBytes(byteLen);
  let bits = 0;
  let value = 0;
  let output = '';
  for (let i = 0; i < bytes.length; i++) {
    value = (value << 8) | bytes[i];
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  return output;
}

function base32ToBuffer(base32) {
  const cleaned = String(base32 || '').toUpperCase().replace(/[^A-Z2-7]/g, '');
  let bits = 0;
  let value = 0;
  const out = [];
  for (let i = 0; i < cleaned.length; i++) {
    const idx = BASE32_ALPHABET.indexOf(cleaned[i]);
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(out);
}

export function generateTotpCode(secretBase32, timestampMs = Date.now(), stepSeconds = 30) {
  const key = base32ToBuffer(secretBase32);
  const counter = Math.floor(timestampMs / 1000 / stepSeconds);
  const counterBuf = Buffer.alloc(8);
  counterBuf.writeUInt32BE(Math.floor(counter / 0x100000000), 0);
  counterBuf.writeUInt32BE(counter >>> 0, 4);
  const hmac = crypto.createHmac('sha1', key).update(counterBuf).digest();
  const offset = hmac[hmac.length - 1] & 0x0f;
  const binary =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);
  return String(binary % 1_000_000).padStart(6, '0');
}

export function verifyTotpCode(secretBase32, code, window = 1) {
  const normalized = String(code || '').replace(/\s+/g, '');
  if (!/^\d{6}$/.test(normalized)) return false;
  const now = Date.now();
  for (let w = -window; w <= window; w++) {
    const candidate = generateTotpCode(secretBase32, now + w * 30_000);
    if (crypto.timingSafeEqual(Buffer.from(candidate), Buffer.from(normalized))) return true;
  }
  return false;
}

function buildOtpAuthUri(accountName, secret) {
  const issuer = 'SERMA BTP';
  return `otpauth://totp/${encodeURIComponent(`${issuer}:${accountName}`)}?secret=${secret}&issuer=${encodeURIComponent(issuer)}&algorithm=SHA1&digits=6&period=30`;
}

function generateRecoveryCodes() {
  const plain = [];
  const hashed = [];
  for (let i = 0; i < 8; i++) {
    const code = `${crypto.randomBytes(2).toString('hex').toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    plain.push(code);
    hashed.push(crypto.createHash('sha256').update(code).digest('hex'));
  }
  return { plain, hashed };
}

function signToken(payload, ttlSeconds) {
  const now = Math.floor(Date.now() / 1000);
  const encoded = Buffer.from(JSON.stringify({ ...payload, iat: now, exp: now + ttlSeconds }), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getAuthSecret()).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', getAuthSecret()).update(encoded).digest('base64url');
  const bufA = Buffer.from(sig);
  const bufB = Buffer.from(expected);
  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) return null;
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

function parseCookies(req) {
  const header = req.headers?.cookie || '';
  const map = {};
  header.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx > 0) map[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  });
  return map;
}

function getClientIp(req) {
  const fwd = req.headers?.['x-forwarded-for'];
  if (fwd) return String(fwd).split(',')[0].trim();
  return req.headers?.['x-real-ip'] || req.socket?.remoteAddress || 'local';
}

function isRateLimited(ip) {
  const entry = loginAttempts.get(ip);
  if (!entry) return false;
  if (Date.now() > entry.resetAt) {
    loginAttempts.delete(ip);
    return false;
  }
  return entry.count >= MAX_ATTEMPTS;
}

function recordFailure(ip) {
  const entry = loginAttempts.get(ip);
  if (!entry || Date.now() > entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: Date.now() + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function setSessionCookie(res, token) {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_TTL_SECONDS}${isProd ? '; Secure' : ''}`
  );
}

function clearSessionCookie(res) {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
  res.setHeader('Set-Cookie', `${SESSION_COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${isProd ? '; Secure' : ''}`);
}

export function getAuthenticatedSermaAdmin(req) {
  const cookies = parseCookies(req);
  const payload = verifyToken(cookies[SESSION_COOKIE_NAME]);
  if (!payload || payload.stage !== 'authenticated') return null;
  return payload;
}

async function ensureSermaProfile(profileKey) {
  const cfg = PROFILES[profileKey] || PROFILES.raf;
  await dbQuery(`
    CREATE TABLE IF NOT EXISTS serma_admin_users (
      id VARCHAR(64) PRIMARY KEY,
      username VARCHAR(120) NOT NULL UNIQUE,
      display_name VARCHAR(180) NOT NULL,
      role VARCHAR(160) NOT NULL,
      photo TEXT DEFAULT '',
      password_hash TEXT NOT NULL,
      totp_secret TEXT NOT NULL,
      totp_enabled BOOLEAN NOT NULL DEFAULT FALSE,
      recovery_codes_hash JSONB NOT NULL DEFAULT '[]'::jsonb,
      last_login_at TIMESTAMPTZ,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
  const existing = await dbQuery(`SELECT * FROM serma_admin_users WHERE id = $1 LIMIT 1`, [cfg.id]);
  if (existing.rowCount > 0) return existing.rows[0];

  const initialPwd = process.env[cfg.envPwdKey] || process.env.SERMA_ADMIN_PASSWORD || 'SermaBtp@2026!';
  const { hashed } = generateRecoveryCodes();
  await dbQuery(
    `INSERT INTO serma_admin_users (id, username, display_name, role, photo, password_hash, totp_secret, totp_enabled, recovery_codes_hash)
     VALUES ($1, $2, $3, $4, $5, $6, $7, FALSE, $8::jsonb)
     ON CONFLICT (id) DO NOTHING`,
    [cfg.id, cfg.username, cfg.displayName, cfg.role, cfg.photo, hashPassword(initialPwd), generateBase32Secret(20), JSON.stringify(hashed)]
  );
  const retry = await dbQuery(`SELECT * FROM serma_admin_users WHERE id = $1 LIMIT 1`, [cfg.id]);
  return retry.rows[0];
}

export async function handleSermaAdminAuthApi(req, res, pathname, method, sendJson, readJsonBody) {
  res.setHeader('Cache-Control', 'no-store');

  if (pathname === '/api/admin/auth/me' && method === 'GET') {
    const admin = getAuthenticatedSermaAdmin(req);
    if (!admin) return sendJson(res, 200, { authenticated: false, user: null });
    return sendJson(res, 200, {
      authenticated: true,
      user: { name: admin.name, role: admin.role, photo: admin.photo, twoFactorEnabled: REQUIRE_2FA },
    });
  }

  if (pathname === '/api/admin/auth/logout' && method === 'POST') {
    clearSessionCookie(res);
    return sendJson(res, 200, { ok: true });
  }

  if (pathname === '/api/admin/auth/change-password' && method === 'POST') {
    const admin = getAuthenticatedSermaAdmin(req);
    if (!admin) return sendJson(res, 401, { ok: false, error: 'Authentification requise.' });
    try {
      const body = await readJsonBody(req);
      const currentPassword = String(body.currentPassword || '');
      const newPassword = String(body.newPassword || '');
      const strong = newPassword.length >= 10 && /[A-Z]/.test(newPassword) && /[a-z]/.test(newPassword) && /\d/.test(newPassword) && /[^A-Za-z0-9]/.test(newPassword);
      if (!strong) {
        return sendJson(res, 400, {
          ok: false,
          error: 'Le nouveau mot de passe doit contenir au moins 10 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial.',
        });
      }
      const userRes = await dbQuery(`SELECT * FROM serma_admin_users WHERE id = $1 LIMIT 1`, [admin.sub]);
      const user = userRes.rows[0];
      if (!user || !verifyPassword(currentPassword, user.password_hash)) {
        return sendJson(res, 401, { ok: false, error: 'Mot de passe actuel incorrect.' });
      }
      await dbQuery(
        `UPDATE serma_admin_users SET password_hash = $2, updated_at = NOW() WHERE id = $1`,
        [user.id, hashPassword(newPassword)]
      );
      return sendJson(res, 200, { ok: true, message: 'Mot de passe mis à jour avec succès.' });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  if (pathname === '/api/admin/auth/login' && method === 'POST') {
    const ip = getClientIp(req);
    try {
      const body = await readJsonBody(req);
      const profileKey = body.profile === 'dg' ? 'dg' : 'raf';
      const rateKey = `${ip}|${profileKey}`;
      if (isRateLimited(rateKey)) {
        return sendJson(res, 429, { ok: false, error: 'Trop de tentatives échouées (5 max). Patientez 15 minutes.' });
      }
      const password = String(body.password || '');
      const user = await ensureSermaProfile(profileKey);
      if (!user || !verifyPassword(password, user.password_hash)) {
        recordFailure(rateKey);
        await new Promise((r) => setTimeout(r, 400));
        return sendJson(res, 401, { ok: false, error: 'Mot de passe incorrect.' });
      }
      loginAttempts.delete(rateKey);

      if (!REQUIRE_2FA) {
        await dbQuery(
          `UPDATE serma_admin_users SET last_login_at = NOW(), updated_at = NOW() WHERE id = $1`,
          [user.id]
        ).catch(() => {});
        const sessionToken = signToken(
          { sub: user.id, name: user.display_name, role: user.role, photo: user.photo, stage: 'authenticated' },
          SESSION_TTL_SECONDS
        );
        setSessionCookie(res, sessionToken);
        return sendJson(res, 200, {
          ok: true,
          requires2fa: false,
          user: { name: user.display_name, role: user.role, photo: user.photo, twoFactorEnabled: false },
        });
      }

      const pendingToken = signToken(
        { sub: user.id, name: user.display_name, role: user.role, photo: user.photo, stage: '2fa_pending' },
        PENDING_2FA_TTL_SECONDS
      );
      const setupRequired = !user.totp_enabled;
      return sendJson(res, 200, {
        ok: true,
        requires2fa: true,
        setupRequired,
        pendingToken,
        ...(setupRequired
          ? { manualSecret: user.totp_secret, otpauthUrl: buildOtpAuthUri(user.username, user.totp_secret) }
          : {}),
      });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  if (pathname === '/api/admin/auth/verify-2fa' && method === 'POST') {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) return sendJson(res, 429, { ok: false, error: 'Trop de tentatives. Patientez 15 minutes.' });
    try {
      const body = await readJsonBody(req);
      const pending = verifyToken(body.pendingToken);
      if (!pending || pending.stage !== '2fa_pending') {
        return sendJson(res, 401, { ok: false, error: 'Session expirée. Veuillez recommencer.' });
      }
      const userRes = await dbQuery(`SELECT * FROM serma_admin_users WHERE id = $1 LIMIT 1`, [pending.sub]);
      const user = userRes.rows[0];
      if (!user) return sendJson(res, 401, { ok: false, error: 'Compte introuvable.' });

      const code = String(body.code || '').trim().toUpperCase();
      let verified = verifyTotpCode(user.totp_secret, code, 1);
      let remainingHashes = Array.isArray(user.recovery_codes_hash) ? [...user.recovery_codes_hash] : [];
      if (!verified && /^[A-F0-9]{4}-[A-F0-9]{4}$/.test(code)) {
        const h = crypto.createHash('sha256').update(code).digest('hex');
        const idx = remainingHashes.indexOf(h);
        if (idx !== -1) {
          verified = true;
          remainingHashes.splice(idx, 1);
        }
      }
      if (!verified) {
        recordFailure(ip);
        return sendJson(res, 401, { ok: false, error: 'Code 2FA invalide ou expiré.' });
      }
      loginAttempts.delete(ip);
      let freshCodes = null;
      if (!user.totp_enabled) {
        const gen = generateRecoveryCodes();
        freshCodes = gen.plain;
        remainingHashes = gen.hashed;
      }
      await dbQuery(
        `UPDATE serma_admin_users SET totp_enabled = TRUE, recovery_codes_hash = $2::jsonb, last_login_at = NOW(), updated_at = NOW() WHERE id = $1`,
        [user.id, JSON.stringify(remainingHashes)]
      );
      const sessionToken = signToken(
        { sub: user.id, name: user.display_name, role: user.role, photo: user.photo, stage: 'authenticated' },
        SESSION_TTL_SECONDS
      );
      setSessionCookie(res, sessionToken);
      return sendJson(res, 200, {
        ok: true,
        recoveryCodes: freshCodes,
        user: { name: user.display_name, role: user.role, photo: user.photo, twoFactorEnabled: true },
      });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  return false;
}
