// Loads every OA subject file listed in subjects.js.
import { existsSync } from 'node:fs';
import { subjects } from './subjects.js';

/** Returns [{ subject, tests | null, missing }] in subject order. */
export async function loadOA() {
  const out = [];
  for (const subject of subjects) {
    const url = new URL(`./${subject.slug}.js`, import.meta.url);
    if (!existsSync(url)) { out.push({ subject, tests: null, missing: true }); continue; }
    const mod = await import(url.href);
    out.push({ subject, tests: mod.default, missing: false });
  }
  return out;
}
