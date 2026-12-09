// Inserts or updates the OA bank by id. Never deletes attempts; questions removed from the files are only retired.
import { TEST_PLAN } from '../data/oa/subjects.js';

const recordset = (defs) => `jsonb_to_recordset($1::jsonb) AS t(${defs})`;

export async function seedOA(db, bank) {
  const subjectRows = bank.map(({ subject: s }) => ({
    slug: s.slug, name: s.name, code: s.code, bg: s.bg, fg: s.fg, section_slug: s.sectionSlug ?? null, sort: s.sort,
  }));
  const testRows = bank.flatMap(({ subject, tests }) => tests.map((t) => ({
    id: `${subject.slug}-${t.number}`, subject_slug: subject.slug, number: t.number, title: t.title, level: t.level,
    duration_min: t.durationMin, pass_percent: t.passPercent, question_count: t.questions.length,
    sort: subject.sort * TEST_PLAN.length + t.number,
  })));
  const questionRows = bank.flatMap(({ subject, tests }) => tests.flatMap((t) => t.questions.map((q, i) => ({
    id: q.id, test_id: `${subject.slug}-${t.number}`, type: q.type, prompt: q.prompt, code: q.code ?? null, lang: q.lang ?? null,
    data_table: q.table ?? null, options: q.options, correct: q.correct, explanation: q.explanation,
    topic_tag: q.topicTag, topic_slug: q.topicSlug ?? null, difficulty: q.difficulty, sort: i,
  }))));

  const subjects = await db.query(`
    INSERT INTO oa_subjects (slug, name, code, bg, fg, section_slug, sort)
    SELECT slug, name, code, bg, fg, section_slug, sort FROM ${recordset('slug text, name text, code text, bg text, fg text, section_slug text, sort int')}
    ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, code = EXCLUDED.code, bg = EXCLUDED.bg, fg = EXCLUDED.fg,
      section_slug = EXCLUDED.section_slug, sort = EXCLUDED.sort`, [JSON.stringify(subjectRows)]);
  const tests = await db.query(`
    INSERT INTO oa_tests (id, subject_slug, number, title, level, duration_min, pass_percent, question_count, sort)
    SELECT id, subject_slug, number, title, level, duration_min, pass_percent, question_count, sort
    FROM ${recordset('id text, subject_slug text, number int, title text, level text, duration_min int, pass_percent int, question_count int, sort int')}
    ON CONFLICT (id) DO UPDATE SET subject_slug = EXCLUDED.subject_slug, number = EXCLUDED.number, title = EXCLUDED.title,
      level = EXCLUDED.level, duration_min = EXCLUDED.duration_min, pass_percent = EXCLUDED.pass_percent,
      question_count = EXCLUDED.question_count, sort = EXCLUDED.sort`, [JSON.stringify(testRows)]);
  const questions = await db.query(`
    INSERT INTO oa_questions (id, test_id, type, prompt, code, lang, data_table, options, correct, explanation, topic_tag, topic_slug, difficulty, sort, retired)
    SELECT id, test_id, type, prompt, code, lang, data_table, options, correct, explanation, topic_tag, topic_slug, difficulty, sort, false
    FROM ${recordset('id text, test_id text, type text, prompt text, code text, lang text, data_table jsonb, options jsonb, correct jsonb, explanation text, topic_tag text, topic_slug text, difficulty text, sort int')}
    ON CONFLICT (id) DO UPDATE SET test_id = EXCLUDED.test_id, type = EXCLUDED.type, prompt = EXCLUDED.prompt, code = EXCLUDED.code,
      lang = EXCLUDED.lang, data_table = EXCLUDED.data_table, options = EXCLUDED.options, correct = EXCLUDED.correct,
      explanation = EXCLUDED.explanation, topic_tag = EXCLUDED.topic_tag, topic_slug = EXCLUDED.topic_slug,
      difficulty = EXCLUDED.difficulty, sort = EXCLUDED.sort, retired = false`, [JSON.stringify(questionRows)]);
  const retired = await db.query(`UPDATE oa_questions SET retired = true
    WHERE NOT retired AND test_id = ANY($1::text[]) AND id <> ALL($2::text[])`,
  [testRows.map((t) => t.id), questionRows.map((q) => q.id)]);
  return { subjects: subjects.rowCount, tests: tests.rowCount, questions: questions.rowCount, retired: retired.rowCount };
}
