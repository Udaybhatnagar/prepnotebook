import express from 'express';
import { q, one, TZ, CONTENT_LOCK, transaction } from './db.js';
import { adminEmails, requireUser } from './auth.js';
import { premiumStatusFor } from './premium-access.js';

export const router = express.Router();

// Wrap async handlers so errors reach the error middleware (Express 4).
export const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
export const httpError = (status, message) => Object.assign(new Error(message), { status, expose: true });
const like = (text) => '%' + String(text).replace(/[\\%_]/g, (m) => '\\' + m) + '%';

// ---------------------------------------------------------------- public
router.get('/health', ah(async (req, res) => {
  const row = await one("SELECT now() AS now, (SELECT count(*)::int FROM topics WHERE status = 'published') AS topics");
  res.json({ ok: true, ...row });
}));

// Numbers for the landing page
router.get('/public/stats', ah(async (req, res) => {
  res.json(await one(`SELECT
    (SELECT count(*)::int FROM sections) + 1 AS sections,
    (SELECT count(*)::int FROM topics WHERE status = 'published') AS lessons,
    (SELECT count(*)::int FROM questions x JOIN topics t ON t.slug = x.topic_slug WHERE t.status = 'published') AS questions,
    (SELECT count(*)::int FROM dsa_topics) AS "dsaTopics",
    (SELECT count(*)::int FROM dsa_problems) AS problems,
    (SELECT count(*)::int FROM companies) AS companies`));
}));

// Everything below needs a logged-in user. $1 is always the user id.
router.use((req, res, next) => (req.path.startsWith('/public') || req.path === '/health' ? next() : requireUser(req, res, next)));

// ---------------------------------------------------------------- sections
const isAdmin = (req) => req.user.role === 'admin';

// Company-wise practice is Premium. Free users see a short preview (COMPANY_FREE_PREVIEW, default 3, 0 = none).
const previewCount = () => {
  const n = Number(process.env.COMPANY_FREE_PREVIEW);
  return process.env.COMPANY_FREE_PREVIEW !== undefined && process.env.COMPANY_FREE_PREVIEW !== '' && Number.isInteger(n) && n >= 0 ? n : 3;
};
const hasPremium = async (req) => {
  if (req.hasPremium === undefined) req.hasPremium = !!(await premiumStatusFor(req.user.id))?.premium;
  return req.hasPremium;
};

const SECTION_LIST_SQL = `
  SELECT s.slug, s.name, s.code, s.bg, s.fg, s.sub, s.sort,
         count(t.slug)::int AS topics,
         count(t.slug) FILTER (WHERE t.level = 'Beginner')::int AS beginner,
         count(t.slug) FILTER (WHERE t.level = 'Intermediate')::int AS intermediate,
         count(t.slug) FILTER (WHERE t.level = 'Advanced')::int AS advanced,
         count(p.item_key) FILTER (WHERE p.done)::int AS done,
         (SELECT count(*)::int FROM questions qq JOIN topics tt ON tt.slug = qq.topic_slug WHERE tt.section_slug = s.slug AND (tt.status = 'published' OR $2)) AS questions
  FROM sections s
  LEFT JOIN topics t ON t.section_slug = s.slug AND (t.status = 'published' OR $2)
  LEFT JOIN progress p ON p.user_id = $1 AND p.item_type = 'topic' AND p.item_key = t.slug
  GROUP BY s.slug
  ORDER BY s.sort`;

router.get('/sections', ah(async (req, res) => {
  res.json(await q(SECTION_LIST_SQL, [req.user.id, isAdmin(req)]));
}));

