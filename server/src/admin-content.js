import express from 'express';
import { randomUUID } from 'node:crypto';
import { one, q } from './db.js';
import { ah, httpError } from './routes.js';
import { adminWrite, badField } from './admin-write.js';
import { lessonFields, list, questionFields, sectionFields, slug, trackName, videos } from './content-fields.js';

export const adminContentRouter = express.Router();
const router = adminContentRouter;
const json = JSON.stringify;
const body = (req) => req.body || {};
const find = async (db, sql, params) => (await db.query(sql, params)).rows[0];

function mutation(method, path, change, status = 200) {
  router[method](path, ah(async (req, res) => {
    const result = await adminWrite(req, 'content', (db) => change(db, req));
    res.status(status).json(result);
  }));
}

async function sectionBySlug(db, key) {
  const section = await find(db, 'SELECT * FROM sections WHERE slug = $1', [key]);
  if (!section) throw httpError(404, 'Section not found');
  return section;
}

async function topicBySlug(db, key) {
  const topic = await find(db, 'SELECT * FROM topics WHERE slug = $1', [key]);
  if (!topic) throw httpError(404, 'Lesson not found');
  return topic;
}

async function checkSlug(db, type, key) {
  const sql = type === 'section' ? 'SELECT 1 FROM sections WHERE slug = $1' : 'SELECT 1 FROM topics WHERE slug = $1';
  if (await find(db, sql, [key])) throw badField('slug', 'This slug is already in use.');
}

function checkVersion(row, value) {
  if (value !== undefined && value !== new Date(row.updated_at).toISOString()) {
    throw httpError(409, 'This content changed after you opened it. Reload it before saving.');
  }
}

async function tombstones(db, type, keys) {
  if (!keys.length) return;
  await db.query(`INSERT INTO content_seed_exclusions (item_type, item_key)
    SELECT $1, unnest($2::text[]) ON CONFLICT DO NOTHING`, [type, keys]);
}

async function removeQuestionProgress(db, ids) {
  if (!ids.length) return;
  await tombstones(db, 'question', ids);
  await db.query("DELETE FROM progress WHERE item_type = 'question' AND item_key = ANY($1::text[])", [ids]);
}

async function removeLessonProgress(db, slugs) {
  if (!slugs.length) return;
  const { rows } = await db.query('SELECT id FROM questions WHERE topic_slug = ANY($1::text[])', [slugs]);
  await removeQuestionProgress(db, rows.map(({ id }) => id));
  await tombstones(db, 'topic', slugs);
  await db.query("DELETE FROM progress WHERE item_type = 'topic' AND item_key = ANY($1::text[])", [slugs]);
}

function move(items, item, direction) {
  if (!['up', 'down'].includes(direction)) throw badField('direction', 'Choose up or down.');
  const order = [...items];
  const index = order.indexOf(item);
  if (index === -1) throw httpError(404, 'Item not found');
  const next = index + (direction === 'up' ? -1 : 1);
  if (next < 0 || next >= order.length) throw httpError(400, 'The item is already at the end of the list in that direction.');
  [order[index], order[next]] = [order[next], order[index]];
  return order;
}

const sortUpdates = {
  section: `UPDATE sections t SET sort = x.pos - 1, updated_at = now()
    FROM unnest($1::text[]) WITH ORDINALITY x(key, pos) WHERE t.slug = x.key AND t.sort <> x.pos - 1`,
  topic: `UPDATE topics t SET sort = x.pos - 1, updated_at = now(), updated_by = $2
    FROM unnest($1::text[]) WITH ORDINALITY x(key, pos) WHERE t.slug = x.key AND t.sort <> x.pos - 1`,
  question: `UPDATE questions t SET sort = x.pos - 1
    FROM unnest($1::text[]) WITH ORDINALITY x(key, pos) WHERE t.id = x.key AND t.sort <> x.pos - 1`,
};

