// Turns the content files into plain rows for each table.
import { readFileSync } from 'node:fs';
import { sections, validateSections } from '../data/sections/index.js';

const readJson = (name) => JSON.parse(readFileSync(new URL(`../data/${name}`, import.meta.url), 'utf8'));

export function buildRows() {
  const problems = validateSections();
  if (problems.length) throw new Error('Content errors:\n' + problems.join('\n'));

  const sectionRows = [];
  const topicRows = [];
  const questionRows = [];
  sections.forEach((s, si) => {
    sectionRows.push({
      slug: s.slug, name: s.name, code: s.code, bg: s.bg, fg: s.fg, sub: s.sub || '',
      description: s.description || '', tracks: s.tracks || null, videos: s.videos || [],
      track_videos: s.trackVideos || {}, sort: si,
    });
    s.topics.forEach((t, ti) => {
      topicRows.push({
        slug: t.slug, section_slug: s.slug, track: t.track || null, level: t.level, title: t.title,
        summary: t.summary || '', mins: t.mins || 5, sort: ti,
        content: {
          oneLine: t.oneLine, why: t.why || null, steps: t.steps || null, explain: t.explain || null,
          analogy: t.analogy || null, picture: t.picture || null, hinglish: t.hinglish || null,
          code: t.code || null, lang: t.lang || null, codeNote: t.codeNote || null,
          points: t.points || [], mistakes: t.mistakes || [], say: t.say || null, videos: t.videos || [],
        },
      });
      t.qa.forEach(([question, answer], qi) => {
        questionRows.push({ id: `${t.slug}-q${qi + 1}`, topic_slug: t.slug, question, answer, sort: qi });
      });
    });
  });

  const dsa = readJson('dsa.json');
  const dsaTopicRows = dsa.map((t) => ({
    slug: t.slug, name: t.name, sort: t.sort, intro: t.intro, analogy: t.analogy,
    points: t.points || [], tips: t.tips || [], videos: t.videos || [],
  }));
  const dsaProblemRows = dsa.flatMap((t) => t.problems.map((p) => ({
    slug: p.slug, topic_slug: t.slug, title: p.title, difficulty: p.difficulty, pattern: p.pattern || '', sort: p.sort,
  })));

  const companies = readJson('companies.json');
  const companyRows = companies.map((c) => ({
    slug: c.slug, name: c.name, sort: c.sort, rounds: c.rounds, also: c.also, total_tagged: c.totalTagged,
  }));
  const companyProblemRows = companies.flatMap((c) => c.problems.map((p) => ({
    company_slug: c.slug, slug: p.slug, title: p.title, difficulty: p.difficulty, frequency: p.frequency,
    topics: p.topics || '', recent: !!p.recent, sort: p.sort,
  })));

  return { sectionRows, topicRows, questionRows, dsaTopicRows, dsaProblemRows, companyRows, companyProblemRows };
}

// Column definitions for jsonb_to_recordset bulk inserts (one query per table).
export const TABLES = [
  ['sections', 'sectionRows', 'slug text, name text, code text, bg text, fg text, sub text, description text, tracks jsonb, videos jsonb, track_videos jsonb, sort int'],
  ['topics', 'topicRows', 'slug text, section_slug text, track text, level text, title text, summary text, mins int, sort int, content jsonb'],
  ['questions', 'questionRows', 'id text, topic_slug text, question text, answer text, sort int'],
  ['dsa_topics', 'dsaTopicRows', 'slug text, name text, sort int, intro text, analogy text, points jsonb, tips jsonb, videos jsonb'],
  ['dsa_problems', 'dsaProblemRows', 'slug text, topic_slug text, title text, difficulty text, pattern text, sort int'],
  ['companies', 'companyRows', 'slug text, name text, sort int, rounds jsonb, also jsonb, total_tagged int'],
  ['company_problems', 'companyProblemRows', 'company_slug text, slug text, title text, difficulty text, frequency numeric, topics text, recent boolean, sort int'],
];

// Existing rows take precedence, including CMS edits and explicit deletions.
const seedFilters = {
  sections: `NOT EXISTS (SELECT 1 FROM content_seed_exclusions e WHERE e.item_type = 'section' AND e.item_key = t.slug)`,
  topics: `EXISTS (SELECT 1 FROM sections s WHERE s.slug = t.section_slug)
    AND NOT EXISTS (SELECT 1 FROM content_seed_exclusions e
      WHERE (e.item_type = 'section' AND e.item_key = t.section_slug) OR (e.item_type = 'topic' AND e.item_key = t.slug))`,
  questions: `EXISTS (SELECT 1 FROM topics lesson JOIN sections s ON s.slug = lesson.section_slug
      WHERE lesson.slug = t.topic_slug AND NOT EXISTS (SELECT 1 FROM content_seed_exclusions e
        WHERE (e.item_type = 'topic' AND e.item_key = lesson.slug) OR (e.item_type = 'section' AND e.item_key = s.slug)))
    AND NOT EXISTS (SELECT 1 FROM content_seed_exclusions e WHERE e.item_type = 'question' AND e.item_key = t.id)`,
};

export function insertSql(table, columnDefs) {
  const cols = columnDefs.split(',').map((c) => c.trim().split(' ')[0]);
  const values = cols.map((column) => {
    if (table === 'topics' && column === 'track') {
      return `CASE WHEN EXISTS (SELECT 1 FROM sections s WHERE s.slug = t.section_slug AND s.tracks ? t.track)
        THEN t.track END`;
    }
    return `t.${column}`;
  });
  return `INSERT INTO ${table} (${cols.join(', ')}) SELECT ${values.join(', ')}
    FROM jsonb_to_recordset($1::jsonb) AS t(${columnDefs})
    ${seedFilters[table] ? 'WHERE ' + seedFilters[table] : ''}
    ON CONFLICT DO NOTHING`;
}