router.get('/sections/:slug', ah(async (req, res) => {
  const section = await one(
    `SELECT slug, name, code, bg, fg, sub, description, tracks, videos, track_videos AS "trackVideos" FROM sections WHERE slug = $1`,
    [req.params.slug]);
  if (!section) throw httpError(404, 'Section not found');
  section.topics = await q(`
    SELECT t.slug, t.track, t.level, t.title, t.summary, t.mins, t.sort,
           COALESCE(p.done, false) AS done, COALESCE(p.important, false) AS important, COALESCE(p.revision, false) AS revision,
           (SELECT count(*)::int FROM questions qq WHERE qq.topic_slug = t.slug) AS "qCount",
           (SELECT count(*)::int FROM questions qq JOIN progress pq ON pq.user_id = $1 AND pq.item_type = 'question' AND pq.item_key = qq.id AND pq.done
             WHERE qq.topic_slug = t.slug) AS "qDone",
           (SELECT question FROM questions qq WHERE qq.topic_slug = t.slug ORDER BY qq.sort, qq.id LIMIT 1) AS "firstQuestion",
           (SELECT id FROM questions qq WHERE qq.topic_slug = t.slug ORDER BY qq.sort, qq.id LIMIT 1) AS "firstQuestionId"
    FROM topics t
    LEFT JOIN progress p ON p.user_id = $1 AND p.item_type = 'topic' AND p.item_key = t.slug
    WHERE t.section_slug = $2 AND (t.status = 'published' OR $3)
    ORDER BY t.sort, t.slug`, [req.user.id, req.params.slug, isAdmin(req)]);
  res.json(section);
}));

// ---------------------------------------------------------------- topics (lessons)
router.get('/topics/:slug', ah(async (req, res) => {
  const uid = req.user.id;
  const topic = await one(`
    SELECT t.slug, t.track, t.level, t.title, t.summary, t.mins, t.sort, t.content,
           s.slug AS "sectionSlug", s.name AS "sectionName", s.code AS "sectionCode", s.bg AS "sectionBg", s.fg AS "sectionFg",
           s.videos AS "sectionVideos", s.track_videos AS "trackVideos",
           COALESCE(p.done, false) AS done, COALESCE(p.important, false) AS important,
           COALESCE(p.revision, false) AS revision, COALESCE(p.note, '') AS note
    FROM topics t
    JOIN sections s ON s.slug = t.section_slug
    LEFT JOIN progress p ON p.user_id = $1 AND p.item_type = 'topic' AND p.item_key = t.slug
    WHERE t.slug = $2 AND (t.status = 'published' OR $3)`, [uid, req.params.slug, isAdmin(req)]);
  if (!topic) throw httpError(404, 'Lesson not found');

  const [questions, siblings] = await Promise.all([
    q(`SELECT qq.id, qq.question, qq.answer, qq.sort,
              COALESCE(p.done, false) AS done, COALESCE(p.important, false) AS important, COALESCE(p.revision, false) AS revision
       FROM questions qq
       LEFT JOIN progress p ON p.user_id = $1 AND p.item_type = 'question' AND p.item_key = qq.id
       WHERE qq.topic_slug = $2 ORDER BY qq.sort, qq.id`, [uid, topic.slug]),
    q(`SELECT t.slug, t.title, t.level, t.track, t.sort, COALESCE(p.done, false) AS done
       FROM topics t
       JOIN sections s ON s.slug = t.section_slug
       LEFT JOIN progress p ON p.user_id = $1 AND p.item_type = 'topic' AND p.item_key = t.slug
       WHERE t.section_slug = $2 AND (t.status = 'published' OR $3)
       ORDER BY COALESCE((SELECT i FROM jsonb_array_elements_text(s.tracks) WITH ORDINALITY AS x(v, i) WHERE x.v = t.track), 0),
                array_position(ARRAY['Beginner', 'Intermediate', 'Advanced'], t.level), t.sort, t.slug`, [uid, topic.sectionSlug, isAdmin(req)]),
  ]);

  // Reading order: track by track, Beginner → Advanced inside each.
  const i = siblings.findIndex((s) => s.slug === topic.slug);
  const trackVideos = topic.track && topic.trackVideos?.[topic.track];
  const own = topic.content?.videos || [];
  res.json({
    ...topic,
    videos: [...own, ...(Array.isArray(trackVideos) && trackVideos.length ? trackVideos : topic.sectionVideos)].filter((v, i, all) => all.findIndex((w) => w.url === v.url) === i),
    sectionVideos: undefined,
    trackVideos: undefined,
    questions,
    siblings: siblings.filter((s) => s.track === topic.track),
    position: i + 1,
    total: siblings.length,
    prev: siblings[i - 1] || null,
    next: siblings[i + 1] || null,
  });
}));

