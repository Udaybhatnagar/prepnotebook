// OA (online assessment) tests — Premium. Mounted at /api/oa.
// The server owns the clock, the grading and the violation count; the browser is never trusted for any of them.
import crypto from 'node:crypto';
import express from 'express';
import { q, one, transaction, TZ } from './db.js';
import { requireUser } from './auth.js';
import { ah, httpError } from './routes.js';
import { premiumStatusFor, requirePremium } from './premium-access.js';

export const oaRouter = express.Router();
oaRouter.use(requireUser, (req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });

export const MAX_VIOLATIONS = 5;
const GRACE = "interval '10 seconds'";      // late autosaves/submits after the deadline are accepted for 10 s
const DEDUPE_MS = 1500;                     // one real action (Alt+Tab = blur + hidden + fullscreen exit) = one violation
const KEYS = ['A', 'B', 'C', 'D'];
const VIOLATION_TYPES = new Set(['fullscreen_exit', 'tab_switch', 'window_blur', 'right_click', 'copy_paste',
  'blocked_shortcut', 'devtools_shortcut', 'page_reload', 'navigation']);
const SUBMIT_REASONS = new Set(['manual', 'time', 'navigation']);

export const RULES = [
  'The test runs in full screen. Keep it in full screen until you submit.',
  'Leaving full screen, switching to another tab or window, right-clicking, copying or pasting, pressing blocked shortcuts (like Ctrl+C, Ctrl+P, F12) or reloading the page each count as one violation.',
  `After ${MAX_VIOLATIONS} violations your test is submitted automatically.`,
  'The timer keeps running during warnings and if you close the page. When it reaches 0 your test is submitted.',
  'Your answers save automatically. If the page reloads, you can resume the same attempt (the reload counts as a violation).',
  'A web page cannot stop Alt+Tab, the Windows/Cmd key, Esc or a second device — it only detects when you leave and counts it. Please take the test honestly.',
];

const coded = (status, message, code) => Object.assign(httpError(status, message), { code });
const intId = (v) => {
  if (!/^\d{1,9}$/.test(String(v))) throw httpError(404, 'Attempt not found');
  return Number(v);
};
const testIdOf = (v) => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(v)) || String(v).length > 60) throw httpError(404, 'Test not found');
  return String(v);
};
const isPremiumUser = async (req) => !!(await premiumStatusFor(req.user.id))?.premium;

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const resultUrl = (id) => `/oa/result/${id}`;

const TEST_SQL = `
  SELECT t.id, t.subject_slug AS "subjectSlug", t.number, t.title, t.level, t.duration_min AS "durationMin",
         t.pass_percent AS "passPercent", t.question_count AS "questionCount",
         s.name AS "subjectName", s.code AS "subjectCode", s.bg, s.fg, s.section_slug AS "sectionSlug"
  FROM oa_tests t JOIN oa_subjects s ON s.slug = t.subject_slug`;

const ATTEMPT_SQL = `
  SELECT a.*, (now() > a.deadline_at + ${GRACE}) AS "pastGrace", (now() >= a.deadline_at - interval '3 seconds') AS "timeUp", now() AS "dbNow"
  FROM oa_attempts a`;

