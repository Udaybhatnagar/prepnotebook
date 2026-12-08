import { CONTENT_LOCK, transaction } from './db.js';
import { adminEmails } from './auth.js';
import { httpError } from './routes.js';

const ACCOUNT_LOCK = 730102;

export function badField(field, message) {
  return Object.assign(httpError(400, message), { field });
}

export function userId(value) {
  const id = Number(value);
  if (!/^\d+$/.test(value) || id < 1 || id > 2147483647) throw httpError(400, 'Bad user id');
  return id;
}

export function adminWrite(req, area, change) {
  return transaction(async (db) => {
    await db.query('SELECT pg_advisory_xact_lock($1)', [area === 'content' ? CONTENT_LOCK : ACCOUNT_LOCK]);
    // Recheck the actor after acquiring the write lock.
    const actor = (await db.query('SELECT id, email, role, status FROM users WHERE id = $1 FOR SHARE', [req.user.id])).rows[0];
    if (!actor || actor.status !== 'active' || (actor.role !== 'admin' && !adminEmails.includes(actor.email))) {
      throw httpError(403, 'Admins only');
    }
    const { action, type, id, details = {}, result = { ok: true } } = await change(db);
    await db.query('INSERT INTO admin_actions (admin_id, action, target_type, target_id, details) VALUES ($1, $2, $3, $4, $5)',
      [actor.id, action, type, id, { ...details, actorEmail: actor.email }]);
    return result;
  });
}
