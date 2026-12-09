// Premium: resume upload, AI interview, roast and fix. Mounted at /api/premium.
import express from 'express';
import { extractText, getDocumentProxy } from 'unpdf';
import { q, one, TZ, transaction } from './db.js';
import { requireUser } from './auth.js';
import { ah, httpError } from './routes.js';
import { premiumStatusFor, requirePremium } from './premium-access.js';
import { aiMode, generateJSON } from './ai/index.js';
import * as P from './ai/prompts.js';

export const premiumRouter = express.Router();
premiumRouter.use(requireUser, (req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });

const coded = (status, message, code) => Object.assign(httpError(status, message), { code });

/* ---------------------------------------------------------------- limits */
const envInt = (name, def) => {
  const n = Number(process.env[name]);
  return process.env[name] !== undefined && Number.isInteger(n) && n >= 0 ? n : def;
};
const LIMITS = {
  interview: envInt('PREMIUM_DAILY_INTERVIEWS', 3),
  roast: envInt('PREMIUM_DAILY_ROASTS', 10),
  fix: envInt('PREMIUM_DAILY_FIXES', 10),
};
LIMITS.regen = LIMITS.fix * 5; // "try another version" is a small usage
LIMITS.resume = 10;
const LIMIT_TEXT = {
  interview: (n) => `You've used today's ${n} interview${n === 1 ? '' : 's'}. Come back tomorrow!`,
  roast: (n) => `You've used today's ${n} roast${n === 1 ? '' : 's'}. Come back tomorrow!`,
  fix: (n) => `You've used today's ${n} fix run${n === 1 ? '' : 's'}. Come back tomorrow!`,
  regen: (n) => `You've used today's ${n} rewrites. Come back tomorrow!`,
  resume: (n) => `You can upload a resume ${n} times a day. Come back tomorrow!`,
};

/** Counts one use of `kind` for today (APP_TIMEZONE). Returns a refund() for failed AI calls. */
async function consume(req, kind) {
  const unlimited = !!req.premium?.isAdmin;
  const limit = unlimited ? 2147483647 : LIMITS[kind];
  const row = limit > 0 ? await one(`
    INSERT INTO ai_usage (user_id, day, kind, count) VALUES ($1, (now() AT TIME ZONE $2)::date, $3, 1)
    ON CONFLICT (user_id, day, kind) DO UPDATE SET count = ai_usage.count + 1 WHERE ai_usage.count < $4
    RETURNING to_char(day, 'YYYY-MM-DD') AS day`, [req.user.id, TZ, kind, limit]) : null;
  if (!row) throw coded(429, LIMIT_TEXT[kind](limit), 'DAILY_LIMIT');
  return () => q('UPDATE ai_usage SET count = GREATEST(count - 1, 0) WHERE user_id = $1 AND day = $2 AND kind = $3',
    [req.user.id, row.day, kind]).catch(() => {});
}

// Stops double-clicks: at most one AI request every 3 seconds per user and action
// (so "last answer" followed by "finish" is not blocked).
const lastAi = new Map();
function aiGate(req) {
  const now = Date.now();
  const key = `${req.user.id}:${req.route?.path || req.path}`;
  if (now - (lastAi.get(key) || 0) < 3000) {
    throw coded(429, 'One moment — please wait a few seconds between AI requests.', 'RATE_LIMIT');
  }
  lastAi.set(key, now);
  if (lastAi.size > 10_000) for (const [k, t] of lastAi) if (now - t > 60_000) lastAi.delete(k);
}

async function runAI(req, kind, args, { gate = true } = {}) {
  if (gate) aiGate(req);
  const refund = kind ? await consume(req, kind) : null;
  try {
    return await generateJSON(args);
  } catch (err) {
    await refund?.();
    throw err;
  }
}

const intId = (v) => {
  if (!/^\d{1,9}$/.test(String(v))) throw httpError(404, 'Not found');
  return Number(v);
};
const cleanRole = (v, fallback = 'React / MERN developer') => {
  const s = String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, 60);
  return s.length >= 2 ? s : fallback;
};
const nowIso = () => new Date().toISOString();

async function getResume(userId, withText = true) {
  return one(`SELECT file_name AS "fileName", pages, profile, uploaded_at AS "uploadedAt" ${withText ? ', text' : ''}
    FROM resumes WHERE user_id = $1`, [userId]);
}
async function needResume(userId) {
  const r = await getResume(userId);
  if (!r) throw httpError(400, 'Upload your resume first');
  return r;
}

