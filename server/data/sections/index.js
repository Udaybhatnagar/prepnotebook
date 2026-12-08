import mern from './mern.js';
import javascript from './javascript.js';
import oops from './oops.js';
import systemDesign from './system-design.js';
import python from './python.js';
import sql from './sql.js';
import ml from './ml.js';
import ai from './ai.js';
import devops from './devops.js';
import cs from './cs-fundamentals.js';
import git from './git.js';
import sMern from './simple/mern.js';
import sJs from './simple/javascript.js';
import sOops from './simple/oops.js';
import sSd from './simple/system-design.js';
import sPy from './simple/python.js';
import sSql from './simple/sql.js';
import sDevops from './simple/devops.js';
import sCs from './simple/cs-fundamentals.js';
import sGit from './simple/git.js';

// Simple-format additions (why / steps / Hinglish / interview answer) kept in
// their own files so the original lesson text stays easy to edit.
const SIMPLE = { mern: sMern, javascript: sJs, oops: sOops, 'system-design': sSd, python: sPy, sql: sSql, devops: sDevops, 'cs-fundamentals': sCs, git: sGit };
for (const s of [mern, javascript, oops, systemDesign, python, sql, devops, cs, git]) {
  const extra = SIMPLE[s.slug] || {};
  for (const t of s.topics) if (extra[t.slug]) Object.assign(t, extra[t.slug]);
}

// Display order on the site. DSA lives in data/dsa.json.
export const sections = [mern, javascript, oops, systemDesign, python, sql, ml, ai, devops, cs, git];

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export function validateSections() {
  const slugs = new Set();
  const problems = [];
  for (const s of sections) {
    if (!s.slug || !s.name || !Array.isArray(s.topics)) problems.push(`section ${s.slug}: missing fields`);
    for (const t of s.topics) {
      const where = `${s.slug}/${t.slug}`;
      if (slugs.has(t.slug)) problems.push(`duplicate topic slug ${t.slug}`);
      slugs.add(t.slug);
      if (!LEVELS.includes(t.level)) problems.push(`${where}: bad level ${t.level}`);
      if (s.tracks && !s.tracks.includes(t.track)) problems.push(`${where}: track ${t.track} not in ${s.tracks}`);
      for (const k of ['title', 'summary', 'oneLine', 'analogy']) if (!t[k]) problems.push(`${where}: missing ${k}`);
      const hasSteps = Array.isArray(t.steps) && t.steps.length && t.steps.every((x) => Array.isArray(x) && x.length === 2 && x[0] && x[1]);
      const hasExplain = Array.isArray(t.explain) && t.explain.length;
      if (!hasSteps && !hasExplain) problems.push(`${where}: needs steps (or explain)`);
      for (const v of t.videos || []) if (!v || !v.url || !v.type) problems.push(`${where}: bad video entry`);
      for (const k of ['why', 'hinglish', 'say']) if (!t[k]) problems.push(`${where}: missing ${k}`);
      if (!Array.isArray(t.qa) || !t.qa.length) problems.push(`${where}: missing qa`);
      for (const qa of t.qa || []) if (!Array.isArray(qa) || qa.length !== 2 || !qa[0] || !qa[1]) problems.push(`${where}: bad qa entry`);
    }
  }
  return problems;
}