// ---------------------------------------------------------------- DSA
const DSA_LIST_SQL = `
  SELECT dt.slug, dt.name, dt.sort, dt.intro,
         count(dp.slug)::int AS total,
         count(dp.slug) FILTER (WHERE dp.difficulty = 'Easy')::int AS easy,
         count(dp.slug) FILTER (WHERE dp.difficulty = 'Medium')::int AS medium,
         count(dp.slug) FILTER (WHERE dp.difficulty = 'Hard')::int AS hard,
         count(p.item_key) FILTER (WHERE p.done)::int AS solved,
         count(p.item_key) FILTER (WHERE p.done AND dp.difficulty = 'Easy')::int AS "easySolved",
         count(p.item_key) FILTER (WHERE p.done AND dp.difficulty = 'Medium')::int AS "mediumSolved",
         count(p.item_key) FILTER (WHERE p.done AND dp.difficulty = 'Hard')::int AS "hardSolved"
  FROM dsa_topics dt
  LEFT JOIN dsa_problems dp ON dp.topic_slug = dt.slug
  LEFT JOIN progress p ON p.user_id = $1 AND p.item_type = 'problem' AND p.item_key = dp.slug
  GROUP BY dt.slug
  ORDER BY dt.sort`;

router.get('/dsa', ah(async (req, res) => {
  res.json(await q(DSA_LIST_SQL, [req.user.id]));
}));

router.get('/dsa/:slug', ah(async (req, res) => {
  const topic = await one(`SELECT slug, name, sort, intro, analogy, points, tips, videos FROM dsa_topics WHERE slug = $1`, [req.params.slug]);
  if (!topic) throw httpError(404, 'DSA topic not found');
  // "Asked at" company tags are part of Premium; free users get companies = null.
  topic.problems = await q(`
    SELECT dp.slug, dp.title, dp.difficulty, dp.pattern, dp.sort,
           COALESCE(p.done, false) AS done, COALESCE(p.important, false) AS important,
           COALESCE(p.revision, false) AS revision, COALESCE(p.note, '') AS note,
           CASE WHEN $3::boolean THEN (SELECT string_agg(x.name, ', ') FROM (
              SELECT co.name FROM company_problems cp JOIN companies co ON co.slug = cp.company_slug
              WHERE cp.slug = dp.slug ORDER BY cp.frequency DESC LIMIT 3) x) END AS companies
    FROM dsa_problems dp
    LEFT JOIN progress p ON p.user_id = $1 AND p.item_type = 'problem' AND p.item_key = dp.slug
    WHERE dp.topic_slug = $2
    ORDER BY dp.sort`, [req.user.id, topic.slug, await hasPremium(req)]);
  const all = await q(`SELECT slug, name, sort FROM dsa_topics ORDER BY sort`);
  const i = all.findIndex((t) => t.slug === topic.slug);
  topic.prev = all[i - 1] || null;
  topic.next = all[i + 1] || null;
  res.json(topic);
}));

// ---------------------------------------------------------------- companies
router.get('/companies', ah(async (req, res) => {
  if (!(await hasPremium(req))) {
    // Free users: just enough for the locked grid (no problem lists, no titles).
    return res.json(await q(`
      SELECT c.slug, c.name, c.sort, count(cp.slug)::int AS listed, true AS locked
      FROM companies c LEFT JOIN company_problems cp ON cp.company_slug = c.slug
      GROUP BY c.slug ORDER BY c.sort`));
  }
  res.json(await q(`
    SELECT c.slug, c.name, c.sort, c.total_tagged AS "totalTagged",
           count(cp.slug)::int AS listed,
           count(cp.slug) FILTER (WHERE cp.difficulty = 'Easy')::int AS easy,
           count(cp.slug) FILTER (WHERE cp.difficulty = 'Medium')::int AS medium,
           count(cp.slug) FILTER (WHERE cp.difficulty = 'Hard')::int AS hard,
           count(p.item_key) FILTER (WHERE p.done)::int AS solved,
           (SELECT string_agg(x.title, ', ') FROM (
              SELECT title FROM company_problems WHERE company_slug = c.slug ORDER BY sort LIMIT 3) x) AS top
    FROM companies c
    LEFT JOIN company_problems cp ON cp.company_slug = c.slug
    LEFT JOIN progress p ON p.user_id = $1 AND p.item_type = 'problem' AND p.item_key = cp.slug
    GROUP BY c.slug
    ORDER BY c.sort`, [req.user.id]));
}));

