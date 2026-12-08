// Apply migrations and seed missing built-in content. Reset requires explicit confirmation.
import { readFileSync } from 'node:fs';
import { CONTENT_LOCK, pool, transaction } from '../src/db.js';
import { buildRows, TABLES, insertSql } from './seed-data.js';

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
  });
}

main().catch((err) => {
  console.error('Database setup failed:', err.message);
  process.exitCode = 1;
}).finally(() => pool.end());