/* ---------------------------------------------------------------- grading */
async function finalize(db, attempt, status, reason) {
  const order = attempt.question_order || [];
  const { rows: qs } = await db.query('SELECT id, correct FROM oa_questions WHERE id = ANY($1::text[])', [order]);
  const correctById = new Map(qs.map((x) => [x.id, x.correct]));
  let score = 0;
  for (const id of order) {
    const chosen = (attempt.answers?.[id] || []).map((k) => attempt.option_order?.[id]?.[KEYS.indexOf(k)]).filter((i) => i !== undefined);
    const correct = correctById.get(id) || [];
    // all-or-nothing: the chosen set must equal the correct set (also covers single/output)
    if (chosen.length && chosen.length === correct.length && correct.every((i) => chosen.includes(i))) score++;
  }
  const max = order.length;
  const { rows: [test] } = await db.query('SELECT pass_percent FROM oa_tests WHERE id = $1', [attempt.test_id]);
  const percent = max ? Math.round((10000 * score) / max) / 100 : 0;
  const { rows: [done] } = await db.query(`
    UPDATE oa_attempts SET status = $2, submit_reason = $3, submitted_at = now(),
      score = $4, max_score = $5, percent = $6, passed = $7
    WHERE id = $1 AND status = 'in_progress' RETURNING id, status`,
  [attempt.id, status, reason, score, max, percent, percent >= (test?.pass_percent ?? 60)]);
  return done || null;
}

/** Auto-submits this user's in-progress attempt when its deadline (+ grace) has passed. */
async function closeExpired(userId) {
  const stale = await q(`SELECT id FROM oa_attempts WHERE user_id = $1 AND status = 'in_progress' AND now() > deadline_at + ${GRACE}`, [userId]);
  for (const { id } of stale) {
    await transaction(async (db) => {
      const { rows: [a] } = await db.query(`${ATTEMPT_SQL} WHERE a.id = $1 FOR UPDATE`, [id]);
      if (a?.status === 'in_progress' && a.pastGrace) await finalize(db, a, 'auto_submitted_time', 'time');
    });
  }
}

/** Locks the user's attempt row (404 for someone else's attempt). */
async function lockAttempt(db, id, userId) {
  const { rows: [a] } = await db.query(`${ATTEMPT_SQL} WHERE a.id = $1 AND a.user_id = $2 FOR UPDATE`, [id, userId]);
  if (!a) throw httpError(404, 'Attempt not found');
  return a;
}

/* ---------------------------------------------------------------- exam payload (never includes answers or explanations) */
async function examPayload(db, a) {
  const { rows: [test] } = await db.query(`${TEST_SQL} WHERE t.id = $1`, [a.test_id]);
  const { rows: qs } = await db.query(`SELECT id, type, prompt, code, lang, data_table AS "table", options
    FROM oa_questions WHERE id = ANY($1::text[])`, [a.question_order]);
  const byId = new Map(qs.map((x) => [x.id, x]));
  const questions = a.question_order.map((id) => {
    const x = byId.get(id);
    if (!x) return null;
    const order = a.option_order[id] || [0, 1, 2, 3];
    return {
      id, type: x.type, prompt: x.prompt, code: x.code, lang: x.lang, table: x.table,
      options: order.map((orig, i) => ({ key: KEYS[i], text: x.options[orig] })),
    };
  }).filter(Boolean);
  return {
    attemptId: a.id, status: a.status, test,
    startedAt: a.started_at, deadlineAt: a.deadline_at, serverNow: a.dbNow || new Date(),
    questions, answers: a.answers || {}, marked: a.marked || {},
    violations: a.violations, maxViolations: MAX_VIOLATIONS,
  };
}

