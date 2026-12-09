// Apply migrations and seed missing built-in content. Reset requires explicit confirmation.
import { readFileSync } from 'node:fs';
import { CONTENT_LOCK, pool, transaction } from '../src/db.js';
import { buildRows, TABLES, insertSql } from './seed-data.js';
import { validateOA } from './validate-oa.js';
import { seedOA } from './seed-oa.js';

const reset = process.argv.includes('--reset-content');
const schema = readFileSync(new URL('./schema.sql', import.meta.url), 'utf8');

async function main() {
  if (reset) {
    console.warn('Reset replaces all built-in and CMS content. Admin content edits will be lost. Accounts and progress are kept.');
    if (!process.argv.includes('--yes')) {
      console.warn('To confirm, run: npm run db:reset-content -- --yes');
      process.exitCode = 1;
      return;
    }
  }

  const rows = buildRows();
  // OA question bank: setup stops here with a clear list if anything is wrong.
  // OA_PARTIAL=1 (development only) skips subjects whose data file doesn't exist yet.
  const oa = await validateOA({ partial: process.env.OA_PARTIAL === '1' });
  for (const w of oa.warnings) console.warn('OA warning:', w);
  if (oa.problems.length) {
    const list = oa.problems.slice(0, 20).map((p) => `\n  - ${p}`).join('');
    throw new Error(`OA question bank has ${oa.problems.length} problem(s) — run npm run oa:validate for the full list:${list}`);
  }
  await transaction(async (db) => {
    await db.query('SELECT pg_advisory_xact_lock($1)', [CONTENT_LOCK]);
    console.log('Applying database schema…');
    await db.query(schema);
    if (reset) {
      await db.query(`TRUNCATE sections, topics, questions, dsa_topics, dsa_problems,
        companies, company_problems, content_seed_exclusions`);
    }
    console.log('Inserting missing built-in content…');
    for (const [table, key, defs] of TABLES) {
      const { rowCount } = await db.query(insertSql(table, defs), [JSON.stringify(rows[key])]);
      console.log(`  ${table.padEnd(17)} ${rowCount} inserted`);
    }
    const seeded = await seedOA(db, oa.bank);
    console.log(`OA tests: ${seeded.subjects} subjects, ${seeded.tests} tests, ${seeded.questions} questions inserted/updated${seeded.retired ? `, ${seeded.retired} retired` : ''}`);
  });
}

main().catch((err) => {
  console.error('Database setup failed:', err.message);
  process.exitCode = 1;
}).finally(() => pool.end());