// ---------------------------------------------------------------- sections and tracks
router.get('/sections', ah(async (req, res) => {
  res.json(await q(`SELECT s.slug, s.name, s.bg,
    (SELECT count(*)::int FROM topics t WHERE t.section_slug = s.slug) AS "lessonCount",
    (SELECT count(*)::int FROM questions x JOIN topics t ON t.slug = x.topic_slug
      WHERE t.section_slug = s.slug) AS "questionCount"
    FROM sections s ORDER BY s.sort, s.slug`));
}));

router.get('/sections/:section', ah(async (req, res) => {
  const section = await one('SELECT * FROM sections WHERE slug = $1', [req.params.section]);
  if (!section) throw httpError(404, 'Section not found');
  res.json(section);
}));

mutation('post', '/sections', async (db, req) => {
  const s = sectionFields(body(req));
  await checkSlug(db, 'section', s.slug);
  await db.query(`INSERT INTO sections (slug, name, code, bg, fg, sub, description, videos, sort)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, (SELECT COALESCE(max(sort) + 1, 0) FROM sections))`,
  [s.slug, s.name, s.code, s.bg, foreground(s.bg), s.sub, s.description, json(s.videos)]);
  return { action: 'create', type: 'section', id: s.slug, result: { slug: s.slug } };
}, 201);