/* ---------------------------------------------------------------- subjects + tests */
oaRouter.get('/subjects', ah(async (req, res) => {
  const uid = req.user.id;
  await closeExpired(uid);
  const [premium, subjects, tests, stats, inProgress, month] = await Promise.all([
    isPremiumUser(req),
    q(`SELECT slug, name, code, bg, fg, section_slug AS "sectionSlug" FROM oa_subjects ORDER BY sort`),
    q(`SELECT id, subject_slug AS "subjectSlug", number, title, level, duration_min AS "durationMin",
              pass_percent AS "passPercent", question_count AS "questionCount"
       FROM oa_tests WHERE published ORDER BY sort, number`),
    q(`SELECT test_id AS "testId", max(percent)::float AS best, count(*)::int AS attempts, bool_or(passed) AS passed,
              avg(percent)::float AS avg
       FROM oa_attempts WHERE user_id = $1 AND status <> 'in_progress' GROUP BY test_id`, [uid]),
    one(`SELECT a.id, a.test_id AS "testId", t.title, a.deadline_at AS "deadlineAt", now() AS "serverNow"
         FROM oa_attempts a JOIN oa_tests t ON t.id = a.test_id WHERE a.user_id = $1 AND a.status = 'in_progress'`, [uid]),
    one(`SELECT COALESCE(sum(violations), 0)::int AS violations, COALESCE(avg(percent), 0)::float AS avg, count(*)::int AS n
         FROM oa_attempts WHERE user_id = $1 AND status <> 'in_progress'
           AND date_trunc('month', started_at AT TIME ZONE $2) = date_trunc('month', now() AT TIME ZONE $2)`, [uid, TZ]),
  ]);
  const byTest = new Map(stats.map((s) => [s.testId, s]));
  const list = subjects.map((s) => {
    const own = tests.filter((t) => t.subjectSlug === s.slug).map((t) => {
      const st = byTest.get(t.id);
      return { ...t, best: st ? Math.round(st.best) : null, attempts: st?.attempts || 0, passed: !!st?.passed };
    });
    const taken = own.filter((t) => t.attempts);
    return {
      ...s, locked: !premium, tests: own,
      bestAvg: taken.length ? Math.round(taken.reduce((n, t) => n + t.best, 0) / taken.length) : null,
    };
  });
  const finished = stats.reduce((n, s) => n + s.attempts, 0);
  const best = list.filter((s) => s.bestAvg !== null).sort((a, b) => b.bestAvg - a.bestAvg)[0];
  res.json({
    locked: !premium,
    subjects: list,
    inProgress,
    stats: {
      testsPassed: stats.filter((s) => s.passed).length,
      totalTests: tests.length,
      attempts: finished,
      averageScore: finished ? Math.round(stats.reduce((n, s) => n + s.avg * s.attempts, 0) / finished) : null,
      bestSubject: best ? { slug: best.slug, name: best.name, percent: best.bestAvg } : null,
      violationsThisMonth: month.violations,
    },
  });
}));

oaRouter.get('/tests/:testId', ah(async (req, res) => {
  const uid = req.user.id;
  const id = testIdOf(req.params.testId);
  await closeExpired(uid);
  const test = await one(`${TEST_SQL} WHERE t.id = $1 AND t.published`, [id]);
  if (!test) throw httpError(404, 'Test not found');
  const [premium, tags, attempts, active, siblings] = await Promise.all([
    isPremiumUser(req),
    q(`SELECT topic_tag AS tag, count(*)::int AS n FROM oa_questions WHERE test_id = $1 AND NOT retired
       GROUP BY topic_tag ORDER BY n DESC, topic_tag`, [id]),
    q(`SELECT id, status, started_at AS "startedAt", submitted_at AS "submittedAt", score, max_score AS "maxScore",
              percent::float AS percent, passed, violations, submit_reason AS reason
       FROM oa_attempts WHERE user_id = $1 AND test_id = $2 AND status <> 'in_progress' ORDER BY started_at DESC LIMIT 20`, [uid, id]),
    one(`SELECT a.id, a.test_id AS "testId", t.title, a.deadline_at AS "deadlineAt", now() AS "serverNow"
         FROM oa_attempts a JOIN oa_tests t ON t.id = a.test_id WHERE a.user_id = $1 AND a.status = 'in_progress'`, [uid]),
    q(`SELECT id, number, title FROM oa_tests WHERE subject_slug = $1 AND published ORDER BY number`, [test.subjectSlug]),
  ]);
  res.json({
    ...test, locked: !premium, rules: RULES, maxViolations: MAX_VIOLATIONS,
    topicTags: tags.map((t) => t.tag), attempts,
    inProgress: active && active.testId === id ? active : null,
    otherInProgress: active && active.testId !== id ? active : null,
    siblings,
  });
}));