/* ================================================================ open to every user */
premiumRouter.get('/status', ah(async (req, res) => {
  const uid = req.user.id;
  const [s, usage, resume, pending] = await Promise.all([
    premiumStatusFor(uid),
    q(`SELECT kind, count FROM ai_usage WHERE user_id = $1 AND day = (now() AT TIME ZONE $2)::date`, [uid, TZ]),
    one('SELECT 1 AS ok FROM resumes WHERE user_id = $1', [uid]),
    one(`SELECT created_at AS "createdAt" FROM premium_requests WHERE user_id = $1 AND status = 'pending'`, [uid]),
  ]);
  const used = Object.fromEntries(usage.map((u) => [u.kind, u.count]));
  res.json({
    premium: !!s?.premium,
    until: s?.until || null,
    isAdmin: !!s?.isAdmin,
    limits: s?.isAdmin ? { interviews: null, roasts: null, fixes: null }
      : { interviews: LIMITS.interview, roasts: LIMITS.roast, fixes: LIMITS.fix },
    usedToday: { interviews: used.interview || 0, roasts: used.roast || 0, fixes: used.fix || 0 },
    hasResume: !!resume,
    pendingRequest: !!pending,
    pendingSince: pending?.createdAt || null,
    demo: aiMode() === 'mock',
  });
}));

const requestTimes = new Map();
premiumRouter.post('/request', ah(async (req, res) => {
  const uid = req.user.id;
  const s = await premiumStatusFor(uid);
  if (s?.premium) throw httpError(400, 'You already have Premium.');
  const message = String(req.body?.message ?? '').trim().slice(0, 500);
  const now = Date.now();
  const recent = (requestTimes.get(uid) || []).filter((t) => now - t < 86_400_000);
  const today = await one(`SELECT count(*)::int AS n FROM premium_requests WHERE user_id = $1 AND created_at > now() - interval '1 day'`, [uid]);
  if (recent.length >= 3 || today.n >= 3) throw coded(429, 'You have sent several requests today. Please wait for the admin to reply.', 'RATE_LIMIT');
  try {
    await q('INSERT INTO premium_requests (user_id, message) VALUES ($1, $2)', [uid, message]);
  } catch (err) {
    if (err.code === '23505') throw httpError(409, 'Your request is already waiting for the admin.');
    throw err;
  }
  requestTimes.set(uid, [...recent, now]);
  res.status(201).json({ ok: true, pendingRequest: true });
}));

/* ================================================================ premium only */
premiumRouter.use(requirePremium);

/* ---------------------------------------------------------------- resume */
const MAX_PDF = 2 * 1024 * 1024;
const SCANNED = 'This PDF looks like a scanned image. Please upload a text-based PDF (export from Word/Google Docs).';

