// OA (Online Assessment) subjects. To add a subject later: add a row here and a data file
// server/data/oa/<slug>.js exporting 5 tests (see mern.js), then run `npm run oa:validate`.
//
// sectionSlug: the lesson section the questions link to (null when there are no lessons yet).
// linkSections: other sections whose lesson slugs may be used as topicSlug (Java links to OOPs lessons).
// Colours match the lesson sections (bg = pastel, fg = dark ink).
export const subjects = [
  { slug: 'mern', name: 'MERN Stack', code: 'ME', bg: '#CFFAFE', fg: '#155E75', sectionSlug: 'mern', sort: 0 },
  { slug: 'oops', name: 'OOPs', code: 'OO', bg: '#FCE7F3', fg: '#9D174D', sectionSlug: 'oops', sort: 1 },
  { slug: 'java', name: 'Java', code: 'JV', bg: '#FFEDD5', fg: '#9A3412', sectionSlug: null, linkSections: ['oops'], sort: 2 },
  { slug: 'sql', name: 'SQL & PostgreSQL', code: 'SQ', bg: '#FFE4E6', fg: '#9F1239', sectionSlug: 'sql', sort: 3 },
  { slug: 'ml', name: 'Machine Learning', code: 'ML', bg: '#DCFCE7', fg: '#166534', sectionSlug: 'ml', sort: 4 },
  { slug: 'ai', name: 'AI & GenAI', code: 'AI', bg: '#EDE9FE', fg: '#5B21B6', sectionSlug: 'ai', sort: 5 },
];

// Every subject has these 5 tests. Duration, question count and pass mark are copied into the DB per test.
export const TEST_PLAN = [
  { number: 1, level: 'Beginner', questions: 15, durationMin: 20 },
  { number: 2, level: 'Beginner–Intermediate', questions: 15, durationMin: 20 },
  { number: 3, level: 'Intermediate', questions: 20, durationMin: 30 },
  { number: 4, level: 'Advanced', questions: 20, durationMin: 30 },
  { number: 5, level: 'Full mock OA', questions: 25, durationMin: 40 },
];
export const PASS_PERCENT = 60;
