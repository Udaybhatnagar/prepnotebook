// Accounts: email + password, sessions in Postgres, httpOnly cookie.
// Uses only Node's built-in crypto (scrypt), so there is nothing extra to install.
import crypto from 'node:crypto';
import { promisify } from 'node:util';
import express from 'express';
import { q, one, transaction } from './db.js';

const scrypt = promisify(crypto.scrypt);
const COOKIE = 'pn_session';
const SESSION_DAYS = 30;
const isProd = process.env.NODE_ENV === 'production';
export const adminEmails = (process.env.ADMIN_EMAIL || '').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);

export const authRouter = express.Router();

const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const httpError = (status, message) => Object.assign(new Error(message), { status, expose: true });

/* ---------------------------------------------------------------- passwords */
export async function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const key = await scrypt(password, salt, 64);
  return `scrypt$${salt.toString('base64')}$${key.toString('base64')}`;
}

async function verifyPassword(password, stored) {
  const [scheme, saltB64, keyB64] = String(stored).split('$');
  if (scheme !== 'scrypt' || !saltB64 || !keyB64) return false;
  const expected = Buffer.from(keyB64, 'base64');
  const actual = await scrypt(password, Buffer.from(saltB64, 'base64'), expected.length);
  return crypto.timingSafeEqual(actual, expected);
}

/* ---------------------------------------------------------------- cookies + sessions */
const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');

function readCookie(req, name) {
  const header = req.headers.cookie || '';
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) {
      try { return decodeURIComponent(part.slice(i + 1).trim()); } catch { return null; }
    }
  }
  return null;
}

function setSessionCookie(res, token, maxAgeSeconds) {
  const parts = [`${COOKIE}=${encodeURIComponent(token)}`, 'Path=/', 'HttpOnly', 'SameSite=Lax', `Max-Age=${maxAgeSeconds}`];
  if (isProd) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

async function createSession(db, userId) {
  const token = crypto.randomBytes(32).toString('base64url');
  await db.query(`INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, now() + make_interval(days => $3))`,
    [sha256(token), userId, SESSION_DAYS]);
  return token;
}

const effectiveRole = (u) => u.role === 'admin' || adminEmails.includes(u.email) ? 'admin' : 'user';

const publicUser = (u) => u && { id: u.id, name: u.name, email: u.email, role: effectiveRole(u), createdAt: u.created_at };

/* ---------------------------------------------------------------- middleware */
// Attaches req.user when a valid session cookie is present.
export const loadUser = ah(async (req, res, next) => {
  const token = readCookie(req, COOKIE);
  if (token) {
    const user = await one(`
      SELECT u.id, u.name, u.email, u.role, u.created_at, u.last_active_at
      FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = $1 AND s.expires_at > now() AND u.status = 'active'`, [sha256(token)]);
    if (user) {
      req.user = { ...user, role: effectiveRole(user) };
      // Track "last active" at most once every 5 minutes
      if (Date.now() - new Date(user.last_active_at).getTime() > 5 * 60_000) {
        q('UPDATE users SET last_active_at = now() WHERE id = $1', [user.id]).catch(() => {});
      }
    }
  }
  next();
});

export function requireUser(req, res, next) {
  if (!req.user) return next(httpError(401, 'Please log in'));
  next();
}

export function requireAdmin(req, res, next) {
  if (!req.user) return next(httpError(401, 'Please log in'));
  if (req.user.role !== 'admin') return next(httpError(403, 'Admins only'));
  next();
}

/* ---------------------------------------------------------------- rate limit (per IP) */
const attempts = new Map();
function rateLimit(req, res, next) {
  const key = req.ip || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  const list = (attempts.get(key) || []).filter((t) => now - t < 15 * 60_000);
  list.push(now);
  attempts.set(key, list);
  if (list.length > 30) return next(httpError(429, 'Too many attempts. Please wait a few minutes.'));
  next();
}

/* ---------------------------------------------------------------- routes */
const cleanEmail = (e) => String(e || '').trim().toLowerCase();

authRouter.post('/signup', rateLimit, ah(async (req, res) => {
  const name = String(req.body?.name || '').trim().slice(0, 80);
  const email = cleanEmail(req.body?.email);
  const password = String(req.body?.password || '');
  if (name.length < 2) throw httpError(400, 'Please enter your name');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw httpError(400, 'Please enter a valid email');
  if (password.length < 8) throw httpError(400, 'Password must be at least 8 characters');
  if (await one('SELECT 1 FROM users WHERE email = $1', [email])) throw httpError(409, 'An account with this email already exists. Please log in.');

  const passwordHash = await hashPassword(password);
  const { user, token } = await transaction(async (db) => {
    const { rows: [user] } = await db.query(`INSERT INTO users (name, email, password_hash)
      VALUES ($1, $2, $3) ON CONFLICT (email) DO NOTHING RETURNING id, name, email, role, created_at`,
    [name, email, passwordHash]);
    if (!user) throw httpError(409, 'An account with this email already exists. Please log in.');
    return { user, token: await createSession(db, user.id) };
  });
  setSessionCookie(res, token, SESSION_DAYS * 86400);
  res.status(201).json({ user: publicUser(user) });
}));

authRouter.post('/login', rateLimit, ah(async (req, res) => {
  const email = cleanEmail(req.body?.email);
  const password = String(req.body?.password || '');
  const stored = await one('SELECT id, password_hash FROM users WHERE email = $1', [email]);
  if (!stored || !(await verifyPassword(password, stored.password_hash))) throw httpError(401, 'Wrong email or password');

  const { user, token } = await transaction(async (db) => {
    const { rows: [user] } = await db.query(`SELECT id, name, email, role, status, created_at, password_hash
      FROM users WHERE id = $1 FOR UPDATE`, [stored.id]);
    if (!user || user.password_hash !== stored.password_hash) throw httpError(401, 'Wrong email or password');
    if (user.status === 'suspended') throw httpError(403, 'Your account is suspended');
    await db.query('UPDATE users SET last_active_at = now() WHERE id = $1', [user.id]);
    await db.query('DELETE FROM sessions WHERE user_id = $1 AND expires_at < now()', [user.id]);
    return { user, token: await createSession(db, user.id) };
  });
  setSessionCookie(res, token, SESSION_DAYS * 86400);
  res.json({ user: publicUser(user) });
}));

authRouter.post('/logout', ah(async (req, res) => {
  const token = readCookie(req, COOKIE);
  if (token) await q('DELETE FROM sessions WHERE token_hash = $1', [sha256(token)]);
  setSessionCookie(res, '', 0);
  res.json({ ok: true });
}));

authRouter.get('/me', (req, res) => {
  res.json({ user: publicUser(req.user) || null });
});