router.get('/companies/:slug', ah(async (req, res) => {
  const company = await one(`SELECT slug, name, rounds, also, total_tagged AS "totalTagged" FROM companies WHERE slug = $1`, [req.params.slug]);
  if (!company) throw httpError(404, 'Company not found');
  const premium = await hasPremium(req);
  const limit = premium ? null : previewCount();
  // Free users get only the first N problems; the rest of the list never leaves the server.
  company.problems = limit === 0 ? [] : await q(`
    SELECT cp.slug, cp.title, cp.difficulty, cp.frequency::float AS frequency, cp.topics, cp.recent, cp.sort,
           dp.topic_slug AS "dsaTopic",
           COALESCE(p.done, false) AS done, COALESCE(p.important, false) AS important, COALESCE(p.revision, false) AS revision
    FROM company_problems cp
    LEFT JOIN dsa_problems dp ON dp.slug = cp.slug
    LEFT JOIN progress p ON p.user_id = $1 AND p.item_type = 'problem' AND p.item_key = cp.slug
    WHERE cp.company_slug = $2
    ORDER BY cp.sort
    LIMIT $3`, [req.user.id, company.slug, limit]);
  if (!premium) {
    company.locked = true;
    company.totalProblems = (await one('SELECT count(*)::int AS n FROM company_problems WHERE company_slug = $1', [company.slug])).n;
  }
  res.json(company);
}));

// ---------------------------------------------------------------- progress
const EXISTS_SQL = {
  topic: "SELECT status FROM topics WHERE slug = $1",
  question: "SELECT t.status FROM questions x JOIN topics t ON t.slug = x.topic_slug WHERE x.id = $1",
  problem: "SELECT 'published' AS status FROM dsa_problems WHERE slug = $1 UNION ALL SELECT 'published' FROM company_problems WHERE slug = $1 LIMIT 1",
};
const boolOrNull = (v) => (typeof v === 'boolean' ? v : null);

router.put('/progress/:type/:key', ah(async (req, res) => {
  const uid = req.user.id;
  const { type, key } = req.params;
  if (!Object.hasOwn(EXISTS_SQL, type)) throw httpError(400, 'type must be topic, question or problem');

  const body = req.body || {};
  const done = boolOrNull(body.done);
  const important = boolOrNull(body.important);
  const revision = boolOrNull(body.revision);
  const note = typeof body.note === 'string' ? body.note.slice(0, 5000) : null;

  const row = await transaction(async (db) => {
    await db.query('SELECT pg_advisory_xact_lock_shared($1)', [CONTENT_LOCK]);
    // Serialize progress changes with an account reset or suspension.
    const { rows: [actor] } = await db.query("SELECT id, role, email FROM users WHERE id = $1 AND status = 'active' FOR UPDATE", [uid]);
    if (!actor) throw httpError(401, 'Please log in');
    const { rows: [item] } = await db.query(EXISTS_SQL[type], [key]);
    if (!item || (item.status === 'draft' && actor.role !== 'admin' && !adminEmails.includes(actor.email))) {
      throw httpError(404, `Unknown ${type}: ${key}`);
    }
    const { rows: [before] } = await db.query('SELECT done FROM progress WHERE user_id = $1 AND item_type = $2 AND item_key = $3', [uid, type, key]);
    const { rows: [saved] } = await db.query(`
      INSERT INTO progress (user_id, item_type, item_key, done, important, revision, note, done_at, updated_at)
      VALUES ($1, $2, $3, COALESCE($4::boolean, false), COALESCE($5::boolean, false), COALESCE($6::boolean, false),
              COALESCE($7::text, ''), CASE WHEN $4::boolean THEN now() END, now())
      ON CONFLICT (user_id, item_type, item_key) DO UPDATE SET
        done      = COALESCE($4::boolean, progress.done),
        important = COALESCE($5::boolean, progress.important),
        revision  = COALESCE($6::boolean, progress.revision),
        note      = COALESCE($7::text, progress.note),
        done_at   = CASE WHEN $4::boolean IS TRUE AND NOT progress.done THEN now()
                         WHEN $4::boolean IS FALSE THEN NULL ELSE progress.done_at END,
        updated_at = now()
      RETURNING item_type AS type, item_key AS key, done, important, revision, note, updated_at AS "updatedAt"`,
    [uid, type, key, done, important, revision, note]);

    if (done === true && !before?.done && item.status === 'published') {
      await db.query(`INSERT INTO activity (user_id, day, count) VALUES ($1, (now() AT TIME ZONE $2)::date, 1)
               ON CONFLICT (user_id, day) DO UPDATE SET count = activity.count + 1`, [uid, TZ]);
    }
    return saved;
  });
  res.json(row);
}));