function cleanText(raw) {
  return String(raw || '')
    .replace(/\r/g, '')
    .replace(/[\t\f\v ]+/g, ' ')
    .split('\n').map((l) => l.replace(/ {2,}/g, ' ').trim()).join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

premiumRouter.post('/resume', ah(async (req, res) => {
  const fileName = String(req.body?.fileName || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '').trim().slice(0, 120);
  const data = req.body?.dataBase64;
  if (!/\.pdf$/i.test(fileName)) throw httpError(400, 'Please upload a PDF file.');
  if (typeof data !== 'string' || !data) throw httpError(400, 'The file is empty.');
  const b64 = data.replace(/^data:[^,]*,/, '');
  if (b64.length > Math.ceil(MAX_PDF / 3) * 4 + 16) throw httpError(400, 'This PDF is bigger than 2 MB. Please upload a smaller file.');
  const buf = Buffer.from(b64, 'base64');
  if (buf.length > MAX_PDF) throw httpError(400, 'This PDF is bigger than 2 MB. Please upload a smaller file.');
  if (buf.length < 8 || buf.subarray(0, 5).toString('latin1') !== '%PDF-') throw httpError(400, 'This file is not a valid PDF.');

  let pages;
  let text;
  try {
    const doc = await getDocumentProxy(new Uint8Array(buf));
    pages = doc.numPages;
    if (pages > 3) throw httpError(400, `Your resume has ${pages} pages. Please upload one with at most 3 pages.`);
    const out = await extractText(doc, { mergePages: false });
    text = cleanText((Array.isArray(out.text) ? out.text : [out.text]).join('\n\n'));
  } catch (err) {
    if (err.expose) throw err;
    throw httpError(400, 'We couldn’t read this PDF. Please export it again from Word or Google Docs and retry.');
  }
  if (text.replace(/\s/g, '').length < 150) throw httpError(400, SCANNED);
  if (text.length > 20_000) text = text.slice(0, 20_000);

  const profile = await runAI(req, 'resume', P.profilePrompt(text));
  const row = await one(`
    INSERT INTO resumes (user_id, file_name, pages, text, profile, uploaded_at) VALUES ($1, $2, $3, $4, $5, now())
    ON CONFLICT (user_id) DO UPDATE SET file_name = EXCLUDED.file_name, pages = EXCLUDED.pages, text = EXCLUDED.text,
      profile = EXCLUDED.profile, uploaded_at = now()
    RETURNING file_name AS "fileName", pages, profile, uploaded_at AS "uploadedAt"`,
  [req.user.id, fileName, pages, text, JSON.stringify(profile)]);
  res.status(201).json(row);
}));

premiumRouter.get('/resume', ah(async (req, res) => {
  const r = await getResume(req.user.id, req.query.withText === '1');
  res.json({ resume: r || null });
}));

premiumRouter.delete('/resume', ah(async (req, res) => {
  await q('DELETE FROM resumes WHERE user_id = $1', [req.user.id]);
  res.json({ ok: true });
}));

/* ---------------------------------------------------------------- interviews */
const LEVELS = ['easy', 'medium', 'hard'];
const MODES = ['text', 'voice'];

async function loadInterview(req) {
  const iv = await one(`SELECT id, role, level, mode, status, plan, messages, current_index AS "currentIndex", report, score,
      started_at AS "startedAt", finished_at AS "finishedAt" FROM interviews WHERE id = $1 AND user_id = $2`,
  [intId(req.params.id), req.user.id]);
  if (!iv) throw httpError(404, 'Interview not found');
  if (iv.score !== null) iv.score = Number(iv.score);
  return iv;
}
function needActive(iv) {
  if (iv.status !== 'active') throw httpError(400, 'This interview has already ended.');
  const last = iv.messages[iv.messages.length - 1];
  if (!last || last.from !== 'ai' || iv.currentIndex >= iv.plan.length) throw httpError(409, 'There is no open question. Please reload the page.');
}
async function saveTurn(iv, messages, currentIndex) {
  const row = await one(`UPDATE interviews SET messages = $1, current_index = $2
    WHERE id = $3 AND status = 'active' AND jsonb_array_length(messages) = $4 RETURNING id`,
  [JSON.stringify(messages), currentIndex, iv.id, iv.messages.length]);
  if (!row) throw httpError(409, 'This interview changed in another tab. Please reload the page.');
}
function nextQuestion(iv, index, bridge = '') {
  if (index >= iv.plan.length) return null;
  const t = iv.plan[index];
  return { from: 'ai', kind: 'question', text: bridge ? `${bridge} ${t.question}` : t.question, topicIndex: index, tip: t.tip || '', at: nowIso() };
}

premiumRouter.post('/interviews', ah(async (req, res) => {
  const role = cleanRole(req.body?.role);
  const level = LEVELS.includes(req.body?.level) ? req.body.level : 'medium';
  const mode = MODES.includes(req.body?.mode) ? req.body.mode : 'text';
  const resume = await needResume(req.user.id);
  await q(`UPDATE interviews SET status = 'abandoned'
    WHERE user_id = $1 AND status = 'active' AND started_at < now() - interval '2 hours'`, [req.user.id]);

  const { topics } = await runAI(req, 'interview', P.planPrompt({ profile: resume.profile, role, level }));
  const plan = topics.slice(0, 8);
  const first = nextQuestion({ plan }, 0);
  const row = await one(`INSERT INTO interviews (user_id, role, level, mode, plan, messages) VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING id`, [req.user.id, role, level, mode, JSON.stringify(plan), JSON.stringify([first])]);
  res.status(201).json({ id: row.id, plan, firstQuestion: first });
}));

premiumRouter.get('/interviews', ah(async (req, res) => {
  res.json(await q(`SELECT id, role, level, mode, status, score::float AS score, current_index AS "currentIndex",
      jsonb_array_length(plan) AS total, started_at AS "startedAt", finished_at AS "finishedAt"
    FROM interviews WHERE user_id = $1 ORDER BY started_at DESC LIMIT 50`, [req.user.id]));
}));

premiumRouter.get('/interviews/:id', ah(async (req, res) => res.json(await loadInterview(req))));

premiumRouter.post('/interviews/:id/answer', ah(async (req, res) => {
  const text = String(req.body?.text ?? '').trim();
  if (!text) throw httpError(400, 'Type or say an answer first.');
  if (text.length > 2000) throw httpError(400, 'Answers can be up to 2,000 characters.');
  const spoken = req.body?.spoken === true;
  const seconds = Math.min(3600, Math.max(0, Math.round(Number(req.body?.seconds) || 0)));
  const iv = await loadInterview(req);
  needActive(iv);

  const idx = iv.currentIndex;
  const topic = iv.plan[idx];
  const exchange = iv.messages.filter((m) => m.topicIndex === idx);
  const canFollowUp = exchange.filter((m) => m.kind === 'followup').length < 1;
  const answer = { from: 'user', kind: 'answer', text, topicIndex: idx, spoken, seconds, at: nowIso() };

  // A topic gets at most one follow-up; after that, move on without calling the AI.
  const decision = canFollowUp
    ? await runAI(req, null, P.turnPrompt({ role: iv.role, level: iv.level, topic, exchange, answer: text, canFollowUp, nextTopic: iv.plan[idx + 1] }))
    : { action: 'next', bridge: '' };

  let next;
  let newIndex = idx;
  if (decision.action === 'followup') {
    next = { from: 'ai', kind: 'followup', text: decision.followup, topicIndex: idx, tip: decision.tip || '', at: nowIso() };
  } else {
    newIndex = idx + 1;
    next = nextQuestion(iv, newIndex, decision.bridge);
  }
  await saveTurn(iv, [...iv.messages, answer, ...(next ? [next] : [])], newIndex);
  res.json({ answer, next, progress: { current: Math.min(newIndex + 1, iv.plan.length), total: iv.plan.length }, done: newIndex >= iv.plan.length });
}));

premiumRouter.post('/interviews/:id/skip', ah(async (req, res) => {
  const iv = await loadInterview(req);
  needActive(iv);
  const idx = iv.currentIndex;
  const answer = { from: 'user', kind: 'answer', text: '', skipped: true, topicIndex: idx, at: nowIso() };
  const next = nextQuestion(iv, idx + 1);
  await saveTurn(iv, [...iv.messages, answer, ...(next ? [next] : [])], idx + 1);
  res.json({ answer, next, progress: { current: Math.min(idx + 2, iv.plan.length), total: iv.plan.length }, done: idx + 1 >= iv.plan.length });
}));

function transcript(iv) {
  const qa = [];
  iv.plan.forEach((t, i) => {
    const msgs = iv.messages.filter((m) => m.topicIndex === i);
    const firstAnswer = msgs.find((m) => m.from === 'user');
    if (!firstAnswer) return;
    const followups = [];
    msgs.forEach((m, k) => {
      if (m.kind === 'followup') followups.push({ q: m.text, a: msgs.slice(k + 1).find((x) => x.from === 'user')?.text || '' });
    });
    qa.push({ topicIndex: i, question: t.question, answer: firstAnswer.text, skipped: !!firstAnswer.skipped, followups });
  });
  return qa;
}

premiumRouter.post('/interviews/:id/finish', ah(async (req, res) => {
  const iv = await loadInterview(req);
  if (iv.status === 'finished') return res.json(iv);
  if (iv.status !== 'active') throw httpError(400, 'This interview has already ended.');
  const qa = transcript(iv);
  if (!qa.some((x) => !x.skipped)) throw httpError(400, 'Answer at least one question to get a report.');

  const lessons = await q(`SELECT t.slug, t.title, t.section_slug AS "sectionSlug" FROM topics t JOIN sections s ON s.slug = t.section_slug
    WHERE t.status = 'published' ORDER BY s.sort, t.sort`);
  const r = await runAI(req, null, P.reportPrompt({ role: iv.role, level: iv.level, qa, lessons }));

  const bySlug = new Map(lessons.map((l) => [l.slug, l]));
  const breakdown = P.BREAKDOWN_SKILLS.map((skill) => {
    const key = skill.toLowerCase().split(/[ /]/)[0];
    const hit = r.breakdown.find((b) => b.skill.toLowerCase().includes(key));
    return { skill, score: hit ? hit.score : r.score };
  });
  const perQuestion = qa.map((x, i) => {
    const hit = r.perQuestion.find((p) => p.topicIndex === x.topicIndex) || r.perQuestion[i];
    return {
      n: x.topicIndex + 1,
      question: iv.plan[x.topicIndex].question,
      title: iv.plan[x.topicIndex].title,
      yourAnswerShort: x.skipped ? 'Skipped.' : hit?.yourAnswerShort || x.answer.slice(0, 200),
      score: x.skipped ? Math.min(hit?.score ?? 0, 2) : hit?.score ?? Math.round(r.score),
      betterAnswer: hit?.betterAnswer || '',
    };
  });
  const minutes = Math.max(1, Math.round((Date.now() - new Date(iv.startedAt).getTime()) / 60000));
  const report = {
    score: r.score, verdict: r.verdict, summary: r.summary, breakdown,
    strengths: r.strengths, improve: r.improve, perQuestion,
    suggestedLessons: [...new Set(r.suggestedLessons)].filter((s) => bySlug.has(s)).slice(0, 3).map((s) => bySlug.get(s)),
    minutes, questions: qa.length,
  };
  const row = await one(`UPDATE interviews SET status = 'finished', report = $1, score = $2, finished_at = now()
    WHERE id = $3 AND status = 'active' RETURNING id`, [JSON.stringify(report), report.score, iv.id]);
  if (!row) throw httpError(409, 'This interview changed in another tab. Please reload the page.');
  res.json(await loadInterview(req));
}));

/* ---------------------------------------------------------------- roast */
const SPICES = ['honest', 'spicy', 'extra'];
const ORDER = { big: 0, medium: 1, small: 2 };

function finishRoast(raw, resume) {
  const issues = raw.issues.slice().sort((a, b) => ORDER[a.level] - ORDER[b.level]).map((x, i) => ({ id: `i${i + 1}`, ...x }));
  const counts = { big: 0, medium: 0, small: 0 };
  issues.forEach((x) => { counts[x.level]++; });
  const find = (re) => raw.ats.find((a) => re.test(a.check));
  const nameParts = String(resume.profile?.name || '').toLowerCase().split(/\s+/).filter((p) => p.length >= 3);
  const file = resume.fileName.toLowerCase();
  const ats = [
    { check: 'Text can be selected (not an image)', pass: true },
    { check: 'Standard headings (Experience, Projects)', pass: find(/heading/i)?.pass ?? true },
    { check: 'Single column layout', pass: find(/column/i)?.pass ?? true },
    { check: 'Contact info in plain text', pass: find(/contact/i)?.pass ?? true },
    { check: 'File name includes your name', pass: nameParts.some((p) => file.includes(p)) },
    { check: resume.pages <= 1 ? '1 page — a good length' : 'Sensible length (1–2 pages)', pass: resume.pages <= 2 },
  ];
  return { score: Math.round(raw.score), headline: raw.headline, oneLiner: raw.oneLiner, counts, issues, ats, missingKeywords: raw.missingKeywords };
}

async function createRoast(req, resume, role, spice, opts) {
  const raw = await runAI(req, 'roast', P.roastPrompt({ text: resume.text, role, spice }), opts);
  const result = finishRoast(raw, resume);
  const row = await one(`INSERT INTO resume_reviews (user_id, kind, role, spice, result, score) VALUES ($1, 'roast', $2, $3, $4, $5)
    RETURNING id, created_at AS "createdAt"`, [req.user.id, role, spice, JSON.stringify(result), result.score]);
  return { id: row.id, role, spice, createdAt: row.createdAt, ...result };
}

const REVIEW_COLUMNS = `id, role, spice, score, created_at AS "createdAt", source_review_id AS "roastId"`;
async function loadReview(req, kind, which) {
  const row = which === 'latest'
    ? await one(`SELECT ${REVIEW_COLUMNS}, result FROM resume_reviews WHERE user_id = $1 AND kind = $2 ORDER BY id DESC LIMIT 1`, [req.user.id, kind])
    : await one(`SELECT ${REVIEW_COLUMNS}, result FROM resume_reviews WHERE user_id = $1 AND kind = $2 AND id = $3`, [req.user.id, kind, intId(which)]);
  if (!row) return null;
  const { result, ...meta } = row;
  return { ...result, ...meta };
}

premiumRouter.post('/roast', ah(async (req, res) => {
  const role = cleanRole(req.body?.role);
  const spice = SPICES.includes(req.body?.spice) ? req.body.spice : 'spicy';
  const resume = await needResume(req.user.id);
  res.status(201).json(await createRoast(req, resume, role, spice));
}));

premiumRouter.get('/roasts', ah(async (req, res) => {
  res.json(await q(`SELECT ${REVIEW_COLUMNS}, jsonb_array_length(result->'issues') AS issues, result->>'headline' AS headline
    FROM resume_reviews WHERE user_id = $1 AND kind = 'roast' ORDER BY id DESC LIMIT 50`, [req.user.id]));
}));
premiumRouter.get('/roasts/:id', ah(async (req, res) => {
  const r = await loadReview(req, 'roast', req.params.id);
  if (!r && req.params.id !== 'latest') throw httpError(404, 'Roast not found');
  res.json(r);
}));

/* ---------------------------------------------------------------- fix */
premiumRouter.post('/fix', ah(async (req, res) => {
  const resume = await needResume(req.user.id);
  aiGate(req);
  let roast = req.body?.roastId ? await loadReview(req, 'roast', req.body.roastId) : await loadReview(req, 'roast', 'latest');
  if (req.body?.roastId && !roast) throw httpError(404, 'Roast not found');
  const role = cleanRole(req.body?.role, roast?.role);
  if (!roast) roast = await createRoast(req, resume, role, 'honest', { gate: false });

  const raw = await runAI(req, 'fix', P.fixPrompt({ text: resume.text, role, roast }), { gate: false });
  const scoreBefore = roast.score;
  const result = {
    scoreBefore,
    scoreAfter: Math.min(98, Math.max(scoreBefore + 1, Math.round(raw.scoreAfter))),
    fixes: raw.fixes.map((f, i) => ({ id: `f${i + 1}`, ...f, accepted: false })),
    newSummary: raw.newSummary,
    skillsGrouped: raw.skillsGrouped.filter((g) => g.items.length),
  };
  const row = await one(`INSERT INTO resume_reviews (user_id, kind, role, result, score, source_review_id)
    VALUES ($1, 'fix', $2, $3, $4, $5) RETURNING ${REVIEW_COLUMNS}`,
  [req.user.id, role, JSON.stringify(result), result.scoreAfter, roast.id]);
  res.status(201).json({ ...result, ...row });
}));

async function changeFixItem(req, change) {
  const id = intId(req.params.id);
  const itemId = String(req.params.itemId);
  return transaction(async (db) => {
    const row = (await db.query(`SELECT result, role FROM resume_reviews WHERE id = $1 AND user_id = $2 AND kind = 'fix' FOR UPDATE`,
      [id, req.user.id])).rows[0];
    if (!row) throw httpError(404, 'Fix not found');
    const item = row.result.fixes.find((f) => f.id === itemId);
    if (!item) throw httpError(404, 'Fix item not found');
    await change(item, row);
    await db.query('UPDATE resume_reviews SET result = $1 WHERE id = $2', [JSON.stringify(row.result), id]);
    return item;
  });
}

premiumRouter.patch('/fix/:id/items/:itemId', ah(async (req, res) => {
  if (typeof req.body?.accepted !== 'boolean') throw httpError(400, 'Send accepted: true or false');
  res.json(await changeFixItem(req, (item) => { item.accepted = req.body.accepted; }));
}));

premiumRouter.post('/fix/:id/items/:itemId/regenerate', ah(async (req, res) => {
  const resume = await needResume(req.user.id);
  const fix = await loadReview(req, 'fix', req.params.id);
  const item = fix?.fixes?.find((f) => f.id === String(req.params.itemId));
  if (!item) throw httpError(404, 'Fix item not found');
  // AI call happens outside the row lock; the save re-reads the row.
  const out = await runAI(req, 'regen', P.regenPrompt({ text: resume.text, role: fix.role, item }));
  res.json(await changeFixItem(req, (it) => { it.after = out.after; it.why = out.why; it.accepted = false; }));
}));

premiumRouter.get('/fixes', ah(async (req, res) => {
  res.json(await q(`SELECT ${REVIEW_COLUMNS}, (result->>'scoreBefore')::int AS "scoreBefore",
      jsonb_array_length(result->'fixes') AS total,
      (SELECT count(*)::int FROM jsonb_array_elements(result->'fixes') f WHERE (f->>'accepted')::boolean) AS accepted
    FROM resume_reviews WHERE user_id = $1 AND kind = 'fix' ORDER BY id DESC LIMIT 50`, [req.user.id]));
}));
premiumRouter.get('/fixes/:id', ah(async (req, res) => {
  const r = await loadReview(req, 'fix', req.params.id);
  if (!r && req.params.id !== 'latest') throw httpError(404, 'Fix not found');
  res.json(r);
}));
