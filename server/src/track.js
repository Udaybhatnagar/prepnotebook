import { createHmac, randomBytes } from 'node:crypto';
import { isIP } from 'node:net';
import { q } from './db.js';
import { ah } from './routes.js';

const windows = new Map();
const rateLimitKey = randomBytes(32);
const WINDOW_MS = 60_000;
const MAX_WINDOWS = 10_000;

function allowed(key, now) {
  let window = windows.get(key);
  if (!window || window.until <= now) {
    if (!window && windows.size >= MAX_WINDOWS) {
      for (const [id, entry] of windows) if (entry.until <= now) windows.delete(id);
      if (windows.size >= MAX_WINDOWS) return false;
    }
    window = { until: now + WINDOW_MS, count: 0 };
    windows.set(key, window);
  }
  window.count++;
  return window.count <= 90;
}

function safeReferrer(value) {
  if (typeof value !== 'string' || value.length > 2048) return '';
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) && !isIP(url.hostname.replace(/^\[|\]$/g, '')) ? url.origin : '';
  } catch {
    return '';
  }
}

export const track = ah(async (req, res) => {
  const { path, visitorId, referrer } = req.body || {};
  if (typeof path !== 'string' || path.length > 300 || !/^\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]*$/i.test(path)) {
    return res.sendStatus(204);
  }
  if (/^\/admin(?:\/|$)/i.test(path)) return res.sendStatus(204);
  if (typeof visitorId !== 'string' || !/^[a-zA-Z0-9_-]{20,80}$/.test(visitorId)) return res.sendStatus(204);
  // Keep a process-local digest for throttling, without retaining the address.
  const addressKey = createHmac('sha256', rateLimitKey).update(req.ip || '').digest('hex');
  if (!allowed(addressKey, Date.now())) return res.sendStatus(429);
  const mobile = req.get('Sec-CH-UA-Mobile') === '?1' || /Android|iPhone|iPad|iPod|Mobile/i.test(req.get('User-Agent') || '');
  await q(`INSERT INTO page_views (path, user_id, visitor_id, referrer, device)
           VALUES ($1, (SELECT id FROM users WHERE id = $2 FOR KEY SHARE), $3, $4, $5)`,
    [path.replace(/\/$/, '') || '/', req.user?.id ?? null, visitorId, safeReferrer(referrer), mobile ? 'mobile' : 'desktop']);
  res.sendStatus(204);
});