// Items a user tagged, with titles and where they live. $1 = user id.
export function taggedItemsSql(where, limit) {
  return `
    SELECT p.item_type AS type, p.item_key AS key, p.done, p.important, p.revision, p.note, p.updated_at AS "updatedAt",
           CASE p.item_type WHEN 'topic' THEN t.title WHEN 'question' THEN qq.question ELSE COALESCE(dp.title, cp.title) END AS title,
           CASE p.item_type WHEN 'topic' THEN s1.name
                            WHEN 'question' THEN s2.name || ' · ' || t2.title
                            ELSE COALESCE('DSA · ' || dt.name, 'Company list') END AS context,
           COALESCE(t.section_slug, t2.section_slug) AS "sectionSlug",
           COALESCE(t.slug, t2.slug) AS "topicSlug",
           dp.topic_slug AS "dsaTopic",
           COALESCE(dp.difficulty, cp.difficulty) AS difficulty
    FROM progress p
    LEFT JOIN topics t ON p.item_type = 'topic' AND t.slug = p.item_key
    LEFT JOIN sections s1 ON s1.slug = t.section_slug
    LEFT JOIN questions qq ON p.item_type = 'question' AND qq.id = p.item_key
    LEFT JOIN topics t2 ON t2.slug = qq.topic_slug
    LEFT JOIN sections s2 ON s2.slug = t2.section_slug
    LEFT JOIN dsa_problems dp ON p.item_type = 'problem' AND dp.slug = p.item_key
    LEFT JOIN dsa_topics dt ON dt.slug = dp.topic_slug
    LEFT JOIN LATERAL (SELECT c.title, c.difficulty FROM company_problems c
                       WHERE p.item_type = 'problem' AND c.slug = p.item_key LIMIT 1) cp ON true
    WHERE p.user_id = $1 AND (${where})
      AND (t.status = 'published' OR t2.status = 'published' OR dp.slug IS NOT NULL OR cp.title IS NOT NULL)
    ORDER BY p.updated_at DESC
    LIMIT ${Number(limit)}`;
}

router.get('/revision', ah(async (req, res) => {
  res.json(await q(taggedItemsSql('p.revision OR p.important', 500), [req.user.id]));
}));

// ---------------------------------------------------------------- dashboard
export function streaks(days, today) {
  // days: ascending list of 'YYYY-MM-DD' with activity
  const set = new Set(days);
  const dayMs = 86_400_000;
  const toKey = (d) => d.toISOString().slice(0, 10);
  const start = new Date(today + 'T00:00:00Z');
  let cursor = set.has(today) ? start : new Date(start.getTime() - dayMs);
  let current = 0;
  while (set.has(toKey(cursor))) { current++; cursor = new Date(cursor.getTime() - dayMs); }
  let best = 0, run = 0, prev = null;
  for (const d of days) {
    const t = new Date(d + 'T00:00:00Z').getTime();
    run = prev !== null && t - prev === dayMs ? run + 1 : 1;
    best = Math.max(best, run);
    prev = t;
  }
  return { current, best };
}

