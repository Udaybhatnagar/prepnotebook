import { V, search } from '../videos.js';

export default {
  slug: 'sql', name: 'SQL & PostgreSQL', code: 'SQ', bg: '#FFE4E6', fg: '#9F1239',
  sub: 'Queries, joins, indexes, transactions',
  description: 'SQL is asked in backend, data and even frontend interviews. All examples use two simple tables — employees(id, name, dept_id, salary, manager_id) and departments(id, name) — and run on PostgreSQL.',
  tracks: null,
  videos: [V.gsDbms, search('SQL one shot Hindi'), search('PostgreSQL tutorial in Hindi')],
  topics: [
    {
      slug: 'sql-basics', level: 'Beginner', mins: 7, title: 'SELECT, WHERE, ORDER BY, LIMIT',
      summary: 'Reading data',
      oneLine: 'SELECT picks columns, FROM picks the table, WHERE filters rows, ORDER BY sorts, LIMIT caps the count.',
      explain: ['SQL commands are grouped as DDL (CREATE, ALTER, DROP), DML (INSERT, UPDATE, DELETE), DQL (SELECT), DCL (GRANT, REVOKE) and TCL (COMMIT, ROLLBACK).'],
      analogy: 'Asking a librarian: “From the fiction shelf (FROM), books after 2020 (WHERE), newest first (ORDER BY), just 5 (LIMIT).”',
      code: `SELECT name, salary
FROM employees
WHERE salary > 50000 AND dept_id IN (1, 3)
ORDER BY salary DESC
LIMIT 5 OFFSET 0;

SELECT * FROM employees WHERE name ILIKE 'r%';   -- case-insensitive (Postgres)
SELECT * FROM employees WHERE manager_id IS NULL; -- not "= NULL"`, lang: 'sql',
      points: ['NULL means unknown — compare with IS NULL', 'Avoid SELECT * in production queries', 'DISTINCT removes duplicate rows'],
      mistakes: ['WHERE col = NULL (always false)'],
      qa: [
        ['DDL vs DML?', 'DDL defines structure (CREATE, ALTER, DROP, TRUNCATE). DML changes data (INSERT, UPDATE, DELETE).'],
        ['DELETE vs TRUNCATE vs DROP?', 'DELETE removes chosen rows (can use WHERE, can roll back). TRUNCATE removes all rows quickly, resets storage. DROP removes the whole table and its structure.'],
      ],
    },
    {
      slug: 'sql-group-by', level: 'Beginner', mins: 8, title: 'Aggregates, GROUP BY and HAVING',
      summary: 'Counting and summing per group',
      oneLine: 'GROUP BY makes one row per group; aggregate functions (COUNT, SUM, AVG, MIN, MAX) summarise each group; HAVING filters groups.',
      explain: ['Order of execution: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. That is why WHERE can’t use aggregates but HAVING can.'],
      analogy: 'Sorting exam papers into piles by class, then counting each pile.',
      code: `SELECT dept_id, COUNT(*) AS people, AVG(salary)::int AS avg_salary
FROM employees
WHERE salary > 0
GROUP BY dept_id
HAVING COUNT(*) >= 3
ORDER BY avg_salary DESC;`, lang: 'sql',
      points: ['COUNT(*) counts rows; COUNT(col) skips NULLs', 'Every selected column must be grouped or aggregated'],
      mistakes: [],
      qa: [
        ['WHERE vs HAVING?', 'WHERE filters rows before grouping and can’t use aggregates. HAVING filters groups after GROUP BY and can use aggregates like COUNT(*) > 3.'],
        ['What is the logical order of SQL execution?', 'FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.'],
      ],
    },
    {
      slug: 'sql-joins', level: 'Beginner', mins: 10, title: 'Joins: inner, left, right, full, self',
      summary: 'Combining tables',
      oneLine: 'A join combines rows from two tables using a related column.',
      explain: ['INNER: only matching rows. LEFT: all rows from the left table, NULLs where no match. RIGHT: the opposite. FULL: everything from both. CROSS: every combination. SELF join: a table joined to itself (employee → manager).'],
      analogy: 'Matching students to their sports clubs: inner = only students in a club; left = all students, with “no club” where empty.',
      code: `-- employee with department name; keep employees without a dept
SELECT e.name, d.name AS dept
FROM employees e
LEFT JOIN departments d ON d.id = e.dept_id;

-- self join: employee and their manager
SELECT e.name, m.name AS manager
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id;

-- departments with no employees
SELECT d.name FROM departments d
LEFT JOIN employees e ON e.dept_id = d.id
WHERE e.id IS NULL;`, lang: 'sql',
      points: ['Put filters for the right table in ON (not WHERE) when using LEFT JOIN, or you turn it into an inner join', 'Join on indexed columns'],
      mistakes: [],
      qa: [
        ['Explain the types of joins.', 'INNER returns matches only; LEFT returns all left rows plus matches; RIGHT returns all right rows plus matches; FULL returns all rows from both; CROSS returns all pairs; SELF joins a table with itself.'],
        ['Find departments with no employees.', 'LEFT JOIN departments to employees and keep rows where the employee id IS NULL (or use NOT EXISTS).'],
      ],
    },
    {
      slug: 'sql-subqueries-cte', level: 'Intermediate', mins: 9, title: 'Subqueries and CTEs (WITH)',
      summary: 'Queries inside queries',
      oneLine: 'A subquery is a query inside another; a CTE (WITH) gives that subquery a name so the main query reads cleanly.',
      explain: ['Correlated subqueries run once per outer row (can be slow). EXISTS is often faster than IN for large sets. Recursive CTEs walk hierarchies like org charts.'],
      analogy: 'A CTE is writing intermediate results on a sticky note before the final answer.',
      code: `-- employees earning more than their department average
WITH dept_avg AS (
  SELECT dept_id, AVG(salary) AS avg_sal FROM employees GROUP BY dept_id
)
SELECT e.name, e.salary
FROM employees e JOIN dept_avg a ON a.dept_id = e.dept_id
WHERE e.salary > a.avg_sal;

-- second highest salary
SELECT MAX(salary) FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);`, lang: 'sql',
      points: ['WITH RECURSIVE for trees/hierarchies', 'NOT IN with NULLs returns nothing — prefer NOT EXISTS'],
      mistakes: [],
      qa: [
        ['Find the second highest salary.', 'SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees); or use DENSE_RANK() = 2 in a window function.'],
        ['Subquery vs CTE vs JOIN?', 'All can express similar logic. CTEs improve readability and allow recursion; joins are usually best for combining tables; correlated subqueries can be slow on big tables.'],
      ],
    },
    {
      slug: 'sql-window-functions', level: 'Intermediate', mins: 11, title: 'Window functions',
      summary: 'ROW_NUMBER, RANK, DENSE_RANK, LAG, running totals',
      oneLine: 'Window functions calculate across related rows while keeping every row — like GROUP BY that doesn’t collapse rows.',
      explain: ['OVER (PARTITION BY ... ORDER BY ...) defines the window. ROW_NUMBER gives 1,2,3; RANK skips after ties (1,1,3); DENSE_RANK doesn’t skip (1,1,2). LAG/LEAD read previous/next rows; SUM() OVER gives running totals.'],
      analogy: 'Ranking students inside each class without merging the classes together.',
      code: `-- top 2 earners per department
SELECT * FROM (
  SELECT name, dept_id, salary,
         DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk
  FROM employees
) t WHERE rnk <= 2;

-- month-over-month change
SELECT month, revenue, revenue - LAG(revenue) OVER (ORDER BY month) AS change
FROM monthly_sales;`, lang: 'sql',
      points: ['Can’t use window results in WHERE directly — wrap in a subquery/CTE', 'Great for Nth highest per group'],
      mistakes: [],
      qa: [
        ['RANK vs DENSE_RANK vs ROW_NUMBER?', 'ROW_NUMBER gives unique numbers even for ties. RANK gives ties the same number and skips the next (1,1,3). DENSE_RANK gives ties the same number without skipping (1,1,2).'],
        ['Find the top 3 salaries in each department.', 'Use DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) in a subquery and keep rank ≤ 3.'],
      ],
    },
    {
      slug: 'sql-keys-constraints', level: 'Beginner', mins: 8, title: 'Keys and constraints',
      summary: 'Primary, foreign, unique, check',
      oneLine: 'Constraints are rules the database enforces so bad data can’t get in.',
      explain: ['PRIMARY KEY: unique + not null, identifies a row. FOREIGN KEY: must match a row in another table (ON DELETE CASCADE/SET NULL). UNIQUE, NOT NULL, CHECK, DEFAULT. Candidate key = any column set that could be the primary key; composite key = made of several columns.'],
      analogy: 'A primary key is your Aadhaar number; a foreign key is the Aadhaar number written on your bank form, which must exist.',
      code: `CREATE TABLE departments (
  id   SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);
CREATE TABLE employees (
  id         SERIAL PRIMARY KEY,
  name       TEXT NOT NULL,
  dept_id    INT REFERENCES departments(id) ON DELETE SET NULL,
  salary     NUMERIC CHECK (salary >= 0),
  manager_id INT REFERENCES employees(id)
);`, lang: 'sql',
      points: ['Surrogate key (SERIAL/UUID) vs natural key (email)', 'A table can have many unique keys but one primary key'],
      mistakes: [],
      qa: [
        ['Primary key vs unique key?', 'Both are unique. A primary key can’t be NULL and a table has only one; a table can have many unique keys, and they can allow NULL.'],
        ['What is a foreign key?', 'A column that must match a primary key in another table, keeping the relationship valid (referential integrity).'],
      ],
    },
    {
      slug: 'sql-normalization', level: 'Intermediate', mins: 10, title: 'Normalization (1NF, 2NF, 3NF, BCNF)',
      summary: 'Removing duplicate data',
      oneLine: 'Normalization splits tables so each fact is stored once, which prevents update, insert and delete anomalies.',
      explain: ['1NF: atomic values, no repeating groups. 2NF: 1NF + no partial dependency on part of a composite key. 3NF: 2NF + no transitive dependency (non-key depends on another non-key). BCNF: every determinant is a candidate key. Denormalization adds controlled duplication back for read speed.'],
      analogy: 'Instead of writing a customer’s address on every order slip, keep it once in the customer register and refer to it.',
      code: `-- Not 3NF: dept_name depends on dept_id, not on the employee
employees(id, name, dept_id, dept_name)
-- 3NF
employees(id, name, dept_id)
departments(id, dept_name)`, lang: 'sql',
      points: ['OLTP apps → normalised', 'Analytics/warehouses → often denormalised (star schema)'],
      mistakes: [],
      qa: [
        ['Explain 1NF, 2NF and 3NF.', '1NF: each cell holds one value. 2NF: no column depends on only part of a composite key. 3NF: no non-key column depends on another non-key column.'],
        ['When would you denormalize?', 'When reads are far more frequent than writes and joins are too slow — e.g. dashboards, feeds, reporting tables — accepting extra storage and harder updates.'],
      ],
    },
    {
      slug: 'sql-indexes', level: 'Intermediate', mins: 11, title: 'Indexes and EXPLAIN',
      summary: 'B-tree, composite, covering indexes',
      oneLine: 'An index is a sorted structure (usually a B-tree) that lets the database find rows without scanning the whole table.',
      explain: ['Postgres index types: B-tree (default, =, <, >, ORDER BY), Hash, GIN (arrays, JSONB, full-text), GiST, BRIN (huge time-ordered tables). Composite indexes follow the leftmost-prefix rule. EXPLAIN ANALYZE shows whether a query uses Seq Scan or Index Scan.'],
      analogy: 'The alphabetical index at the back of a book.',
      code: `CREATE INDEX idx_emp_dept_salary ON employees (dept_id, salary DESC);
EXPLAIN ANALYZE SELECT * FROM employees WHERE dept_id = 3 ORDER BY salary DESC LIMIT 10;
-- a function on the column stops a normal index being used:
--   WHERE LOWER(email) = 'a@b.com'  → needs an index on LOWER(email)`, lang: 'sql',
      points: ['Indexes speed reads, slow writes, use disk', 'Clustered vs non-clustered (MySQL InnoDB clusters by PK)', 'Low-selectivity columns (gender) rarely benefit'],
      mistakes: ['Indexing every column'],
      qa: [
        ['How does an index work?', 'It keeps column values sorted in a B-tree with pointers to rows, so lookups take O(log n) instead of scanning every row.'],
        ['Clustered vs non-clustered index?', 'A clustered index decides the physical order of rows (one per table, e.g. InnoDB primary key). A non-clustered index is a separate structure pointing to rows; a table can have many.'],
        ['Why might a query not use an index?', 'Functions on the column, leading wildcard LIKE "%x", type mismatch, low selectivity, or the planner deciding a full scan is cheaper for that many rows.'],
      ],
    },
    {
      slug: 'sql-transactions', level: 'Intermediate', mins: 11, title: 'Transactions, ACID and isolation levels',
      summary: 'All-or-nothing changes',
      oneLine: 'A transaction groups statements so they all succeed or all fail together.',
      explain: ['ACID: Atomicity, Consistency, Isolation, Durability. Isolation problems: dirty read, non-repeatable read, phantom read. Levels: Read Uncommitted, Read Committed (Postgres default), Repeatable Read, Serializable. Postgres uses MVCC — readers don’t block writers.'],
      analogy: 'A bank transfer: money leaves A and reaches B, or nothing happens at all.',
      code: `BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT;      -- or ROLLBACK if anything failed

SELECT * FROM accounts WHERE id = 1 FOR UPDATE;   -- lock the row`, lang: 'sql',
      points: ['Deadlock: two transactions wait on each other — DB kills one', 'Keep transactions short', 'SELECT … FOR UPDATE for read-then-write'],
      mistakes: [],
      qa: [
        ['Explain ACID with an example.', 'In a money transfer: Atomicity — both updates or none; Consistency — total money stays the same; Isolation — another transfer doesn’t see half-done work; Durability — after commit it survives a crash.'],
        ['What are isolation levels?', 'Read Uncommitted (dirty reads), Read Committed (no dirty reads), Repeatable Read (same row reads stay same), Serializable (as if transactions ran one by one). Higher = safer but slower.'],
      ],
    },
    {
      slug: 'sql-postgres-features', level: 'Advanced', mins: 10, title: 'PostgreSQL features: JSONB, UPSERT, views, functions',
      summary: 'Why Postgres is so popular',
      oneLine: 'Postgres is a powerful open-source SQL database with JSONB, full-text search, rich indexes, and strong correctness.',
      explain: ['JSONB stores JSON in a binary form you can index with GIN. INSERT … ON CONFLICT does upserts. Views save queries; materialized views store results and are refreshed. RETURNING gives back inserted/updated rows. Extensions add features (PostGIS, pgvector).'],
      analogy: 'A Swiss Army knife of databases: SQL tables plus document storage and search in one.',
      code: `INSERT INTO progress (item, done) VALUES ('two-sum', true)
ON CONFLICT (item) DO UPDATE SET done = EXCLUDED.done
RETURNING *;

SELECT data->>'city' AS city FROM users WHERE data @> '{"premium": true}';
CREATE MATERIALIZED VIEW dept_stats AS SELECT dept_id, AVG(salary) FROM employees GROUP BY dept_id;`, lang: 'sql',
      points: ['JSON vs JSONB: JSONB is indexed and faster to query', 'VACUUM cleans dead rows created by MVCC', 'Connection pooling (PgBouncer, Neon pooler)'],
      mistakes: [],
      qa: [
        ['JSON vs JSONB in Postgres?', 'JSON stores the exact text; JSONB stores a parsed binary format — slightly slower to insert but much faster to query and indexable with GIN.'],
        ['View vs materialized view?', 'A view is a saved query run every time. A materialized view stores the result physically and must be refreshed — faster reads, possibly stale data.'],
      ],
    },
    {
      slug: 'sql-interview-queries', level: 'Advanced', mins: 12, title: 'Must-practice interview queries',
      summary: 'Nth salary, duplicates, consecutive days, top-N per group',
      oneLine: 'A handful of query patterns appear again and again in SQL rounds — practise writing them without help.',
      explain: ['Find duplicates (GROUP BY + HAVING COUNT > 1), delete duplicates keeping one, Nth highest salary, employees earning more than their manager (self join), top N per group (window), running totals, consecutive login days (date − row_number trick).'],
      analogy: 'Like learning standard chess openings — once you know them, new problems feel familiar.',
      code: `-- duplicate emails
SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;

-- delete duplicates, keep lowest id
DELETE FROM users a USING users b
WHERE a.email = b.email AND a.id > b.id;

-- employees earning more than their manager
SELECT e.name FROM employees e JOIN employees m ON m.id = e.manager_id
WHERE e.salary > m.salary;

-- Nth highest (N = 3)
SELECT DISTINCT salary FROM employees ORDER BY salary DESC OFFSET 2 LIMIT 1;`, lang: 'sql',
      points: ['Say your assumptions about ties and NULLs', 'Prefer window functions for “per group” questions'],
      mistakes: [],
      qa: [
        ['Delete duplicate rows but keep one.', 'Self-join on the duplicate column and delete the row with the higher id, or use ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) and delete rows with number > 1.'],
        ['Find employees who earn more than their managers.', 'Self join employees e to employees m on e.manager_id = m.id and keep rows where e.salary > m.salary.'],
      ],
    },
  ],
};
