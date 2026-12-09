// Admin: OA attempts per user, reset an attempt, and overview numbers. Mounted at /api/admin/oa (requireAdmin).
import express from 'express';
import { q, one } from './db.js';
import { ah, httpError } from './routes.js';
import { adminWrite, userId } from './admin-write.js';

export const adminOaRouter = express.Router();

adminOaRouter.get('/overview', ah(async (req, res) => {
  const [totals, hardest] = await Promise.all([
    one(`SELECT
      (SELECT count(*)::int FROM oa_attempts WHERE started_at > now() - interval '7 days') AS "attemptsWeek",
      (SELECT count(*)::int FROM oa_attempts WHERE status = 'auto_submitted_violations' AND started_at > now() - interval '7 days') AS "violationsWeek",
      (SELECT count(*)::int FROM oa_attempts WHERE status = 'auto_submitted_violations') AS "violationsTotal",
      (SELECT count(*)::int FROM oa_attempts WHERE status = 'in_progress') AS "inProgress"`),
    q(`SELECT t.id, t.title, t.number, s.name AS "subjectName", count(a.id)::int AS attempts,
              ROUND(avg(a.percent))::int AS "avgPercent",
              ROUND(100.0 * count(a.id) FILTER (WHERE a.passed) / count(a.id))::int AS "passRate"
       FROM oa_attempts a JOIN oa_tests t ON t.id = a.test_id JOIN oa_subjects s ON s.slug = t.subject_slug
       WHERE a.status <> 'in_progress'
       GROUP BY t.id, s.name ORDER BY avg(a.percent) ASC, count(a.id) DESC LIMIT 5`),
  ]);
  res.json({ ...totals, hardest });
}));

adminOaRouter.get('/users/:id/attempts', ah(async (req, res) => {
  const id = userId(req.params.id);
  res.json(await q(`
    SELECT a.id, a.test_id AS "testId", t.title, s.name AS "subjectName", a.status, a.started_at AS "startedAt",
           a.submitted_at AS "submittedAt", a.score, a.max_score AS "maxScore", a.percent::float AS percent, a.passed,
           a.violations, a.submit_reason AS reason
    FROM oa_attempts a JOIN oa_tests t ON t.id = a.test_id JOIN oa_subjects s ON s.slug = t.subject_slug
    WHERE a.user_id = $1 ORDER BY a.started_at DESC LIMIT 200`, [id]));
}));

// Deletes one attempt (and its violation log) so the user can take it again cleanly. Logged in admin_actions.
adminOaRouter.post('/attempts/:id/reset', ah(async (req, res) => {
  const id = userId(req.params.id);
  if (req.body?.confirm !== true) throw httpError(400, 'Confirm that you want to reset this attempt.');
  res.json(await adminWrite(req, 'accounts', async (db) => {
    const { rows: [a] } = await db.query(`SELECT a.id, a.user_id, a.test_id, a.status, a.percent::float AS percent, u.email
      FROM oa_attempts a JOIN users u ON u.id = a.user_id WHERE a.id = $1 FOR UPDATE OF a`, [id]);
    if (!a) throw httpError(404, 'Attempt not found');
    await db.query('DELETE FROM oa_attempts WHERE id = $1', [id]);
    return {
      action: 'oa-reset-attempt', type: 'user', id: String(a.user_id),
      details: { email: a.email, attemptId: id, testId: a.test_id, status: a.status, percent: a.percent },
    };
  }));
}));
