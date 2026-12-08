import express from 'express';
import { q } from './db.js';
import { adminEmails, hashPassword } from './auth.js';
import { ah, httpError, READINESS_SQL } from './routes.js';
import { adminWrite, badField, userId } from './admin-write.js';

export const adminUsersRouter = express.Router();

const actions = new Set(['make-admin', 'remove-admin', 'suspend', 'unsuspend', 'force-logout', 'reset-progress', 'temporary-password']);
const isAdmin = (user) => user.role === 'admin' || adminEmails.includes(user.email);

export function adminUserFlags(user) {
  const envAdmin = adminEmails.includes(user.email);
  return { ...user, role: isAdmin(user) ? 'admin' : 'user', envAdmin };
}

adminUsersRouter.get('/activity', ah(async (req, res) => {
  res.json(await q(`SELECT id, admin_id AS "adminId", action, target_type AS "targetType", target_id AS "targetId",
       details, created_at AS "createdAt" FROM admin_actions ORDER BY id DESC LIMIT 100`));
}));

function csvCell(value) {
  // Neutralize spreadsheet formulas in names and email addresses.
  const text = String(value ?? '');
  const safe = /^\s*[=+@-]|^[\t\r\n]/.test(text) ? "'" + text : text;
  return '"' + safe.replaceAll('"', '""') + '"';
}

adminUsersRouter.get('/users/export', ah(async (req, res) => {
  const users = await q(`SELECT u.name, u.email, u.created_at, u.last_active_at, ${READINESS_SQL} AS readiness,
    (SELECT count(*) FROM progress p JOIN topics t ON t.slug = p.item_key
     WHERE p.user_id = u.id AND p.item_type = 'topic' AND p.done AND t.status = 'published') AS lessons,
    (SELECT count(*) FROM progress p WHERE p.user_id = u.id AND p.item_type = 'problem' AND p.done) AS problems
    FROM users u ORDER BY u.id`);
  const rows = users.map((u) => [u.name, u.email, u.created_at.toISOString(), u.last_active_at.toISOString(),
    u.readiness, u.lessons, u.problems].map(csvCell).join(','));
  res.attachment('prepnotebook-users.csv').type('text/csv')
    .send(['Name,Email,Joined,Last active,Readiness (%),Lessons,DSA solved', ...rows].join('\r\n') + '\r\n');
}));

async function changeUser(req, action) {
  const id = userId(req.params.id);
  const body = req.body || {};
  const protectedActions = ['delete', 'suspend', 'remove-admin'];
  if (id === req.user.id && protectedActions.includes(action)) {
    throw httpError(400, 'You cannot delete, suspend or demote your own account.');
  }
  let passwordHash;
  if (action === 'temporary-password') {
    if (typeof body.password !== 'string' || body.password.length < 8 || body.password.length > 256) {
      throw badField('password', 'Password must be between 8 and 256 characters.');
    }
    passwordHash = await hashPassword(body.password);
  }

  return adminWrite(req, 'accounts', async (db) => {
    const target = (await db.query('SELECT id, email, role, status FROM users WHERE id = $1 FOR UPDATE', [id])).rows[0];
    if (!target) throw httpError(404, 'User not found');
    if (action === 'remove-admin' && adminEmails.includes(target.email)) {
      throw httpError(400, 'This administrator is protected by ADMIN_EMAIL.');
    }
    if (protectedActions.includes(action) && target.status === 'active' && isAdmin(target)) {
      const { rowCount } = await db.query(`SELECT 1 FROM users WHERE id <> $1 AND status = 'active'
        AND (role = 'admin' OR email = ANY($2::text[])) LIMIT 1`, [id, adminEmails]);
      if (!rowCount) throw httpError(400, 'At least one active administrator must remain.');
    }
    if (action === 'delete' && body.email !== target.email) {
      throw badField('email', 'Type the user’s email exactly to confirm deletion.');
    }
    if (action === 'reset-progress' && body.confirm !== true) {
      throw httpError(400, 'Confirm that you want to reset this user’s progress.');
    }

    switch (action) {
      case 'delete':
        await db.query('DELETE FROM users WHERE id = $1', [id]);
        break;
      case 'make-admin':
      case 'remove-admin':
        await db.query('UPDATE users SET role = $2 WHERE id = $1', [id, action === 'make-admin' ? 'admin' : 'user']);
        break;
      case 'suspend':
      case 'unsuspend':
        await db.query('UPDATE users SET status = $2 WHERE id = $1', [id, action === 'suspend' ? 'suspended' : 'active']);
        break;
      case 'reset-progress':
        await db.query('DELETE FROM progress WHERE user_id = $1', [id]);
        await db.query('DELETE FROM activity WHERE user_id = $1', [id]);
        break;
      case 'temporary-password':
        await db.query('UPDATE users SET password_hash = $2 WHERE id = $1', [id, passwordHash]);
        break;
    }
    if (['suspend', 'force-logout', 'temporary-password'].includes(action)) {
      await db.query('DELETE FROM sessions WHERE user_id = $1', [id]);
    }
    return { action, type: 'user', id: String(id), details: { email: target.email } };
  });
}

adminUsersRouter.delete('/users/:id', ah(async (req, res) => res.json(await changeUser(req, 'delete'))));
adminUsersRouter.post('/users/:id/:action', ah(async (req, res) => {
  if (!actions.has(req.params.action)) throw httpError(404, 'Unknown user action');
  res.json(await changeUser(req, req.params.action));
}));
