// Admin: give or remove Premium (no payments) and handle premium requests. Mounted under /api/admin.
import express from 'express';
import { q, TZ } from './db.js';
import { ah, httpError } from './routes.js';
import { adminWrite, badField, userId } from './admin-write.js';
import { alwaysPremiumSql } from './premium-access.js';

export const adminPremiumRouter = express.Router();

// 'YYYY-MM-DD' | null → validated date string or null. Must not be in the past (APP_TIMEZONE).
function untilDate(value) {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw badField('until', 'Use a date like 2027-01-31, or leave it empty.');
  const d = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== value) throw badField('until', 'That date does not exist.');
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date());
  if (value < today) throw badField('until', 'The end date cannot be in the past.');
  return value;
}

// premium_until = end of that day in APP_TIMEZONE.
async function grant(db, targetId, actorId, until) {
  await db.query(`UPDATE users SET is_premium = true,
      premium_until = CASE WHEN $2::date IS NULL THEN NULL ELSE (($2::date + 1)::timestamp AT TIME ZONE $4) - interval '1 second' END,
      premium_granted_by = $3, premium_granted_at = now() WHERE id = $1`, [targetId, until, actorId, TZ]);
}

async function lockTarget(db, id) {
  const t = (await db.query(`SELECT u.id, u.email, ${alwaysPremiumSql('u')} AS "always" FROM users u WHERE u.id = $1 FOR UPDATE`, [id])).rows[0];
  if (!t) throw httpError(404, 'User not found');
  return t;
}

adminPremiumRouter.put('/users/:id/premium', ah(async (req, res) => {
  const id = userId(req.params.id);
  const { premium, note } = req.body || {};
  if (typeof premium !== 'boolean') throw badField('premium', 'Send premium: true or false.');
  const until = premium ? untilDate(req.body.until) : null;
  const cleanNote = String(note ?? '').trim().slice(0, 300);
  res.json(await adminWrite(req, 'accounts', async (db) => {
    const target = await lockTarget(db, id);
    if (!premium && target.always) throw httpError(400, 'Admins are always premium.');
    if (premium) await grant(db, id, req.user.id, until);
    else await db.query('UPDATE users SET is_premium = false, premium_until = NULL WHERE id = $1', [id]);
    return {
      action: premium ? 'premium-grant' : 'premium-remove', type: 'user', id: String(id),
      details: { email: target.email, until, ...(cleanNote && { note: cleanNote }) },
    };
  }));
}));

adminPremiumRouter.get('/premium-requests', ah(async (req, res) => {
  const status = ['pending', 'approved', 'declined'].includes(req.query.status) ? req.query.status : 'pending';
  res.json(await q(`SELECT r.id, r.message, r.status, r.created_at AS "createdAt", r.decided_at AS "decidedAt",
      u.id AS "userId", u.name, u.email
    FROM premium_requests r JOIN users u ON u.id = r.user_id
    WHERE r.status = $1 ORDER BY r.created_at ${status === 'pending' ? 'ASC' : 'DESC'} LIMIT 200`, [status]));
}));

function decide(approve) {
  return ah(async (req, res) => {
    const reqId = userId(req.params.id);
    const until = approve ? untilDate(req.body?.until) : null;
    res.json(await adminWrite(req, 'accounts', async (db) => {
      const r = (await db.query(`SELECT r.id, r.user_id, r.status, u.email FROM premium_requests r JOIN users u ON u.id = r.user_id
        WHERE r.id = $1 FOR UPDATE OF r`, [reqId])).rows[0];
      if (!r) throw httpError(404, 'Request not found');
      if (r.status !== 'pending') throw httpError(409, 'This request was already handled.');
      await db.query(`UPDATE premium_requests SET status = $2, decided_by = $3, decided_at = now() WHERE id = $1`,
        [reqId, approve ? 'approved' : 'declined', req.user.id]);
      if (approve) {
        await lockTarget(db, r.user_id);
        await grant(db, r.user_id, req.user.id, until);
      }
      return {
        action: approve ? 'premium-approve' : 'premium-decline', type: 'user', id: String(r.user_id),
        details: { email: r.email, requestId: reqId, ...(approve && { until }) },
      };
    }));
  });
}
adminPremiumRouter.post('/premium-requests/:id/approve', decide(true));
adminPremiumRouter.post('/premium-requests/:id/decline', decide(false));
