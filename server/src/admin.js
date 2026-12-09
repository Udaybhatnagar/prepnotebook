// Admin-only endpoints: who registered and how far each person has got.
import express from 'express';
import { q, one, TZ } from './db.js';
import { requireAdmin } from './auth.js';
import { ah, httpError, streaks, READINESS_SQL, taggedItemsSql } from './routes.js';

import { analytics } from './admin-analytics.js';
import { adminUsersRouter, adminUserFlags } from './admin-users.js';
import { adminContentRouter } from './admin-content.js';
import { userId } from './admin-write.js';
import { adminPremiumRouter } from './admin-premium.js';
import { adminOaRouter } from './admin-oa.js';
import { alwaysPremiumSql, premiumSql } from './premium-access.js';

export const adminRouter = express.Router();
adminRouter.use(requireAdmin, (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});
adminRouter.use(adminUsersRouter);
adminRouter.use(adminPremiumRouter);
adminRouter.use('/content', adminContentRouter);
adminRouter.use('/oa', adminOaRouter);

const USER_COLUMNS = `
  u.id, u.name, u.email, u.role, u.status, u.created_at AS "createdAt", u.last_active_at AS "lastActiveAt",
  (SELECT count(*)::int FROM progress p JOIN topics t ON t.slug = p.item_key WHERE p.user_id = u.id AND p.item_type = 'topic' AND p.done AND t.status = 'published') AS lessons,
  (SELECT count(*)::int FROM progress p JOIN questions x ON x.id = p.item_key JOIN topics t ON t.slug = x.topic_slug AND t.status = 'published' WHERE p.user_id = u.id AND p.item_type = 'question' AND p.done) AS questions,
  (SELECT count(*)::int FROM progress p WHERE p.user_id = u.id AND p.item_type = 'problem' AND p.done) AS problems,
  (SELECT count(*)::int FROM progress p WHERE p.user_id = u.id AND p.revision) AS revision,
  ${READINESS_SQL} AS readiness,
  ${premiumSql('u')} AS premium, ${alwaysPremiumSql('u')} AS "alwaysPremium", u.premium_until AS "premiumUntil"`;

adminRouter.get('/overview', ah(async (req, res) => {
  const [totals, signups, readiness, siteAnalytics] = await Promise.all([
    one(`SELECT
      (SELECT count(*)::int FROM users) AS users,
      (SELECT count(*)::int FROM users WHERE created_at > now() - interval '7 days') AS "newThisWeek",
      (SELECT count(*)::int FROM users WHERE (last_active_at AT TIME ZONE $1)::date = (now() AT TIME ZONE $1)::date) AS "activeToday",
      (SELECT count(*)::int FROM users WHERE last_active_at > now() - interval '7 days') AS "activeThisWeek",
      (SELECT count(*)::int FROM progress WHERE item_type = 'problem' AND done) AS "problemsSolved",
      (SELECT count(*)::int FROM progress p JOIN topics t ON t.slug = p.item_key WHERE p.item_type = 'topic' AND p.done AND t.status = 'published') AS "lessonsRead",
      (SELECT count(*)::int FROM topics WHERE status = 'published') AS "lessonsTotal",
      (SELECT count(*)::int FROM dsa_problems) AS "problemsTotal",
      (SELECT count(*)::int FROM users u WHERE ${premiumSql('u')}) AS "premiumUsers",
      (SELECT count(*)::int FROM premium_requests WHERE status = 'pending') AS "pendingPremiumRequests"`, [TZ]),
    q(`SELECT to_char(d::date, 'YYYY-MM-DD') AS day, to_char(d::date, 'DD Mon') AS label,
              (SELECT count(*)::int FROM users u WHERE (u.created_at AT TIME ZONE $1)::date = d::date) AS count
       FROM generate_series((now() AT TIME ZONE $1)::date - 13, (now() AT TIME ZONE $1)::date, interval '1 day') d ORDER BY d`, [TZ]),
    one(`SELECT COALESCE(ROUND(AVG(r))::int, 0) AS avg FROM (SELECT ${READINESS_SQL} AS r FROM users u) x`),
    analytics(req.query.days),
  ]);
  res.json({ ...totals, averageReadiness: readiness.avg, signups, analytics: siteAnalytics });
}));

