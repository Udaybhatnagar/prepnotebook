// Checks the OA question bank in server/data/oa. Run: npm run oa:validate (also run by db:setup).
// Exits with code 1 and a list of problems when anything is wrong.
import { pathToFileURL } from 'node:url';
import { sections } from '../data/sections/index.js';
import { subjects, TEST_PLAN, PASS_PERCENT } from '../data/oa/subjects.js';
import { loadOA } from '../data/oa/index.js';

const TYPES = ['single', 'multi', 'output'];
const DIFFICULTIES = ['easy', 'medium', 'hard'];
const LANGS = ['javascript', 'java', 'sql', 'python', 'text'];
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
const nonEmpty = (s) => typeof s === 'string' && s.trim().length > 0;

/**
 * @param {{ partial?: boolean }} opts partial: skip subjects whose data file does not exist yet (development only).
 * @returns {Promise<{ problems: string[], warnings: string[], bank: Array<{subject, tests}> }>}
 */
export async function validateOA({ partial = false } = {}) {
  const problems = [];
  const warnings = [];
  const lessonSection = new Map(sections.flatMap((s) => s.topics.map((t) => [t.slug, s.slug])));
  const sectionSlugs = new Set(sections.map((s) => s.slug));
  const ids = new Set();
  const subjectSlugs = new Set();
  const bank = [];

  if (subjects.length !== 6) problems.push(`subjects.js: expected 6 subjects, found ${subjects.length}`);
  for (const s of subjects) {
    if (subjectSlugs.has(s.slug)) problems.push(`subjects.js: duplicate subject ${s.slug}`);
    subjectSlugs.add(s.slug);
    for (const k of ['slug', 'name', 'code', 'bg', 'fg']) if (!nonEmpty(s[k])) problems.push(`subjects.js/${s.slug}: missing ${k}`);
    if (s.sectionSlug !== null && !sectionSlugs.has(s.sectionSlug)) problems.push(`subjects.js/${s.slug}: unknown sectionSlug ${s.sectionSlug}`);
    for (const x of s.linkSections || []) if (!sectionSlugs.has(x)) problems.push(`subjects.js/${s.slug}: unknown linkSection ${x}`);
  }

  for (const { subject, tests, missing } of await loadOA()) {
    const at = `oa/${subject.slug}.js`;
    if (missing) {
      (partial ? warnings : problems).push(`${at}: data file is missing`);
      continue;
    }
    bank.push({ subject, tests });
    if (!Array.isArray(tests)) { problems.push(`${at}: must export default an array of 5 tests`); continue; }
    if (tests.length !== TEST_PLAN.length) problems.push(`${at}: expected ${TEST_PLAN.length} tests, found ${tests.length}`);
    const allowedSections = new Set([subject.sectionSlug, ...(subject.linkSections || [])].filter(Boolean));
    const seenPrompts = new Map();
    const tagCounts = new Map();

    tests.forEach((t, ti) => {
      const plan = TEST_PLAN[ti];
      const tw = `${at} test ${t?.number ?? ti + 1}`;
      if (!plan) return;
      if (t.number !== plan.number) problems.push(`${tw}: number should be ${plan.number}`);
      if (!nonEmpty(t.title)) problems.push(`${tw}: missing title`);
      if (t.level !== plan.level) problems.push(`${tw}: level should be "${plan.level}"`);
      if (t.durationMin !== plan.durationMin) problems.push(`${tw}: durationMin should be ${plan.durationMin}`);
      if (t.passPercent !== PASS_PERCENT) problems.push(`${tw}: passPercent should be ${PASS_PERCENT}`);
      if (!Array.isArray(t.questions)) { problems.push(`${tw}: questions must be an array`); return; }
      if (t.questions.length !== plan.questions) problems.push(`${tw}: expected ${plan.questions} questions, found ${t.questions.length}`);

      t.questions.forEach((q, qi) => {
        const qw = `${tw} q${qi + 1} (${q?.id || 'no id'})`;
        if (!q || typeof q !== 'object') { problems.push(`${qw}: not an object`); return; }
        if (!nonEmpty(q.id) || !ID.test(q.id)) problems.push(`${qw}: id must be lowercase-with-dashes`);
        else if (ids.has(q.id)) problems.push(`${qw}: duplicate id`);
        else ids.add(q.id);
        if (!TYPES.includes(q.type)) problems.push(`${qw}: type must be one of ${TYPES.join(', ')}`);
        if (!nonEmpty(q.prompt)) problems.push(`${qw}: missing prompt`);
        if (!Array.isArray(q.options) || q.options.length !== 4) problems.push(`${qw}: needs exactly 4 options`);
        else {
          if (!q.options.every(nonEmpty)) problems.push(`${qw}: every option must be non-empty text`);
          if (new Set(q.options.map(norm)).size !== 4) problems.push(`${qw}: options must be different`);
          if (q.type !== 'multi' && q.options.some((o) => /\b(all|none) of the above\b/i.test(o))) {
            problems.push(`${qw}: "all/none of the above" is only allowed in multi questions`);
          }
        }
        const correct = q.correct;
        if (!Array.isArray(correct) || !correct.length) problems.push(`${qw}: correct must be a non-empty array of indexes`);
        else {
          if (!correct.every((i) => Number.isInteger(i) && i >= 0 && i <= 3)) problems.push(`${qw}: correct indexes must be 0–3`);
          if (new Set(correct).size !== correct.length) problems.push(`${qw}: correct has repeated indexes`);
          if (q.type === 'multi' && correct.length < 2) problems.push(`${qw}: multi needs at least 2 correct options`);
          if (q.type !== 'multi' && correct.length !== 1) problems.push(`${qw}: ${q.type} needs exactly 1 correct option`);
        }
        if (q.type === 'output') {
          if (!nonEmpty(q.code)) problems.push(`${qw}: output questions need a code snippet`);
        }
        if (q.code !== undefined && q.code !== null) {
          if (!nonEmpty(q.code)) problems.push(`${qw}: code must be non-empty text when present`);
          if (!LANGS.includes(q.lang)) problems.push(`${qw}: lang must be one of ${LANGS.join(', ')} when code is present`);
        }
        if (q.table !== undefined && q.table !== null) {
          const tb = q.table;
          const okCols = Array.isArray(tb.columns) && tb.columns.length > 0 && tb.columns.every(nonEmpty);
          const okRows = Array.isArray(tb.rows) && tb.rows.every((r) => Array.isArray(r) && r.length === tb.columns?.length);
          if (!okCols || !okRows) problems.push(`${qw}: table must be { columns: [..], rows: [[..]] } with matching widths`);
        }
        if (!nonEmpty(q.explanation)) problems.push(`${qw}: missing explanation`);
        if (!nonEmpty(q.topicTag)) problems.push(`${qw}: missing topicTag`);
        else tagCounts.set(q.topicTag, (tagCounts.get(q.topicTag) || 0) + 1);
        if (q.topicSlug !== null) {
          if (!nonEmpty(q.topicSlug)) problems.push(`${qw}: topicSlug must be a lesson slug or null`);
          else if (!lessonSection.has(q.topicSlug)) problems.push(`${qw}: topicSlug "${q.topicSlug}" is not an existing lesson`);
          else if (!allowedSections.has(lessonSection.get(q.topicSlug))) {
            problems.push(`${qw}: topicSlug "${q.topicSlug}" is in section ${lessonSection.get(q.topicSlug)}, expected ${[...allowedSections].join(' or ') || 'null'}`);
          }
        }
        if (!DIFFICULTIES.includes(q.difficulty)) problems.push(`${qw}: difficulty must be easy, medium or hard`);
        const key = norm(q.prompt) + '|' + norm(q.code);
        if (seenPrompts.has(key)) problems.push(`${qw}: duplicate of ${seenPrompts.get(key)} in this subject`);
        else seenPrompts.set(key, q.id);
      });
    });
    const singles = [...tagCounts].filter(([, n]) => n === 1).length;
    if (tagCounts.size && singles > tagCounts.size / 2) warnings.push(`${at}: many topicTags are used only once — reuse short tags so the results breakdown groups well`);
  }
  return { problems, warnings, bank };
}

// CLI
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const partial = process.argv.includes('--partial');
  const { problems, warnings, bank } = await validateOA({ partial });
  for (const w of warnings) console.warn('warning:', w);
  if (problems.length) {
    console.error(`OA validation failed with ${problems.length} problem(s):`);
    for (const p of problems) console.error('  -', p);
    process.exit(1);
  }
  const tests = bank.reduce((n, b) => n + b.tests.length, 0);
  const questions = bank.reduce((n, b) => n + b.tests.reduce((m, t) => m + t.questions.length, 0), 0);
  console.log(`OA bank OK: ${bank.length} subject(s), ${tests} tests, ${questions} questions.`);
  for (const b of bank) {
    const qs = b.tests.flatMap((t) => t.questions);
    const by = (k) => Object.entries(qs.reduce((m, q) => ({ ...m, [q[k]]: (m[q[k]] || 0) + 1 }), {})).map(([a, n]) => `${a} ${n}`).join(', ');
    console.log(`  ${b.subject.slug.padEnd(5)} ${qs.length} questions · ${by('type')} · ${by('difficulty')} · ${new Set(qs.map((q) => q.topicTag)).size} topic tags`);
  }
}