/* ---------------------------------------------------------------- start / resume */
oaRouter.post('/tests/:testId/start', requirePremium, ah(async (req, res) => {
  const uid = req.user.id;
  const id = testIdOf(req.params.testId);
  await closeExpired(uid);
  const run = () => transaction(async (db) => {
    // Serialize "start" for this user so two clicks can't race.
    await db.query('SELECT pg_advisory_xact_lock(730200, $1)', [uid]);
    const { rows: [existing] } = await db.query(`${ATTEMPT_SQL} WHERE a.user_id = $1 AND a.status = 'in_progress' FOR UPDATE`, [uid]);
    if (existing) {
      if (existing.test_id !== id) {
        const { rows: [t] } = await db.query('SELECT title FROM oa_tests WHERE id = $1', [existing.test_id]);
        return { conflict: { error: `You already have "${t?.title || existing.test_id}" in progress. Finish or submit it first.`,
          code: 'ATTEMPT_IN_PROGRESS', attemptId: existing.id, testId: existing.test_id } };
      }
      return { payload: { ...(await examPayload(db, existing)), resumed: true } };
    }
    const { rows: [test] } = await db.query('SELECT id, duration_min FROM oa_tests WHERE id = $1 AND published', [id]);
    if (!test) throw httpError(404, 'Test not found');
    const { rows: qs } = await db.query('SELECT id FROM oa_questions WHERE test_id = $1 AND NOT retired ORDER BY sort', [id]);
    if (!qs.length) throw httpError(409, 'This test has no questions yet.');
    const order = shuffle(qs.map((x) => x.id));
    const optionOrder = Object.fromEntries(order.map((qid) => [qid, shuffle([0, 1, 2, 3])]));
    const { rows: [created] } = await db.query(`
      INSERT INTO oa_attempts (user_id, test_id, question_order, option_order, deadline_at)
      VALUES ($1, $2, $3, $4, now() + make_interval(mins => $5)) RETURNING id`,
    [uid, id, JSON.stringify(order), JSON.stringify(optionOrder), test.duration_min]);
    const { rows: [a] } = await db.query(`${ATTEMPT_SQL} WHERE a.id = $1`, [created.id]);
    return { payload: { ...(await examPayload(db, a)), resumed: false } };
  });
  const out = await run();
  if (out.conflict) return res.status(409).json(out.conflict);
  res.status(out.payload.resumed ? 200 : 201).json(out.payload);
}));

oaRouter.get('/attempts/:id', requirePremium, ah(async (req, res) => {
  const id = intId(req.params.id);
  const out = await transaction(async (db) => {
    const a = await lockAttempt(db, id, req.user.id);
    if (a.status === 'in_progress' && a.pastGrace) await finalize(db, a, 'auto_submitted_time', 'time');
    else if (a.status === 'in_progress') return examPayload(db, a);
    const { rows: [now] } = await db.query('SELECT status FROM oa_attempts WHERE id = $1', [id]);
    return { attemptId: id, status: now.status, resultUrl: resultUrl(id) };
  });
  res.json(out);
}));