export const READINESS_SQL = `
  ROUND(100 * (
    0.4 * (SELECT count(*) FROM progress p JOIN topics t ON t.slug = p.item_key WHERE p.user_id = u.id AND p.item_type = 'topic' AND p.done AND t.status = 'published')::numeric / GREATEST(1, (SELECT count(*) FROM topics WHERE status = 'published'))
  + 0.4 * (SELECT count(*) FROM progress p JOIN dsa_problems d ON d.slug = p.item_key WHERE p.user_id = u.id AND p.item_type = 'problem' AND p.done)::numeric / GREATEST(1, (SELECT count(*) FROM dsa_problems))
  + 0.2 * (SELECT count(*) FROM progress p JOIN questions x ON x.id = p.item_key JOIN topics t ON t.slug = x.topic_slug WHERE p.user_id = u.id AND p.item_type = 'question' AND p.done AND t.status = 'published')::numeric / GREATEST(1, (SELECT count(*) FROM questions x JOIN topics t ON t.slug = x.topic_slug WHERE t.status = 'published'))
  ))::int`;

router.get('/dashboard', ah(async (req, res) => {
  const uid = req.user.id;
  const premium = await hasPremium(req);
  const [totals, dsaByDiff, todayRow, activeDays, week, revise, recentSection, recentDsa, todayCount, readinessRow, companies] = await Promise.all([
    one(`SELECT
           (SELECT count(*)::int FROM topics WHERE status = 'published') AS "topicsTotal",
           (SELECT count(*)::int FROM progress p JOIN topics t ON t.slug = p.item_key WHERE p.user_id = $1 AND p.item_type = 'topic' AND p.done AND t.status = 'published') AS "topicsDone",
           (SELECT count(*)::int FROM questions x JOIN topics t ON t.slug = x.topic_slug WHERE t.status = 'published') AS "questionsTotal",
           (SELECT count(*)::int FROM progress p JOIN questions x ON x.id = p.item_key JOIN topics t ON t.slug = x.topic_slug WHERE p.user_id = $1 AND p.item_type = 'question' AND p.done AND t.status = 'published') AS "questionsDone",
           (SELECT count(*)::int FROM progress WHERE user_id = $1 AND item_type = 'problem' AND done) AS "problemsSolved",
           (SELECT count(*)::int FROM progress p
             LEFT JOIN questions x ON p.item_type = 'question' AND x.id = p.item_key
             LEFT JOIN topics t ON t.slug = CASE p.item_type WHEN 'topic' THEN p.item_key ELSE x.topic_slug END
             WHERE p.user_id = $1 AND p.important AND (p.item_type = 'problem' OR t.status = 'published')) AS important,
           (SELECT count(*)::int FROM progress p
             LEFT JOIN questions x ON p.item_type = 'question' AND x.id = p.item_key
             LEFT JOIN topics t ON t.slug = CASE p.item_type WHEN 'topic' THEN p.item_key ELSE x.topic_slug END
             WHERE p.user_id = $1 AND p.revision AND (p.item_type = 'problem' OR t.status = 'published')) AS revision,
           (SELECT count(*)::int FROM companies) AS companies`, [uid]),
    q(`SELECT dp.difficulty, count(*)::int AS total, count(p.item_key) FILTER (WHERE p.done)::int AS done
       FROM dsa_problems dp LEFT JOIN progress p ON p.user_id = $1 AND p.item_type = 'problem' AND p.item_key = dp.slug
       GROUP BY dp.difficulty`, [uid]),
    one(`SELECT to_char((now() AT TIME ZONE $1)::date, 'YYYY-MM-DD') AS today`, [TZ]),
    q(`SELECT to_char(day, 'YYYY-MM-DD') AS day FROM activity WHERE user_id = $1 AND count > 0 ORDER BY day`, [uid]),
    q(`SELECT to_char(d::date, 'YYYY-MM-DD') AS day, to_char(d::date, 'Dy') AS label, COALESCE(a.count, 0) AS count
       FROM generate_series((now() AT TIME ZONE $2)::date - 83, (now() AT TIME ZONE $2)::date, interval '1 day') d
       LEFT JOIN activity a ON a.user_id = $1 AND a.day = d::date ORDER BY d`, [uid, TZ]),
    q(taggedItemsSql('p.revision', 6), [uid]),
    one(`SELECT section_slug AS slug FROM (
           SELECT t.section_slug, p.updated_at FROM progress p JOIN topics t ON t.slug = p.item_key WHERE p.user_id = $1 AND p.item_type = 'topic' AND t.status = 'published'
           UNION ALL
           SELECT t.section_slug, p.updated_at FROM progress p JOIN questions x ON x.id = p.item_key
             JOIN topics t ON t.slug = x.topic_slug WHERE p.user_id = $1 AND p.item_type = 'question' AND t.status = 'published'
         ) r ORDER BY updated_at DESC LIMIT 1`, [uid]),
    one(`SELECT dp.topic_slug AS slug FROM progress p JOIN dsa_problems dp ON dp.slug = p.item_key
         WHERE p.user_id = $1 AND p.item_type = 'problem' ORDER BY p.updated_at DESC LIMIT 1`, [uid]),
    one(`SELECT COALESCE((SELECT count FROM activity WHERE user_id = $1 AND day = (now() AT TIME ZONE $2)::date), 0)::int AS n`, [uid, TZ]),
    one(`SELECT ${READINESS_SQL} AS readiness FROM users u WHERE u.id = $1`, [uid]),
    // "Practice by company": premium only.
    premium ? q(`SELECT c.slug, c.name, count(cp.slug)::int AS listed, count(p.item_key) FILTER (WHERE p.done)::int AS solved
       FROM companies c LEFT JOIN company_problems cp ON cp.company_slug = c.slug
       LEFT JOIN progress p ON p.user_id = $1 AND p.item_type = 'problem' AND p.item_key = cp.slug
       GROUP BY c.slug ORDER BY c.sort`, [uid]) : null,
  ]);

  const nextTopicSql = (sectionFilter) => `
    SELECT t.slug, t.title, t.level, t.track, t.mins, s.slug AS "sectionSlug", s.name AS "sectionName", s.code, s.bg, s.fg,
           (SELECT count(*)::int FROM topics x WHERE x.section_slug = s.slug AND x.status = 'published') AS "sectionTotal",
           (SELECT count(*)::int FROM topics x JOIN progress px ON px.user_id = $1 AND px.item_type = 'topic' AND px.item_key = x.slug AND px.done
             WHERE x.section_slug = s.slug AND x.status = 'published') AS "sectionDone"
    FROM topics t JOIN sections s ON s.slug = t.section_slug
    LEFT JOIN progress p ON p.user_id = $1 AND p.item_type = 'topic' AND p.item_key = t.slug
    WHERE COALESCE(p.done, false) = false AND t.status = 'published' ${sectionFilter}
    ORDER BY s.sort, t.sort LIMIT 1`;
  const nextTopic = (recentSection && await one(nextTopicSql('AND t.section_slug = $2'), [uid, recentSection.slug]))
    || await one(nextTopicSql(''), [uid]);

  // Current DSA topic: where you solved last; move on when it is complete.
  const dsaTopics = await q(DSA_LIST_SQL, [uid]);
  let dsaIndex = Math.max(0, dsaTopics.findIndex((t) => t.slug === recentDsa?.slug));
  while (dsaIndex < dsaTopics.length - 1 && dsaTopics[dsaIndex].solved >= dsaTopics[dsaIndex].total) dsaIndex++;
  const dsaTopic = dsaTopics[dsaIndex] || null;
  const [nextProblems, dsaVideos] = dsaTopic ? await Promise.all([
    q(`SELECT dp.slug, dp.title, dp.difficulty, dp.pattern FROM dsa_problems dp
       LEFT JOIN progress p ON p.user_id = $1 AND p.item_type = 'problem' AND p.item_key = dp.slug
       WHERE dp.topic_slug = $2 AND COALESCE(p.done, false) = false ORDER BY dp.sort LIMIT 3`, [uid, dsaTopic.slug]),
    one(`SELECT videos FROM dsa_topics WHERE slug = $1`, [dsaTopic.slug]),
  ]) : [[], null];

  const diff = Object.fromEntries(['Easy', 'Medium', 'Hard'].map((d) => [d, { total: 0, done: 0 }]));
  for (const r of dsaByDiff) diff[r.difficulty] = { total: r.total, done: r.done };
  const dsaTotal = diff.Easy.total + diff.Medium.total + diff.Hard.total;
  const dsaDone = diff.Easy.done + diff.Medium.done + diff.Hard.done;

  res.json({
    user: { name: req.user.name, role: req.user.role },
    today: todayRow.today,
    doneToday: todayCount.n,
    readiness: readinessRow.readiness,
    totals: { ...totals, dsaTotal, dsaDone },
    dsaByDifficulty: diff,
    streak: streaks(activeDays.map((r) => r.day), todayRow.today),
    week: week.slice(-7),
    heatmap: week,
    revise,
    nextTopic,
    companies,
    companiesLocked: !premium,
    dsa: dsaTopic && {
      slug: dsaTopic.slug, name: dsaTopic.name, total: dsaTopic.total, solved: dsaTopic.solved,
      problems: nextProblems,
      video: (dsaVideos?.videos || []).find((v) => v.type !== 'search') || null,
    },
  });
}));