adminRouter.get('/users', ah(async (req, res) => {
  const search = String(req.query.q || '').trim();
  const sorts = {
    active: '"lastActiveAt" DESC', newest: '"createdAt" DESC', oldest: '"createdAt" ASC',
    readiness: 'readiness DESC, "lastActiveAt" DESC', problems: 'problems DESC, "lastActiveAt" DESC', name: 'lower(name) ASC',
    premium: 'premium DESC, "lastActiveAt" DESC',
  };
  const order = Object.hasOwn(sorts, req.query.sort) ? sorts[req.query.sort] : sorts.active;
  const params = [];
  const conditions = [];
  if (search) {
    params.push('%' + search.replace(/[\\%_]/g, (m) => '\\' + m) + '%');
    conditions.push('(u.name ILIKE $1 OR u.email ILIKE $1)');
  }
  if (req.query.premium === '1') conditions.push(premiumSql('u'));
  const where = conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';
  const users = await q(`SELECT * FROM (SELECT ${USER_COLUMNS} FROM users u ${where}) x ORDER BY ${order} LIMIT 500`, params);

  // Streaks need each user's active days
  if (users.length) {
    const today = (await one(`SELECT to_char((now() AT TIME ZONE $1)::date, 'YYYY-MM-DD') AS d`, [TZ])).d;
    const rows = await q(`SELECT user_id, to_char(day, 'YYYY-MM-DD') AS day FROM activity
                          WHERE count > 0 AND user_id = ANY($1::int[]) ORDER BY day`, [`{${users.map((u) => u.id).join(',')}}`]);
    const byUser = new Map();
    for (const r of rows) (byUser.get(r.user_id) || byUser.set(r.user_id, []).get(r.user_id)).push(r.day);
    for (const u of users) u.streak = streaks(byUser.get(u.id) || [], today).current;
  }
  res.json(users.map(adminUserFlags));
}));

adminRouter.get('/users/:id', ah(async (req, res) => {
  const id = userId(req.params.id);
  const user = await one(`SELECT ${USER_COLUMNS} FROM users u WHERE u.id = $1`, [id]);
  if (!user) throw httpError(404, 'User not found');

  const [sections, dsa, activity, recent, today, premiumInfo] = await Promise.all([
    q(`SELECT s.slug, s.name, s.code, s.bg, s.fg, count(t.slug)::int AS total, count(p.item_key) FILTER (WHERE p.done)::int AS done
       FROM sections s LEFT JOIN topics t ON t.section_slug = s.slug AND t.status = 'published'
       LEFT JOIN progress p ON p.user_id = $1 AND p.item_type = 'topic' AND p.item_key = t.slug
       GROUP BY s.slug ORDER BY s.sort`, [id]),
    q(`SELECT dp.difficulty, count(*)::int AS total, count(p.item_key) FILTER (WHERE p.done)::int AS done
       FROM dsa_problems dp LEFT JOIN progress p ON p.user_id = $1 AND p.item_type = 'problem' AND p.item_key = dp.slug
       GROUP BY dp.difficulty`, [id]),
    q(`SELECT to_char(d::date, 'YYYY-MM-DD') AS day, COALESCE(a.count, 0) AS count
       FROM generate_series((now() AT TIME ZONE $2)::date - 29, (now() AT TIME ZONE $2)::date, interval '1 day') d
       LEFT JOIN activity a ON a.user_id = $1 AND a.day = d::date ORDER BY d`, [id, TZ]),
    q(taggedItemsSql('true', 15), [id]),
    one(`SELECT to_char((now() AT TIME ZONE $1)::date, 'YYYY-MM-DD') AS d`, [TZ]),
    one(`SELECT u.premium_granted_at AS "grantedAt", g.name AS "grantedBy",
        (SELECT count(*)::int FROM interviews i WHERE i.user_id = u.id AND i.status = 'finished') AS "interviewsDone",
        (SELECT score::float FROM interviews i WHERE i.user_id = u.id AND i.status = 'finished' ORDER BY finished_at DESC LIMIT 1) AS "lastInterviewScore",
        (SELECT score FROM resume_reviews r WHERE r.user_id = u.id AND r.kind = 'roast' ORDER BY id DESC LIMIT 1) AS "lastRoastScore",
        (SELECT count(*)::int FROM resume_reviews r WHERE r.user_id = u.id AND r.kind = 'roast') AS roasts,
        EXISTS (SELECT 1 FROM resumes r WHERE r.user_id = u.id) AS "hasResume"
      FROM users u LEFT JOIN users g ON g.id = u.premium_granted_by WHERE u.id = $1`, [id]),
  ]);
  const days = (await q(`SELECT to_char(day, 'YYYY-MM-DD') AS day FROM activity WHERE user_id = $1 AND count > 0 ORDER BY day`, [id])).map((r) => r.day);
  res.json({ ...adminUserFlags(user), streak: streaks(days, today.d), sections, dsa, activity, recent, premiumInfo });
}));