/* ---------------------------------------------------------------- autosave */
oaRouter.put('/attempts/:id/answer', requirePremium, ah(async (req, res) => {
  const id = intId(req.params.id);
  const { questionId, selected, marked } = req.body || {};
  if (typeof questionId !== 'string') throw httpError(400, 'questionId is required');
  if (selected !== undefined && (!Array.isArray(selected) || selected.some((k) => !KEYS.includes(k)) || new Set(selected).size !== selected.length)) {
    throw httpError(400, 'selected must be a list of option keys (A–D)');
  }
  if (marked !== undefined && typeof marked !== 'boolean') throw httpError(400, 'marked must be true or false');

  const a = await one(`${ATTEMPT_SQL} WHERE a.id = $1 AND a.user_id = $2`, [id, req.user.id]);
  if (!a) throw httpError(404, 'Attempt not found');
  if (a.status !== 'in_progress') throw coded(409, 'This test has already been submitted.', 'ATTEMPT_CLOSED');
  if (a.pastGrace) {
    await transaction(async (db) => {
      const locked = await lockAttempt(db, id, req.user.id);
      if (locked.status === 'in_progress') await finalize(db, locked, 'auto_submitted_time', 'time');
    });
    throw coded(409, 'Time is up — your test was submitted.', 'TIME_UP');
  }
  if (!a.question_order.includes(questionId)) throw httpError(400, 'That question is not part of this attempt');
  if (selected?.length > 1) {
    const x = await one('SELECT type FROM oa_questions WHERE id = $1', [questionId]);
    if (x?.type !== 'multi') throw httpError(400, 'Only one option can be chosen for this question');
  }
  // Single-key JSONB updates, guarded by status and deadline, so out-of-order saves can't clobber other answers.
  const row = await one(`
    UPDATE oa_attempts SET
      answers = CASE WHEN $3::jsonb IS NULL THEN answers
                     WHEN jsonb_array_length($3::jsonb) = 0 THEN answers - $2::text
                     ELSE answers || jsonb_build_object($2::text, $3::jsonb) END,
      marked  = CASE WHEN $4::boolean IS NULL THEN marked
                     WHEN $4 THEN marked || jsonb_build_object($2::text, true)
                     ELSE marked - $2::text END
    WHERE id = $1 AND status = 'in_progress' AND now() <= deadline_at + ${GRACE}
    RETURNING now() AS "savedAt"`,
  [id, questionId, selected === undefined ? null : JSON.stringify(selected), marked === undefined ? null : marked]);
  if (!row) throw coded(409, 'This test has already been submitted.', 'ATTEMPT_CLOSED');
  res.json({ ok: true, savedAt: row.savedAt });
}));

/* ---------------------------------------------------------------- violations (server counts and auto-submits) */
oaRouter.post('/attempts/:id/violation', ah(async (req, res) => {
  const id = intId(req.params.id);
  const type = String(req.body?.type || '');
  if (!VIOLATION_TYPES.has(type)) throw httpError(400, 'Unknown violation type');
  let details = req.body?.details && typeof req.body.details === 'object' ? req.body.details : {};
  if (JSON.stringify(details).length > 500) details = { note: 'details too long' };

  const out = await transaction(async (db) => {
    const a = await lockAttempt(db, id, req.user.id);
    const closed = (status) => ({ violations: a.violations, maxViolations: MAX_VIOLATIONS,
      autoSubmitted: status === 'auto_submitted_violations', status, resultUrl: resultUrl(id) });
    if (a.status !== 'in_progress') return closed(a.status);
    if (a.pastGrace) {
      await finalize(db, a, 'auto_submitted_time', 'time');
      return closed('auto_submitted_time');
    }
    const { rows: [recent] } = await db.query(`SELECT 1 FROM oa_violations WHERE attempt_id = $1
      AND created_at > now() - make_interval(secs => $2) LIMIT 1`, [id, DEDUPE_MS / 1000]);
    if (recent) return { violations: a.violations, maxViolations: MAX_VIOLATIONS, autoSubmitted: false, ignored: true };
    await db.query('INSERT INTO oa_violations (attempt_id, type, details) VALUES ($1, $2, $3)', [id, type, details]);
    const { rows: [u] } = await db.query('UPDATE oa_attempts SET violations = violations + 1 WHERE id = $1 RETURNING violations', [id]);
    if (u.violations >= MAX_VIOLATIONS) {
      await finalize(db, { ...a, violations: u.violations }, 'auto_submitted_violations', 'violations');
      return { violations: u.violations, maxViolations: MAX_VIOLATIONS, autoSubmitted: true, status: 'auto_submitted_violations', resultUrl: resultUrl(id) };
    }
    return { violations: u.violations, maxViolations: MAX_VIOLATIONS, autoSubmitted: false };
  });
  res.json(out);
}));