function foreground(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map((value) => {
    const n = parseInt(value, 16) / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? '#000000' : '#ffffff';
}

mutation('put', '/sections/:section', async (db, req) => {
  const original = await sectionBySlug(db, req.params.section);
  checkVersion(original, body(req).updatedAt);
  const s = sectionFields(body(req));
  if (s.slug !== original.slug) {
    await checkSlug(db, 'section', s.slug);
    await tombstones(db, 'section', [original.slug]);
  }
  await db.query(`UPDATE sections SET slug = $2, name = $3, code = $4, bg = $5, fg = $6, sub = $7,
    description = $8, videos = $9, updated_at = now() WHERE slug = $1`,
  [original.slug, s.slug, s.name, s.code, s.bg, s.bg === original.bg ? original.fg : foreground(s.bg),
    s.sub, s.description, json(s.videos)]);
  return { action: 'update', type: 'section', id: s.slug, details: { previousSlug: original.slug }, result: { slug: s.slug } };
});

mutation('delete', '/sections/:section', async (db, req) => {
  const s = await sectionBySlug(db, req.params.section);
  const { rows } = await db.query('SELECT slug FROM topics WHERE section_slug = $1', [s.slug]);
  if (body(req).confirmSlug !== s.slug) throw badField('confirmSlug', 'Type the section slug to confirm deletion.');
  await removeLessonProgress(db, rows.map((t) => t.slug));
  await tombstones(db, 'section', [s.slug]);
  await db.query('DELETE FROM sections WHERE slug = $1', [s.slug]);
  return { action: 'delete', type: 'section', id: s.slug, details: { lessonsDeleted: rows.length } };
});

mutation('post', '/sections/:section/reorder', async (db, req) => {
  const { rows } = await db.query('SELECT slug FROM sections ORDER BY sort, slug');
  const id = req.params.section;
  const direction = body(req).direction;
  await db.query(sortUpdates.section, [move(rows.map((r) => r.slug), id, direction)]);
  return { action: 'reorder', type: 'section', id, details: { direction } };
});

function trackMutation(method, suffix, action, change) {
  mutation(method, '/sections/:section/tracks' + suffix, async (db, req) => {
    const s = await sectionBySlug(db, req.params.section);
    const tracks = s.tracks || [];
    const track = req.params.track;
    if (track !== undefined && !tracks.includes(track)) throw httpError(404, 'Track not found');
    const result = await change({ db, body: body(req), s, tracks, track, actor: req.user.id });
    await db.query(`UPDATE sections SET tracks = $2, track_videos = $3, updated_at = now() WHERE slug = $1`,
      [s.slug, result.tracks.length ? json(result.tracks) : null, json(result.videos ?? s.track_videos)]);
    return { action, type: 'track', id: s.slug + '/' + (result.name ?? track), details: result.details };
  }, method === 'post' && !suffix ? 201 : 200);
}

trackMutation('post', '', 'create', ({ body, tracks }) => {
  if (tracks.length >= 80) throw badField('name', 'A section can have up to 80 tracks.');
  const name = trackName(body.name);
  if (tracks.some((t) => t.toLowerCase() === name.toLowerCase())) throw badField('name', 'This track already exists.');
  return { tracks: [...tracks, name], name };
});

trackMutation('put', '/:track', 'rename', async ({ db, body, s, tracks, track, actor }) => {
  const name = trackName(body.name);
  if (tracks.some((t) => t !== track && t.toLowerCase() === name.toLowerCase())) throw badField('name', 'This track already exists.');
  const trackVideos = Object.fromEntries(Object.entries(s.track_videos).map(([key, value]) => [key === track ? name : key, value]));
  await db.query(`UPDATE topics SET track = $3, updated_at = now(), updated_by = $4 WHERE section_slug = $1 AND track = $2`,
    [s.slug, track, name, actor]);
  return { tracks: tracks.map((t) => t === track ? name : t), videos: trackVideos, name, details: { previousName: track } };
});

trackMutation('post', '/:track/reorder', 'reorder', ({ body, tracks, track }) => {
  return { tracks: move(tracks, track, body.direction), details: { direction: body.direction } };
});

trackMutation('put', '/:track/videos', 'update-videos', ({ body, s, tracks, track }) => {
  return { tracks, videos: { ...s.track_videos, [track]: videos(body.videos) } };
});

trackMutation('delete', '/:track', 'delete', async ({ db, body, s, tracks, track, actor }) => {
  const remaining = tracks.filter((t) => t !== track);
  const destination = body.moveTo ?? null;
  if (destination !== null && !remaining.includes(destination)) throw badField('moveTo', 'Choose a remaining track.');
  const { rowCount } = await db.query(`UPDATE topics SET track = $3, updated_at = now(), updated_by = $4
    WHERE section_slug = $1 AND track = $2`, [s.slug, track, destination, actor]);
  const trackVideos = { ...s.track_videos };
  delete trackVideos[track];
  return { tracks: remaining, videos: trackVideos, details: { moveTo: destination, lessonsMoved: rowCount } };
});

// ---------------------------------------------------------------- lessons and interview questions
router.get('/sections/:section/topics', ah(async (req, res) => {
  const key = req.params.section;
  if (!(await one('SELECT 1 FROM sections WHERE slug = $1', [key]))) throw httpError(404, 'Section not found');
  res.json(await q(`SELECT slug, title, track, level, status, sort FROM topics WHERE section_slug = $1 ORDER BY sort, slug`, [key]));
}));

router.get('/topics/:topic', ah(async (req, res) => {
  const topic = await one('SELECT * FROM topics WHERE slug = $1', [req.params.topic]);
  if (!topic) throw httpError(404, 'Lesson not found');
  res.json({ ...topic, questions: await readQuestions(topic.slug) });
}));

router.post('/preview-videos', ah(async (req, res) => res.json(videos(body(req).videos))));

const questionId = (topic) => `${topic}-q${randomUUID()}`;
const readQuestions = (topic) => q('SELECT id, question, answer, sort FROM questions WHERE topic_slug = $1 ORDER BY sort, id', [topic]);

async function writeQuestions(db, topic, items) {
  const { rows } = await db.query('SELECT id, question, answer, sort FROM questions WHERE topic_slug = $1', [topic]);
  const before = new Map(rows.map((r) => [r.id, r]));
  const kept = new Set();
  for (const [sort, item] of items.entries()) {
    if (item.id && (!before.has(item.id) || kept.has(item.id))) {
      throw badField(`questions.${sort}.id`, 'Question does not belong to this lesson or appears twice.');
    }
    if (item.id) kept.add(item.id);
  }
  const removed = [...before.keys()].filter((id) => !kept.has(id));
  await removeQuestionProgress(db, removed);
  if (removed.length) await db.query('DELETE FROM questions WHERE id = ANY($1::text[])', [removed]);
  const changes = { added: [], edited: [], reordered: [], removed };
  for (const [sort, { id, question, answer }] of items.entries()) {
    if (id) {
      const previous = before.get(id);
      if (previous.question !== question || previous.answer !== answer) changes.edited.push(id);
      if (previous.sort !== sort) changes.reordered.push(id);
      await db.query(`UPDATE questions SET question = $2, answer = $3, sort = $4 WHERE id = $1
        AND (question, answer, sort) IS DISTINCT FROM ($2::text, $3::text, $4::int)`, [id, question, answer, sort]);
    } else {
      const key = questionId(topic);
      await db.query('INSERT INTO questions (id, topic_slug, question, answer, sort) VALUES ($1, $2, $3, $4, $5)',
        [key, topic, question, answer, sort]);
      changes.added.push(key);
    }
  }
  return changes;
}

function requireQuestions(status, count) {
  if (status === 'published' && !count) throw badField('questions', 'Published lessons need at least one interview question.');
}

async function saveLesson(db, req, original) {
  const input = body(req);
  const s = await sectionBySlug(db, original?.section_slug ?? req.params.section);
  const t = lessonFields(input, s.tracks || []);
  const items = input.questions === undefined ? null : list(input.questions, 'questions', 100, questionFields);
  if (original) checkVersion(original, input.updatedAt);
  const count = items?.length ?? (original
    ? (await find(db, 'SELECT count(*)::int AS count FROM questions WHERE topic_slug = $1', [original.slug])).count : 0);
  requireQuestions(t.status, count);
  const actor = req.user.id;
  const changedSlug = original && original.slug !== t.slug;
  if (!original || changedSlug) {
    await checkSlug(db, 'topic', t.slug);
    if (await find(db, "SELECT 1 FROM progress WHERE item_type = 'topic' AND item_key = $1 LIMIT 1", [t.slug])) {
      throw badField('slug', 'This slug belongs to saved progress. Choose another slug.');
    }
  }

  const values = [t.slug, t.track, t.level, t.title, t.summary, t.mins, json(t.content), t.status, actor];
  if (!original) {
    await db.query(`INSERT INTO topics (slug, track, level, title, summary, mins, content, status, updated_by, section_slug, sort)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10,
      (SELECT COALESCE(max(sort) + 1, 0) FROM topics WHERE section_slug = $10))`, [...values, s.slug]);
  } else {
    await db.query(`UPDATE topics SET slug = $1, track = $2, level = $3, title = $4, summary = $5, mins = $6,
      content = content || $7::jsonb, status = $8, updated_by = $9, updated_at = now() WHERE slug = $10`, [...values, original.slug]);
    if (changedSlug) {
      await db.query("UPDATE progress SET item_key = $2 WHERE item_type = 'topic' AND item_key = $1", [original.slug, t.slug]);
      await tombstones(db, 'topic', [original.slug]);
    }
  }
  const questions = items ? await writeQuestions(db, t.slug, items) : undefined;
  return { action: original ? 'update' : 'create', type: 'topic', id: t.slug,
    details: { status: t.status, previousSlug: original?.slug, questions }, result: { slug: t.slug } };
}

mutation('post', '/sections/:section/topics', (db, req) => saveLesson(db, req), 201);
mutation('put', '/topics/:topic', async (db, req) => saveLesson(db, req, await topicBySlug(db, req.params.topic)));

mutation('delete', '/topics/:topic', async (db, req) => {
  const t = await topicBySlug(db, req.params.topic);
  if (body(req).confirmSlug !== t.slug) throw badField('confirmSlug', 'Type the lesson slug to confirm deletion.');
  await removeLessonProgress(db, [t.slug]);
  await db.query('DELETE FROM topics WHERE slug = $1', [t.slug]);
  return { action: 'delete', type: 'topic', id: t.slug };
});

mutation('post', '/topics/:topic/duplicate', async (db, req) => {
  const t = await topicBySlug(db, req.params.topic);
  const key = slug(body(req).slug);
  await checkSlug(db, 'topic', key);
  if (await find(db, "SELECT 1 FROM progress WHERE item_type = 'topic' AND item_key = $1 LIMIT 1", [key])) {
    throw badField('slug', 'This slug belongs to saved progress. Choose another slug.');
  }
  await db.query(`INSERT INTO topics (slug, section_slug, track, level, title, summary, mins, sort, content, status, updated_by)
    SELECT $2, section_slug, track, level, left(title, 153) || ' (copy)', summary, mins,
      (SELECT COALESCE(max(sort) + 1, 0) FROM topics WHERE section_slug = t.section_slug),
      content, 'draft', $3 FROM topics t WHERE slug = $1`, [t.slug, key, req.user.id]);
  const { rows } = await db.query('SELECT question, answer FROM questions WHERE topic_slug = $1 ORDER BY sort, id', [t.slug]);
  await writeQuestions(db, key, rows);
  return { action: 'duplicate', type: 'topic', id: key, details: { sourceSlug: t.slug }, result: { slug: key } };
}, 201);

mutation('post', '/topics/:topic/reorder', async (db, req) => {
  const t = await topicBySlug(db, req.params.topic);
  const { rows } = await db.query(`SELECT slug FROM topics WHERE section_slug = $1 AND level = $2
    AND track IS NOT DISTINCT FROM $3 ORDER BY sort, slug`, [t.section_slug, t.level, t.track]);
  const direction = body(req).direction;
  await db.query(sortUpdates.topic, [move(rows.map((r) => r.slug), t.slug, direction), req.user.id]);
  return { action: 'reorder', type: 'topic', id: t.slug, details: { direction } };
});

router.get('/topics/:topic/questions', ah(async (req, res) => {
  const key = req.params.topic;
  if (!(await one('SELECT 1 FROM topics WHERE slug = $1', [key]))) throw httpError(404, 'Lesson not found');
  res.json(await readQuestions(key));
}));

function questionMutation(method, suffix, action, change) {
  mutation(method, '/topics/:topic/questions' + suffix, async (db, req) => {
    const t = await topicBySlug(db, req.params.topic);
    const { rows } = await db.query('SELECT id, sort FROM questions WHERE topic_slug = $1 ORDER BY sort, id', [t.slug]);
    const id = req.params.id;
    if (id && !rows.some((r) => r.id === id)) throw httpError(404, 'Question not found');
    const result = await change(db, t, rows, id, body(req));
    await db.query('UPDATE topics SET updated_at = now(), updated_by = $2 WHERE slug = $1', [t.slug, req.user.id]);
    return { action, type: 'question', id: result?.id ?? id, details: { topic: t.slug }, result };
  }, method === 'post' && !suffix ? 201 : 200);
}

questionMutation('post', '', 'create', async (db, t, rows, _, input) => {
  if (rows.length >= 100) throw badField('questions', 'A lesson can have up to 100 questions.');
  const { question, answer } = questionFields(input);
  const id = questionId(t.slug);
  await db.query('INSERT INTO questions (id, topic_slug, question, answer, sort) VALUES ($1, $2, $3, $4, $5)',
    [id, t.slug, question, answer, (rows.at(-1)?.sort ?? -1) + 1]);
  return { id };
});
questionMutation('put', '/:id', 'update', async (db, t, rows, id, input) => {
  const { question, answer } = questionFields(input);
  await db.query('UPDATE questions SET question = $2, answer = $3 WHERE id = $1', [id, question, answer]);
});
questionMutation('delete', '/:id', 'delete', async (db, t, rows, id) => {
  requireQuestions(t.status, rows.length - 1);
  await removeQuestionProgress(db, [id]);
  await db.query('DELETE FROM questions WHERE id = $1', [id]);
});
questionMutation('post', '/:id/reorder', 'reorder', async (db, t, rows, id, input) => {
  await db.query(sortUpdates.question, [move(rows.map((r) => r.id), id, input.direction)]);
});