// ---------------------------------------------------------------- search
router.get('/search', ah(async (req, res) => {
  const text = String(req.query.q || '').trim();
  if (text.length < 2) return res.json({ topics: [], questions: [], problems: [], dsaTopics: [], companies: [] });
  const p = like(text);
  const [topics, questions, problems, dsaTopics, companies] = await Promise.all([
    q(`SELECT t.slug, t.title, t.summary, t.level, t.section_slug AS "sectionSlug", s.name AS "sectionName"
       FROM topics t JOIN sections s ON s.slug = t.section_slug
       WHERE (t.title ILIKE $1 OR t.summary ILIKE $1 OR t.content->>'oneLine' ILIKE $1) AND (t.status = 'published' OR $2)
       ORDER BY (t.title ILIKE $1) DESC, s.sort, t.sort LIMIT 12`, [p, isAdmin(req)]),
    q(`SELECT x.id, x.question, t.slug AS "topicSlug", t.title AS "topicTitle", t.section_slug AS "sectionSlug"
       FROM questions x JOIN topics t ON t.slug = x.topic_slug
       WHERE (x.question ILIKE $1 OR x.answer ILIKE $1) AND (t.status = 'published' OR $2)
       ORDER BY (x.question ILIKE $1) DESC LIMIT 12`, [p, isAdmin(req)]),
    q(`SELECT DISTINCT ON (slug) slug, title, difficulty, "dsaTopic" FROM (
         SELECT slug, title, difficulty, topic_slug AS "dsaTopic" FROM dsa_problems WHERE title ILIKE $1
         UNION ALL
         SELECT slug, title, difficulty, NULL FROM company_problems WHERE title ILIKE $1
       ) x ORDER BY slug, "dsaTopic" NULLS LAST LIMIT 12`, [p]),
    q(`SELECT slug, name FROM dsa_topics WHERE name ILIKE $1 ORDER BY sort`, [p]),
    q(`SELECT slug, name FROM companies WHERE name ILIKE $1 ORDER BY sort`, [p]),
  ]);
  // Company pages are Premium: free users still find the company, marked locked (it opens the preview page).
  const locked = !(await hasPremium(req));
  res.json({ topics, questions, problems, dsaTopics, companies: locked ? companies.map((c) => ({ ...c, locked })) : companies });
}));