/* ---------------------------------------------------------------- submit (idempotent) */
oaRouter.post('/attempts/:id/submit', ah(async (req, res) => {
  const id = intId(req.params.id);
  const reason = SUBMIT_REASONS.has(req.body?.reason) ? req.body.reason : 'manual';
  const out = await transaction(async (db) => {
    const a = await lockAttempt(db, id, req.user.id);
    if (a.status === 'in_progress') {
      // "time" is only believed when the server's clock agrees the time is up.
      const status = a.timeUp && (reason === 'time' || a.pastGrace) ? 'auto_submitted_time' : 'submitted';
      await finalize(db, a, status, status === 'auto_submitted_time' ? 'time' : reason === 'time' ? 'manual' : reason);
    }
    const { rows: [now] } = await db.query('SELECT status FROM oa_attempts WHERE id = $1', [id]);
    return { attemptId: id, status: now.status, resultUrl: resultUrl(id) };
  });
  res.json(out);
}));

/* ---------------------------------------------------------------- result */
oaRouter.get('/attempts/:id/result', ah(async (req, res) => {
  const id = intId(req.params.id);
  await closeExpired(req.user.id);
  const a = await one(`SELECT a.*, percent::float AS pct,
      EXTRACT(EPOCH FROM (LEAST(a.submitted_at, a.deadline_at) - a.started_at))::int AS "timeTakenSec"
    FROM oa_attempts a WHERE a.id = $1 AND a.user_id = $2`, [id, req.user.id]);
  if (!a) throw httpError(404, 'Attempt not found');
  if (a.status === 'in_progress') throw coded(409, 'This test is still in progress.', 'NOT_SUBMITTED');

  const test = await one(`${TEST_SQL} WHERE t.id = $1`, [a.test_id]);
  const [qs, violations, next] = await Promise.all([
    q(`SELECT x.id, x.type, x.prompt, x.code, x.lang, x.data_table AS "table", x.options, x.correct, x.explanation,
              x.topic_tag AS "topicTag", x.topic_slug AS "topicSlug", tp.section_slug AS "sectionSlug"
       FROM oa_questions x LEFT JOIN topics tp ON tp.slug = x.topic_slug AND tp.status = 'published'
       WHERE x.id = ANY($1::text[])`, [a.question_order]),
    q(`SELECT type, details, created_at AS "at", EXTRACT(EPOCH FROM (created_at - $2::timestamptz))::int AS "offsetSec"
       FROM oa_violations WHERE attempt_id = $1 ORDER BY created_at`, [id, a.started_at]),
    one(`SELECT id, number, title FROM oa_tests WHERE subject_slug = $1 AND number > $2 AND published ORDER BY number LIMIT 1`,
      [test.subjectSlug, test.number]),
  ]);
  const byId = new Map(qs.map((x) => [x.id, x]));
  const questions = a.question_order.map((qid, i) => {
    const x = byId.get(qid);
    if (!x) return null;
    const order = a.option_order[qid] || [0, 1, 2, 3];
    const yours = a.answers?.[qid] || [];
    const correctKeys = order.map((orig, k) => (x.correct.includes(orig) ? KEYS[k] : null)).filter(Boolean);
    const right = yours.length === correctKeys.length && correctKeys.every((k) => yours.includes(k));
    return {
      n: i + 1, id: qid, type: x.type, prompt: x.prompt, code: x.code, lang: x.lang, table: x.table,
      options: order.map((orig, k) => ({ key: KEYS[k], text: x.options[orig] })),
      yours, correct: correctKeys, status: !yours.length ? 'skipped' : right ? 'correct' : 'wrong',
      marked: !!a.marked?.[qid], explanation: x.explanation, topicTag: x.topicTag,
      lessonUrl: x.topicSlug && x.sectionSlug ? `/learn/${x.sectionSlug}/${x.topicSlug}` : null,
    };
  }).filter(Boolean);

  // Breakdown by topic tag, weakest first. Tags with no lesson get a "practise this test" link instead.
  const tags = new Map();
  for (const x of questions) {
    const t = tags.get(x.topicTag) || { tag: x.topicTag, total: 0, correct: 0, lessonUrl: null };
    t.total++;
    if (x.status === 'correct') t.correct++;
    t.lessonUrl ||= x.lessonUrl;
    tags.set(x.topicTag, t);
  }
  const noLesson = [...tags.values()].filter((t) => !t.lessonUrl).map((t) => t.tag);
  const practice = noLesson.length ? await q(`
    SELECT DISTINCT ON (x.topic_tag) x.topic_tag AS tag, t.id, t.number, t.title
    FROM oa_questions x JOIN oa_tests t ON t.id = x.test_id
    WHERE t.subject_slug = $1 AND t.published AND NOT x.retired AND x.topic_tag = ANY($2::text[]) AND t.id <> $3
    ORDER BY x.topic_tag, t.number`, [test.subjectSlug, noLesson, test.id]) : [];
  const practiceByTag = new Map(practice.map((p) => [p.tag, p]));
  const breakdown = [...tags.values()].map((t) => {
    const p = practiceByTag.get(t.tag);
    return {
      ...t, percent: Math.round((100 * t.correct) / t.total),
      practice: t.lessonUrl ? null : p ? { testId: p.id, number: p.number, title: p.title }
        : { testId: test.id, number: test.number, title: test.title },
    };
  }).sort((x, y) => x.percent - y.percent || y.total - x.total);

  res.json({
    attemptId: id, test, status: a.status, reason: a.submit_reason,
    score: a.score, maxScore: a.max_score, percent: a.pct, passed: a.passed,
    startedAt: a.started_at, submittedAt: a.submitted_at, timeTakenSec: Math.max(0, a.timeTakenSec || 0),
    violations, maxViolations: MAX_VIOLATIONS, questions, breakdown,
    counts: {
      correct: questions.filter((x) => x.status === 'correct').length,
      wrong: questions.filter((x) => x.status === 'wrong').length,
      skipped: questions.filter((x) => x.status === 'skipped').length,
      marked: questions.filter((x) => x.marked).length,
    },
    nextTest: next,
  });
}));

/* ---------------------------------------------------------------- history */
oaRouter.get('/history', ah(async (req, res) => {
  await closeExpired(req.user.id);
  res.json(await q(`
    SELECT a.id, a.test_id AS "testId", t.number, t.title, t.level, s.slug AS "subjectSlug", s.name AS "subjectName",
           a.status, a.started_at AS "startedAt", a.submitted_at AS "submittedAt", a.score, a.max_score AS "maxScore",
           a.percent::float AS percent, a.passed, a.violations, a.submit_reason AS reason,
           EXTRACT(EPOCH FROM (LEAST(COALESCE(a.submitted_at, now()), a.deadline_at) - a.started_at))::int AS "timeTakenSec"
    FROM oa_attempts a JOIN oa_tests t ON t.id = a.test_id JOIN oa_subjects s ON s.slug = t.subject_slug
    WHERE a.user_id = $1 ORDER BY a.started_at DESC LIMIT 300`, [req.user.id]));
}));

// If the OA tables were never created on this database (db:setup not run yet), say so
// instead of a generic 500. 42P01 = undefined_table.
oaRouter.use((err, req, res, next) => {
  if (err?.code === '42P01' && /\boa_/.test(err.message || '')) {
    console.error('OA tables are missing — run `npm run db:setup` against this database.');
    return res.status(503).json({ error: 'OA tests are not set up on this server yet. The admin needs to run npm run db:setup.', code: 'OA_NOT_SETUP' });
  }
  next(err);
});
