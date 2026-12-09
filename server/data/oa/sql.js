// SQL & PostgreSQL OA question bank. Validate with: npm run oa:validate
// Output questions were checked by running them on PostgreSQL (PGlite).
export default [
  // ------------------------------------------------------------------ Test 1
  {
    number: 1, title: 'SQL Basics', level: 'Beginner', durationMin: 20, passPercent: 60,
    questions: [
      {
        id: 'sql-t1-q01', type: 'single',
        prompt: 'CREATE, ALTER and DROP belong to which group of SQL commands?',
        options: ['DML (Data Manipulation Language)', 'DDL (Data Definition Language)', 'DCL (Data Control Language)', 'TCL (Transaction Control Language)'],
        correct: [1],
        explanation: 'DDL commands define or change the structure of tables. DML is INSERT, UPDATE and DELETE, DCL is GRANT and REVOKE, and TCL is COMMIT and ROLLBACK.',
        topicTag: 'SELECT basics', topicSlug: 'sql-basics', difficulty: 'easy',
      },
      {
        id: 'sql-t1-q02', type: 'single',
        prompt: 'Which WHERE condition correctly finds employees who have no manager (manager_id is NULL)?',
        options: ['WHERE manager_id = NULL', 'WHERE manager_id == NULL', 'WHERE manager_id IS NULL', 'WHERE manager_id IN (NULL)'],
        correct: [2],
        explanation: 'NULL means "unknown", so comparing with = NULL gives unknown and never matches any row. You must use IS NULL (or IS NOT NULL).',
        topicTag: 'NULLs', topicSlug: 'sql-basics', difficulty: 'easy',
      },
      {
        id: 'sql-t1-q03', type: 'single',
        prompt: 'You want to remove every row from a big table as fast as possible but keep the table and its columns. Which command fits best?',
        options: ['TRUNCATE TABLE', 'DROP TABLE', 'DELETE FROM the table with a WHERE clause', 'ALTER TABLE … DROP COLUMN'],
        correct: [0],
        explanation: 'TRUNCATE empties the whole table quickly without deleting rows one by one. DROP removes the table itself, and DELETE works row by row, so it is slower on big tables.',
        topicTag: 'SELECT basics', topicSlug: 'sql-basics', difficulty: 'easy',
      },
      {
        id: 'sql-t1-q04', type: 'single',
        prompt: 'What is the difference between WHERE and HAVING?',
        options: [
          'They are the same; HAVING is just an older name for WHERE',
          'WHERE works only on numbers, HAVING works on text',
          'HAVING filters rows before grouping, WHERE filters groups after grouping',
          'WHERE filters rows before grouping; HAVING filters groups after GROUP BY and can use aggregates',
        ],
        correct: [3],
        explanation: 'WHERE runs before GROUP BY, so it cannot use COUNT or SUM. HAVING runs after grouping, so conditions like HAVING COUNT(*) > 3 go there.',
        topicTag: 'GROUP BY & HAVING', topicSlug: 'sql-group-by', difficulty: 'easy',
      },
      {
        id: 'sql-t1-q05', type: 'single',
        prompt: 'Which join returns every row from the left table and fills the right table\'s columns with NULL when there is no match?',
        options: ['INNER JOIN', 'CROSS JOIN', 'LEFT JOIN', 'A join with no ON clause'],
        correct: [2],
        explanation: 'A LEFT JOIN keeps all rows of the left table. Where the right table has no matching row, its columns come back as NULL. An INNER JOIN would drop those rows.',
        topicTag: 'Joins', topicSlug: 'sql-joins', difficulty: 'easy',
      },
      {
        id: 'sql-t1-q06', type: 'single',
        prompt: 'Which statement about a PRIMARY KEY is true?',
        options: [
          'Its values must be unique and can never be NULL',
          'A table can have several primary keys',
          'It may contain one NULL value',
          'It must always be a single integer column',
        ],
        correct: [0],
        explanation: 'A primary key identifies each row, so it is unique and NOT NULL. A table has only one primary key, but it can be made of several columns or be text.',
        topicTag: 'Keys & constraints', topicSlug: 'sql-keys-constraints', difficulty: 'easy',
      },
      {
        id: 'sql-t1-q07', type: 'single',
        prompt: 'Which query returns the 5 highest-paid employees?',
        options: [
          'SELECT name FROM employees ORDER BY salary LIMIT 5;',
          'SELECT name FROM employees WHERE salary = MAX(salary) LIMIT 5;',
          'SELECT name FROM employees LIMIT 5 ORDER BY salary DESC;',
          'SELECT name FROM employees ORDER BY salary DESC LIMIT 5;',
        ],
        correct: [3],
        explanation: 'Sort from highest to lowest with ORDER BY salary DESC, then keep the first 5 with LIMIT. Without DESC you get the lowest salaries, and LIMIT must come after ORDER BY.',
        topicTag: 'SELECT basics', topicSlug: 'sql-basics', difficulty: 'easy',
      },
      {
        id: 'sql-t1-q08', type: 'single',
        prompt: 'What is the main goal of normalisation?',
        options: [
          'To copy data into many tables so reads never need a join',
          'To store each fact only once and avoid update, insert and delete anomalies',
          'To encrypt sensitive columns',
          'To compress tables so they use less disk space',
        ],
        correct: [1],
        explanation: 'Normalisation splits data so each fact lives in one place. Then changing it once updates it everywhere. Copying data for faster reads is the opposite idea, called denormalisation.',
        topicTag: 'Normalisation', topicSlug: 'sql-normalization', difficulty: 'easy',
      },
      {
        id: 'sql-t1-q09', type: 'single',
        prompt: 'In a bank transfer, money leaves account A and must reach account B. Which ACID property makes sure both updates happen or neither does?',
        options: ['Durability', 'Isolation', 'Consistency', 'Atomicity'],
        correct: [3],
        explanation: 'Atomicity means a transaction is all-or-nothing. If the second update fails, the first one is rolled back too.',
        topicTag: 'Transactions', topicSlug: 'sql-transactions', difficulty: 'easy',
      },
      {
        id: 'sql-t1-q10', type: 'multi',
        prompt: 'Which of these are aggregate functions in SQL? (Select all that apply.)',
        options: ['COUNT()', 'UPPER()', 'AVG()', 'MAX()'],
        correct: [0, 2, 3],
        explanation: 'COUNT, AVG and MAX turn many rows into one value per group. UPPER is a normal function that works on one value in one row.',
        topicTag: 'GROUP BY & HAVING', topicSlug: 'sql-group-by', difficulty: 'easy',
      },
      {
        id: 'sql-t1-q11', type: 'multi',
        prompt: 'Which of these are constraints that PostgreSQL can enforce on a column? (Select all that apply.)',
        options: ['UNIQUE', 'SORTED ASC', 'CHECK (price > 0)', 'NOT NULL'],
        correct: [0, 2, 3],
        explanation: 'UNIQUE, CHECK and NOT NULL are real constraints that reject bad data. There is no SORTED constraint; row order is decided by ORDER BY in each query.',
        topicTag: 'Keys & constraints', topicSlug: 'sql-keys-constraints', difficulty: 'easy',
      },
      {
        id: 'sql-t1-q12', type: 'multi',
        prompt: 'Which statements about indexes are true? (Select all that apply.)',
        options: [
          'They can make lookups in WHERE much faster',
          'They make INSERT and UPDATE a little slower',
          'They are free and use no extra disk space',
          'PostgreSQL automatically creates an index on every column',
        ],
        correct: [0, 1],
        explanation: 'An index helps the database find rows without scanning the whole table, but it must be updated on every write and takes disk space. PostgreSQL only creates indexes for primary keys and UNIQUE constraints by itself.',
        topicTag: 'Indexes', topicSlug: 'sql-indexes', difficulty: 'easy',
      },
      {
        id: 'sql-t1-q13', type: 'output',
        prompt: 'Table employees is shown above. What does this query return?',
        code: `SELECT name
FROM employees
WHERE dept = 'Sales' OR salary > 60000
ORDER BY name;`,
        lang: 'sql',
        table: {
          columns: ['id', 'name', 'dept', 'salary'],
          rows: [[1, 'Asha', 'Sales', 50000], [2, 'Ravi', 'IT', 70000], [3, 'Meera', 'HR', 40000], [4, 'John', 'Sales', 65000], [5, 'Neha', 'IT', 55000]],
        },
        options: ['Asha, John', 'John, Ravi', 'Asha, John, Ravi', 'Asha, John, Neha, Ravi'],
        correct: [2],
        explanation: 'OR keeps a row if either condition is true: Asha and John are in Sales, and Ravi earns more than 60000. Neha is in IT and earns 55000, so she is left out.',
        topicTag: 'SELECT basics', topicSlug: 'sql-basics', difficulty: 'easy',
      },
      {
        id: 'sql-t1-q14', type: 'output',
        prompt: 'Table employees is shown above. What does this query return?',
        code: `SELECT COUNT(*), COUNT(manager_id)
FROM employees;`,
        lang: 'sql',
        table: {
          columns: ['id', 'name', 'manager_id'],
          rows: [[1, 'Asha', null], [2, 'Ravi', 1], [3, 'Meera', 1], [4, 'John', null], [5, 'Neha', 2]],
        },
        options: ['5, 5', '3, 3', '5, 2', '5, 3'],
        correct: [3],
        explanation: 'COUNT(*) counts all 5 rows. COUNT(manager_id) skips NULL values, so it counts only the 3 rows that have a manager.',
        topicTag: 'NULLs', topicSlug: 'sql-group-by', difficulty: 'easy',
      },
      {
        id: 'sql-t1-q15', type: 'output',
        prompt: 'Table employees is shown above. What does this query return?',
        code: `SELECT dept, COUNT(*)
FROM employees
GROUP BY dept
HAVING COUNT(*) > 1
ORDER BY dept;`,
        lang: 'sql',
        table: {
          columns: ['id', 'name', 'dept'],
          rows: [[1, 'Asha', 'Sales'], [2, 'Ravi', 'IT'], [3, 'Meera', 'HR'], [4, 'John', 'Sales'], [5, 'Neha', 'IT']],
        },
        options: ['(IT, 2), (Sales, 2)', '(HR, 1), (IT, 2), (Sales, 2)', '(Sales, 2)', '(HR, 1)'],
        correct: [0],
        explanation: 'GROUP BY makes one row per department: HR 1, IT 2, Sales 2. HAVING COUNT(*) > 1 then removes HR, and ORDER BY sorts IT before Sales.',
        topicTag: 'GROUP BY & HAVING', topicSlug: 'sql-group-by', difficulty: 'easy',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 2
  {
    number: 2, title: 'Joins, Groups and Keys', level: 'Beginner–Intermediate', durationMin: 20, passPercent: 60,
    questions: [
      {
        id: 'sql-t2-q01', type: 'single',
        prompt: 'In what logical order does the database process the clauses of a SELECT query?',
        options: [
          'SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY',
          'FROM → GROUP BY → WHERE → SELECT → HAVING → ORDER BY',
          'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY',
          'FROM → SELECT → WHERE → GROUP BY → ORDER BY → HAVING',
        ],
        correct: [2],
        explanation: 'The database first picks the table (FROM), filters rows (WHERE), groups them, filters groups (HAVING), then builds the SELECT list and finally sorts. We write SELECT first, but it runs late.',
        topicTag: 'SELECT basics', topicSlug: 'sql-basics', difficulty: 'easy',
      },
      {
        id: 'sql-t2-q02', type: 'single',
        prompt: 'Why does this query fail in PostgreSQL?',
        code: `SELECT name, salary * 12 AS annual
FROM employees
WHERE annual > 600000;`,
        lang: 'sql',
        options: [
          'You cannot multiply a column by a number in SELECT',
          'WHERE runs before SELECT, so the alias annual does not exist yet',
          'Aliases must be written in double quotes',
          'WHERE cannot compare against numbers larger than 100000',
        ],
        correct: [1],
        explanation: 'Aliases are created in the SELECT step, which runs after WHERE. Repeat the expression (WHERE salary * 12 > 600000) or wrap the query in a subquery.',
        topicTag: 'SELECT basics', topicSlug: 'sql-basics', difficulty: 'medium',
      },
      {
        id: 'sql-t2-q03', type: 'single',
        prompt: 'Table employees has 10 rows and table departments has 4 rows. How many rows does employees CROSS JOIN departments return?',
        options: ['14', '10', '4', '40'],
        correct: [3],
        explanation: 'A CROSS JOIN pairs every row of one table with every row of the other, so you get 10 × 4 = 40 rows.',
        topicTag: 'Joins', topicSlug: 'sql-joins', difficulty: 'easy',
      },
      {
        id: 'sql-t2-q04', type: 'single',
        prompt: 'Which query finds departments that have no employees?',
        options: [
          'SELECT d.name FROM departments d LEFT JOIN employees e ON e.dept_id = d.id WHERE e.id IS NULL;',
          'SELECT d.name FROM departments d JOIN employees e ON e.dept_id = d.id WHERE e.id IS NULL;',
          'SELECT d.name FROM departments d LEFT JOIN employees e ON e.dept_id = d.id WHERE d.id IS NULL;',
          'SELECT d.name FROM departments d JOIN employees e ON e.dept_id <> d.id;',
        ],
        correct: [0],
        explanation: 'The LEFT JOIN keeps every department; departments with no match get NULL in the employee columns, and WHERE e.id IS NULL keeps only those. An inner join never produces such rows.',
        topicTag: 'Joins', topicSlug: 'sql-joins', difficulty: 'medium',
      },
      {
        id: 'sql-t2-q05', type: 'single',
        prompt: 'orders.customer_id is defined as REFERENCES customers(id) ON DELETE CASCADE. What happens when a customer is deleted?',
        options: [
          'The delete fails because orders still point to the customer',
          'The customer_id of their orders is set to NULL',
          'All orders of that customer are deleted too',
          'Nothing happens to the orders; they keep the old customer_id',
        ],
        correct: [2],
        explanation: 'CASCADE passes the delete on to the child rows. SET NULL would clear customer_id instead, and the default (NO ACTION) would block the delete.',
        topicTag: 'Keys & constraints', topicSlug: 'sql-keys-constraints', difficulty: 'easy',
      },
      {
        id: 'sql-t2-q06', type: 'single',
        prompt: 'Which statement correctly compares a PRIMARY KEY and a UNIQUE constraint?',
        options: [
          'Both allow NULLs, but only the primary key is indexed',
          'A table has only one primary key but can have many UNIQUE constraints, and UNIQUE columns may hold NULLs',
          'A UNIQUE constraint is just another name for a primary key',
          'A table can have many primary keys but only one UNIQUE constraint',
        ],
        correct: [1],
        explanation: 'Both keep values unique. A primary key is also NOT NULL and there is only one per table, while you can add as many UNIQUE constraints as you need, and they allow NULL.',
        topicTag: 'Keys & constraints', topicSlug: 'sql-keys-constraints', difficulty: 'medium',
      },
      {
        id: 'sql-t2-q07', type: 'single',
        prompt: 'Some employees have bonus = NULL, so salary + bonus returns NULL for them. Which expression gives salary plus bonus, treating a missing bonus as 0?',
        options: ['salary + NULLIF(bonus, 0)', 'COALESCE(salary + bonus)', 'salary + bonus IS NULL', 'salary + COALESCE(bonus, 0)'],
        correct: [3],
        explanation: 'Any arithmetic with NULL gives NULL. COALESCE returns its first non-NULL argument, so COALESCE(bonus, 0) turns a missing bonus into 0 before adding.',
        topicTag: 'NULLs', topicSlug: 'sql-basics', difficulty: 'easy',
      },
      {
        id: 'sql-t2-q08', type: 'single',
        prompt: 'A customers table has a column phone_numbers that stores values like "98111, 98222" in one cell. Which normal form does this break first?',
        options: ['2NF', '3NF', '1NF', 'BCNF'],
        correct: [2],
        explanation: '1NF needs each cell to hold one atomic value with no lists or repeating groups. The fix is a separate phones table with one row per number.',
        topicTag: 'Normalisation', topicSlug: 'sql-normalization', difficulty: 'easy',
      },
      {
        id: 'sql-t2-q09', type: 'single',
        prompt: 'What is the default transaction isolation level in PostgreSQL?',
        options: ['Read Uncommitted', 'Repeatable Read', 'Serializable', 'Read Committed'],
        correct: [3],
        explanation: 'PostgreSQL uses Read Committed by default: each statement sees only data committed before it started. You can raise the level per transaction when you need more safety.',
        topicTag: 'Transactions', topicSlug: 'sql-transactions', difficulty: 'easy',
      },
      {
        id: 'sql-t2-q10', type: 'multi',
        prompt: 'In PostgreSQL, which queries return each department name only once? (Select all that apply.)',
        options: [
          'SELECT DISTINCT dept FROM employees;',
          'SELECT UNIQUE dept FROM employees;',
          'SELECT dept FROM employees GROUP BY dept;',
          'SELECT dept FROM employees ORDER BY dept;',
        ],
        correct: [0, 2],
        explanation: 'DISTINCT removes duplicate rows, and GROUP BY makes one row per value. SELECT UNIQUE is not valid in PostgreSQL, and ORDER BY only sorts, keeping duplicates.',
        topicTag: 'SELECT basics', topicSlug: 'sql-basics', difficulty: 'easy',
      },
      {
        id: 'sql-t2-q11', type: 'multi',
        prompt: 'Which statements about joins are true? (Select all that apply.)',
        options: [
          'An INNER JOIN keeps only rows that have a match in both tables',
          'A LEFT JOIN can return fewer rows than the left table has',
          'A self join needs two different tables',
          'A FULL OUTER JOIN keeps unmatched rows from both tables',
        ],
        correct: [0, 3],
        explanation: 'INNER keeps matches only, and FULL keeps everything from both sides. A LEFT JOIN returns at least one row for every left row, and a self join joins a table to itself using two aliases.',
        topicTag: 'Joins', topicSlug: 'sql-joins', difficulty: 'medium',
      },
      {
        id: 'sql-t2-q12', type: 'multi',
        prompt: 'Table employees has columns name, dept and salary. Which of these queries are valid in PostgreSQL? (Select all that apply.)',
        options: [
          'SELECT dept, COUNT(*) FROM employees GROUP BY dept;',
          'SELECT dept, name, COUNT(*) FROM employees GROUP BY dept;',
          'SELECT dept, MAX(salary) FROM employees GROUP BY dept HAVING MAX(salary) > 50000;',
          'SELECT dept FROM employees WHERE COUNT(*) > 2 GROUP BY dept;',
        ],
        correct: [0, 2],
        explanation: 'Every selected column must be grouped or aggregated, so name breaks the second query. Aggregates are not allowed in WHERE; that condition belongs in HAVING.',
        topicTag: 'GROUP BY & HAVING', topicSlug: 'sql-group-by', difficulty: 'medium',
      },
      {
        id: 'sql-t2-q13', type: 'output',
        prompt: 'Table employees is shown above. Table departments has two rows: (1, \'Sales\') and (2, \'IT\'). What does this query return?',
        code: `SELECT e.name, d.name AS dept
FROM employees e
LEFT JOIN departments d ON d.id = e.dept_id
ORDER BY e.id;`,
        lang: 'sql',
        table: {
          columns: ['id', 'name', 'dept_id'],
          rows: [[1, 'Asha', 1], [2, 'Ravi', 2], [3, 'Meera', null], [4, 'John', 3]],
        },
        options: [
          '(Asha, Sales), (Ravi, IT)',
          '(Asha, Sales), (Ravi, IT), (Meera, NULL)',
          '(Asha, Sales), (Ravi, IT), (Meera, NULL), (John, NULL)',
          '(Asha, Sales), (Ravi, IT), (John, NULL)',
        ],
        correct: [2],
        explanation: 'A LEFT JOIN keeps all 4 employees. Meera has no dept_id and John points to department 3, which does not exist, so both get NULL for dept.',
        topicTag: 'Joins', topicSlug: 'sql-joins', difficulty: 'medium',
      },
      {
        id: 'sql-t2-q14', type: 'output',
        prompt: 'Table employees is shown above. What does this query return?',
        code: `SELECT AVG(bonus)::int AS a,
       AVG(COALESCE(bonus, 0))::int AS b
FROM employees;`,
        lang: 'sql',
        table: {
          columns: ['id', 'name', 'bonus'],
          rows: [[1, 'Asha', 1000], [2, 'Ravi', null], [3, 'Meera', 3000], [4, 'John', null]],
        },
        options: ['a = 2000, b = 2000', 'a = 2000, b = 1000', 'a = 1000, b = 1000', 'a = 1000, b = 2000'],
        correct: [1],
        explanation: 'AVG ignores NULLs, so a = (1000 + 3000) / 2 = 2000. COALESCE turns the NULLs into 0 first, so b = 4000 / 4 = 1000.',
        topicTag: 'NULLs', topicSlug: 'sql-group-by', difficulty: 'medium',
      },
      {
        id: 'sql-t2-q15', type: 'output',
        prompt: 'Table products is shown above. What does this query return?',
        code: `SELECT name
FROM products
ORDER BY price DESC
LIMIT 2 OFFSET 1;`,
        lang: 'sql',
        table: {
          columns: ['id', 'name', 'price'],
          rows: [[1, 'Pen', 10], [2, 'Bag', 500], [3, 'Book', 250], [4, 'Lamp', 800], [5, 'Mug', 150]],
        },
        options: ['Lamp, Bag', 'Bag, Book', 'Book, Mug', 'Bag'],
        correct: [1],
        explanation: 'Sorted by price from high to low: Lamp, Bag, Book, Mug, Pen. OFFSET 1 skips Lamp and LIMIT 2 keeps the next two rows.',
        topicTag: 'SELECT basics', topicSlug: 'sql-basics', difficulty: 'easy',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 3
  {
    number: 3, title: 'Intermediate SQL', level: 'Intermediate', durationMin: 30, passPercent: 60,
    questions: [
      {
        id: 'sql-t3-q01', type: 'single',
        prompt: 'What makes a subquery "correlated"?',
        options: [
          'It uses a column from the outer query, so it is logically run once for each outer row',
          'It is written inside a WITH clause',
          'It always returns exactly one row and one column',
          'It joins two tables using a foreign key',
        ],
        correct: [0],
        explanation: 'A correlated subquery depends on the current outer row, for example WHERE e.salary > (SELECT AVG(salary) FROM employees x WHERE x.dept_id = e.dept_id). That is why it can be slow on big tables.',
        topicTag: 'Subqueries & CTEs', topicSlug: 'sql-subqueries-cte', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q02', type: 'single',
        prompt: 'This query is meant to list all employees and show the department name only for Sales. Instead, employees in other departments disappear. Why?',
        code: `SELECT e.name, d.name AS dept
FROM employees e
LEFT JOIN departments d ON d.id = e.dept_id
WHERE d.name = 'Sales';`,
        lang: 'sql',
        options: [
          'LEFT JOIN always behaves like INNER JOIN in PostgreSQL',
          'The join needs USING instead of ON',
          'WHERE runs after the join and removes every row where d.name is not Sales, including the NULL ones; the condition belongs in ON',
          'Text comparisons in WHERE are case-insensitive',
        ],
        correct: [2],
        explanation: 'Filtering a right-table column in WHERE throws away the unmatched (NULL) rows, so the LEFT JOIN acts like an inner join. Put AND d.name = \'Sales\' in the ON clause to keep every employee.',
        topicTag: 'Joins', topicSlug: 'sql-joins', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q03', type: 'single',
        prompt: 'What is the main difference between GROUP BY dept and SUM(salary) OVER (PARTITION BY dept)?',
        options: [
          'There is no difference; both return one row per department',
          'The window function keeps every row and adds the department total to each one, while GROUP BY collapses rows into one per department',
          'PARTITION BY sorts the rows, GROUP BY does not',
          'The window function only works on tables with a primary key',
        ],
        correct: [1],
        explanation: 'Window functions calculate across related rows without merging them. GROUP BY returns one row per group, so you lose the individual rows.',
        topicTag: 'Window functions', topicSlug: 'sql-window-functions', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q04', type: 'single',
        prompt: 'Why does this query fail?',
        code: `SELECT name,
       ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn
FROM employees
WHERE rn <= 3;`,
        lang: 'sql',
        options: [
          'Window functions are calculated after WHERE, so rn does not exist yet; wrap the query in a subquery or CTE',
          'ROW_NUMBER() needs a PARTITION BY clause',
          'You cannot ORDER BY salary inside OVER',
          'rn is a reserved word',
        ],
        correct: [0],
        explanation: 'WHERE filters rows before the SELECT list (and its window functions) is computed. Compute rn in a subquery or CTE, then filter it in the outer query.',
        topicTag: 'Window functions', topicSlug: 'sql-window-functions', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q05', type: 'single',
        prompt: 'There is a composite index on employees (dept_id, salary). Which WHERE clause can use this index best?',
        options: [
          'WHERE salary > 50000',
          "WHERE name = 'Asha'",
          'WHERE dept_id = 3 AND salary > 50000',
          'WHERE salary = 60000 OR name = \'Ravi\'',
        ],
        correct: [2],
        explanation: 'A composite index is sorted by its first column, then the second (the leftmost-prefix rule). A filter on dept_id plus a range on salary uses both parts; a filter on salary alone skips the first column.',
        topicTag: 'Indexes', topicSlug: 'sql-indexes', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q06', type: 'single',
        prompt: 'What is the difference between EXPLAIN and EXPLAIN ANALYZE?',
        options: [
          'EXPLAIN runs the query; EXPLAIN ANALYZE only guesses',
          'EXPLAIN ANALYZE creates missing indexes automatically',
          'They are the same command with different output formats',
          'EXPLAIN shows the planned steps with estimated costs; EXPLAIN ANALYZE actually runs the query and also shows real times and row counts',
        ],
        correct: [3],
        explanation: 'EXPLAIN only shows the plan. EXPLAIN ANALYZE executes the query, so be careful with UPDATE or DELETE; wrap them in a transaction and roll back.',
        topicTag: 'Indexes', topicSlug: 'sql-indexes', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q07', type: 'single',
        prompt: 'Table enrollments(student_id, course_id, student_name, grade) has the primary key (student_id, course_id). Which normal form does student_name break?',
        options: [
          '1NF, because names are text',
          '2NF, because student_name depends on only part of the key (student_id)',
          '3NF, because grade depends on student_name',
          'None; the table is fully normalised',
        ],
        correct: [1],
        explanation: '2NF says no column may depend on just part of a composite key. student_name depends only on student_id, so it should move to a students table.',
        topicTag: 'Normalisation', topicSlug: 'sql-normalization', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q08', type: 'single',
        prompt: 'Table employees(id, name, dept_id, dept_name) has primary key id. Why is it not in 3NF?',
        options: [
          'dept_name depends on dept_id, a non-key column, instead of directly on id',
          'It has more than three columns',
          'id is a number, not text',
          'dept_id is not unique',
        ],
        correct: [0],
        explanation: 'That is a transitive dependency: id → dept_id → dept_name. Renaming a department would mean updating many rows. Move dept_name into a departments table.',
        topicTag: 'Normalisation', topicSlug: 'sql-normalization', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q09', type: 'single',
        prompt: 'Transaction A reads an account balance as 500. Transaction B updates it to 300 and commits. A reads the same row again in the same transaction and now sees 300. What is this called?',
        options: ['Dirty read', 'Phantom read', 'Non-repeatable read', 'Deadlock'],
        correct: [2],
        explanation: 'Reading the same row twice and getting different committed values is a non-repeatable read. It is allowed under Read Committed and prevented by Repeatable Read.',
        topicTag: 'Transactions', topicSlug: 'sql-transactions', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q10', type: 'single',
        prompt: 'When a department is deleted, you want its employees to stay but have no department. Which option should employees.dept_id use?',
        options: ['ON DELETE CASCADE', 'ON DELETE RESTRICT', 'ON DELETE NO ACTION', 'ON DELETE SET NULL'],
        correct: [3],
        explanation: 'SET NULL keeps the child rows and clears the foreign key. CASCADE would delete the employees, and RESTRICT or NO ACTION would block the delete.',
        topicTag: 'Keys & constraints', topicSlug: 'sql-keys-constraints', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q11', type: 'single',
        prompt: 'What does RETURNING id do in this PostgreSQL statement?',
        code: `INSERT INTO users (name) VALUES ('Asha')
RETURNING id;`,
        lang: 'sql',
        options: [
          'It checks that the id column exists before inserting',
          'It sends back the id of the new row in the same statement, so you do not need a second SELECT',
          'It rolls back the insert if id is NULL',
          'It returns the id of the last row in the table before the insert',
        ],
        correct: [1],
        explanation: 'RETURNING gives back columns of the rows you just inserted, updated or deleted. It is the usual way to get a generated id in PostgreSQL.',
        topicTag: 'PostgreSQL features', topicSlug: 'sql-postgres-features', difficulty: 'easy',
      },
      {
        id: 'sql-t3-q12', type: 'single',
        prompt: 'Which query returns the second highest distinct salary?',
        options: [
          'SELECT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 2;',
          'SELECT salary FROM employees ORDER BY salary DESC LIMIT 2;',
          'SELECT MAX(salary) - 1 FROM employees;',
          'SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);',
        ],
        correct: [3],
        explanation: 'The subquery finds the top salary, and the outer MAX finds the largest salary below it. OFFSET 2 would skip two rows (third row), and LIMIT 2 returns two rows, not one value.',
        topicTag: 'Interview queries', topicSlug: 'sql-interview-queries', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q13', type: 'multi',
        prompt: 'Which statements about CTEs (WITH queries) are true? (Select all that apply.)',
        options: [
          'A CTE gives a subquery a name so the main query reads more clearly',
          'A CTE is saved permanently in the database like a table',
          'WITH RECURSIVE can walk a hierarchy such as an org chart',
          'A CTE can be referenced only once in the main query',
        ],
        correct: [0, 2],
        explanation: 'A CTE is a named, temporary result that exists only for that one statement, and it can be referenced more than once. WITH RECURSIVE lets it refer to itself to walk trees.',
        topicTag: 'Subqueries & CTEs', topicSlug: 'sql-subqueries-cte', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q14', type: 'multi',
        prompt: 'Two employees have the same salary. Which functions give those two rows the same number when used with OVER (ORDER BY salary DESC)? (Select all that apply.)',
        options: ['ROW_NUMBER()', 'RANK()', 'LEAD(salary)', 'DENSE_RANK()'],
        correct: [1, 3],
        explanation: 'RANK and DENSE_RANK give tied rows the same rank (RANK then skips numbers, DENSE_RANK does not). ROW_NUMBER always gives unique numbers, and LEAD reads the next row\'s value.',
        topicTag: 'Window functions', topicSlug: 'sql-window-functions', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q15', type: 'multi',
        prompt: 'There is a normal B-tree index on users(email). Which of these can stop PostgreSQL from using it? (Select all that apply.)',
        options: [
          "WHERE LOWER(email) = 'a@b.com'",
          "WHERE email LIKE '%@gmail.com'",
          "WHERE email = 'a@b.com'",
          'The planner expects the filter to match most rows of the table',
        ],
        correct: [0, 1, 3],
        explanation: 'A function on the column needs an expression index, a leading % wildcard cannot use the sorted order, and for very common values a full scan is cheaper. A plain equality check can use the index.',
        topicTag: 'Indexes', topicSlug: 'sql-indexes', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q16', type: 'multi',
        prompt: 'Which statements about transactions in PostgreSQL are true? (Select all that apply.)',
        options: [
          'ROLLBACK undoes every change made since BEGIN',
          'Because of MVCC, readers block writers until they finish',
          'After COMMIT, the changes survive a server crash',
          'Without BEGIN, you must run COMMIT after every single statement',
        ],
        correct: [0, 2],
        explanation: 'ROLLBACK cancels the whole transaction, and COMMIT makes it durable. With MVCC, readers and writers do not block each other, and a statement outside BEGIN commits on its own (autocommit).',
        topicTag: 'Transactions', topicSlug: 'sql-transactions', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q17', type: 'output',
        prompt: 'Table employees is shown above. What are r and dr for John?',
        code: `SELECT name, r, dr
FROM (
  SELECT name,
         RANK()       OVER (ORDER BY salary DESC) AS r,
         DENSE_RANK() OVER (ORDER BY salary DESC) AS dr
  FROM employees
) t
WHERE name = 'John';`,
        lang: 'sql',
        table: {
          columns: ['id', 'name', 'salary'],
          rows: [[1, 'Asha', 90000], [2, 'Ravi', 80000], [3, 'Meera', 80000], [4, 'John', 70000]],
        },
        options: ['r = 3, dr = 3', 'r = 4, dr = 4', 'r = 4, dr = 3', 'r = 3, dr = 4'],
        correct: [2],
        explanation: 'Ravi and Meera tie at rank 2. RANK skips the next number, so John gets 4; DENSE_RANK does not skip, so John gets 3.',
        topicTag: 'Window functions', topicSlug: 'sql-window-functions', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q18', type: 'output',
        prompt: 'Table employees is shown above. This query tries to find employees who are nobody\'s manager. What does it return?',
        code: `SELECT name
FROM employees
WHERE id NOT IN (SELECT manager_id FROM employees);`,
        lang: 'sql',
        table: {
          columns: ['id', 'name', 'manager_id'],
          rows: [[1, 'Asha', null], [2, 'Ravi', 1], [3, 'Meera', 1], [4, 'John', 2]],
        },
        options: ['Meera, John', 'No rows', 'Asha', 'Asha, Meera, John'],
        correct: [1],
        explanation: 'The subquery returns a NULL (Asha has no manager). id NOT IN (1, 2, NULL) is never true, only false or unknown, so no row is returned. Use NOT EXISTS or filter out the NULLs.',
        topicTag: 'NULLs', topicSlug: 'sql-subqueries-cte', difficulty: 'hard',
      },
      {
        id: 'sql-t3-q19', type: 'output',
        prompt: 'Table orders is shown above. What does this query return?',
        code: `SELECT customer, SUM(amount) AS total
FROM orders
WHERE amount >= 100
GROUP BY customer
HAVING SUM(amount) > 500
ORDER BY customer;`,
        lang: 'sql',
        table: {
          columns: ['id', 'customer', 'amount'],
          rows: [[1, 'Asha', 500], [2, 'Asha', 300], [3, 'Ravi', 1000], [4, 'Ravi', 50], [5, 'Meera', 200], [6, 'Asha', 100]],
        },
        options: [
          '(Asha, 900), (Ravi, 1050)',
          '(Ravi, 1000)',
          '(Asha, 900), (Meera, 200), (Ravi, 1000)',
          '(Asha, 900), (Ravi, 1000)',
        ],
        correct: [3],
        explanation: 'WHERE first removes Ravi\'s 50 order. The totals are Asha 900, Ravi 1000 and Meera 200, and HAVING keeps only groups above 500.',
        topicTag: 'GROUP BY & HAVING', topicSlug: 'sql-group-by', difficulty: 'medium',
      },
      {
        id: 'sql-t3-q20', type: 'output',
        prompt: 'Table employees is shown above. What does this query return?',
        code: `WITH dept_avg AS (
  SELECT dept, AVG(salary) AS avg_sal
  FROM employees
  GROUP BY dept
)
SELECT e.name
FROM employees e
JOIN dept_avg a ON a.dept = e.dept
WHERE e.salary > a.avg_sal
ORDER BY e.name;`,
        lang: 'sql',
        table: {
          columns: ['id', 'name', 'dept', 'salary'],
          rows: [[1, 'Asha', 'Sales', 60000], [2, 'John', 'Sales', 40000], [3, 'Ravi', 'IT', 90000], [4, 'Neha', 'IT', 70000], [5, 'Meera', 'HR', 50000]],
        },
        options: ['Ravi', 'Asha, Ravi', 'Asha, Neha, Ravi', 'Asha, Meera, Ravi'],
        correct: [1],
        explanation: 'The averages are Sales 50000, IT 80000 and HR 50000. Only Asha and Ravi earn strictly more than their own department average; Meera equals hers.',
        topicTag: 'Subqueries & CTEs', topicSlug: 'sql-subqueries-cte', difficulty: 'medium',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 4
  {
    number: 4, title: 'Advanced SQL & PostgreSQL', level: 'Advanced', durationMin: 30, passPercent: 60,
    questions: [
      {
        id: 'sql-t4-q01', type: 'single',
        prompt: 'In PostgreSQL, what does a transaction see when it runs at the REPEATABLE READ isolation level?',
        options: [
          'Every query sees the latest committed data at the moment that query starts',
          'It can also see other transactions\' uncommitted changes',
          'Every query sees the same snapshot, taken at its first query, so changes committed later by others stay invisible',
          'It locks every table it reads until it commits',
        ],
        correct: [2],
        explanation: 'Repeatable Read uses one snapshot for the whole transaction, so repeated reads return the same data (in PostgreSQL this also prevents phantom reads). The first option describes Read Committed.',
        topicTag: 'Transactions', topicSlug: 'sql-transactions', difficulty: 'hard',
      },
      {
        id: 'sql-t4-q02', type: 'single',
        prompt: 'Two requests both read stock = 1 for the same product and both sell the last item. Which fix stops this race condition?',
        options: [
          'Inside a transaction, read the row with SELECT … FOR UPDATE, then update it',
          'Add a B-tree index on the stock column',
          'Switch the session to READ UNCOMMITTED',
          'Run the SELECT twice before updating',
        ],
        correct: [0],
        explanation: 'FOR UPDATE locks the row, so the second request waits until the first commits and then sees stock = 0. An atomic UPDATE … SET stock = stock - 1 WHERE stock > 0 also works.',
        topicTag: 'Transactions', topicSlug: 'sql-transactions', difficulty: 'hard',
      },
      {
        id: 'sql-t4-q03', type: 'single',
        prompt: 'A customer has 3 orders and 2 payments. This query reports their order total as twice the real value. Why?',
        code: `SELECT c.id, SUM(o.amount) AS order_total
FROM customers c
JOIN orders   o ON o.customer_id = c.id
JOIN payments p ON p.customer_id = c.id
GROUP BY c.id;`,
        lang: 'sql',
        options: [
          'SUM counts NULL amounts twice',
          'Joining two one-to-many tables makes 3 × 2 = 6 rows, so each order amount is counted twice; aggregate each table separately first',
          'GROUP BY c.id should be GROUP BY o.id',
          'INNER JOIN always duplicates rows; a LEFT JOIN would fix it',
        ],
        correct: [1],
        explanation: 'Every order row is paired with every payment row of the same customer, so each order appears twice. Sum orders and payments in separate subqueries or CTEs, then join the totals.',
        topicTag: 'Joins', topicSlug: 'sql-joins', difficulty: 'hard',
      },
      {
        id: 'sql-t4-q04', type: 'single',
        prompt: 'You often filter a JSONB column with WHERE data @> \'{"premium": true}\'. Which index type fits best in PostgreSQL?',
        options: ['B-tree', 'Hash', 'BRIN', 'GIN'],
        correct: [3],
        explanation: 'GIN indexes the keys and values inside JSONB (and arrays or full-text), so containment checks like @> can use it. B-tree and Hash only compare whole values.',
        topicTag: 'Indexes', topicSlug: 'sql-indexes', difficulty: 'medium',
      },
      {
        id: 'sql-t4-q05', type: 'single',
        prompt: 'users has an index on status, and 95% of rows have status = \'active\'. EXPLAIN for WHERE status = \'active\' shows a Seq Scan. Why?',
        options: [
          'The index is broken and must be rebuilt',
          'PostgreSQL never uses indexes on text columns',
          'The planner estimates that reading almost the whole table in order is cheaper than jumping through the index for most rows',
          'EXPLAIN always shows Seq Scan; only EXPLAIN ANALYZE shows indexes',
        ],
        correct: [2],
        explanation: 'An index helps when a query picks a small share of rows. When most rows match, a sequential read of the table is faster, so the cost-based planner chooses it.',
        topicTag: 'Indexes', topicSlug: 'sql-indexes', difficulty: 'hard',
      },
      {
        id: 'sql-t4-q06', type: 'single',
        prompt: 'EXPLAIN shows "Index Only Scan using idx_orders_customer_amount". What does that mean?',
        options: [
          'The index is used to find rows, then every row is read from the table',
          'All the columns the query needs are in the index, so PostgreSQL can answer mostly from the index without visiting the table rows',
          'Only one row was returned',
          'The query reads the index but ignores the WHERE clause',
        ],
        correct: [1],
        explanation: 'If the index holds every column the query uses (a covering index), PostgreSQL can skip the table lookups for pages it knows are visible. This is often much faster than a normal Index Scan.',
        topicTag: 'Indexes', topicSlug: 'sql-indexes', difficulty: 'hard',
      },
      {
        id: 'sql-t4-q07', type: 'single',
        prompt: 'In this upsert, what does EXCLUDED refer to?',
        code: `INSERT INTO users (email, name) VALUES ('a@b.com', 'Asha')
ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name;`,
        lang: 'sql',
        options: [
          'The row that was proposed for insertion (the new values)',
          'The existing row that is already in the table',
          'Rows that were deleted earlier',
          'A special table that logs failed inserts',
        ],
        correct: [0],
        explanation: 'EXCLUDED holds the values you tried to insert. The existing row is referred to by the table name, so you can write SET name = EXCLUDED.name or compare it with users.name.',
        topicTag: 'PostgreSQL features', topicSlug: 'sql-postgres-features', difficulty: 'medium',
      },
      {
        id: 'sql-t4-q08', type: 'single',
        prompt: 'A dashboard reads a slow aggregate query, so you create a MATERIALIZED VIEW for it. What must you remember?',
        options: [
          'It updates automatically whenever the base tables change',
          'It runs the full query again on every SELECT, just like a normal view',
          'It cannot be indexed',
          'It stores a snapshot of the result, so you must run REFRESH MATERIALIZED VIEW to see new data',
        ],
        correct: [3],
        explanation: 'A materialised view saves the result on disk, which makes reads fast but can show stale data. A normal view runs its query every time instead.',
        topicTag: 'PostgreSQL features', topicSlug: 'sql-postgres-features', difficulty: 'medium',
      },
      {
        id: 'sql-t4-q09', type: 'single',
        prompt: 'The JSONB column data holds {"city": "Pune"}. What is the difference between data->\'city\' and data->>\'city\'?',
        options: [
          '-> returns text, ->> returns JSONB',
          '-> returns a JSONB value ("Pune" with quotes); ->> returns plain text (Pune)',
          'They are the same; ->> is just a longer spelling',
          '->> searches nested objects, -> only the top level',
        ],
        correct: [1],
        explanation: '-> keeps the result as JSONB, which is useful for going deeper. ->> extracts it as text, which is what you usually compare or display.',
        topicTag: 'PostgreSQL features', topicSlug: 'sql-postgres-features', difficulty: 'medium',
      },
      {
        id: 'sql-t4-q10', type: 'single',
        prompt: 'What extra rule does BCNF add on top of 3NF?',
        options: [
          'Every table must have a surrogate integer key',
          'No column may contain NULL',
          'For every functional dependency X → Y, X must be a candidate key',
          'Every table must have at most three columns',
        ],
        correct: [2],
        explanation: 'BCNF says every determinant must be a candidate key. 3NF allows an exception when the dependent column is part of a key, and BCNF removes that exception.',
        topicTag: 'Normalisation', topicSlug: 'sql-normalization', difficulty: 'hard',
      },
      {
        id: 'sql-t4-q11', type: 'single',
        prompt: 'A feed page joins five tables on every request, and reads are about 1000 times more common than writes. You copy author_name into the posts table. What is the main cost of this denormalisation?',
        options: [
          'When an author changes their name, every copy must be updated, or the data becomes inconsistent',
          'Reads become slower because the table is wider',
          'PostgreSQL does not allow the same value in two tables',
          'Foreign keys stop working on the posts table',
        ],
        correct: [0],
        explanation: 'Denormalisation trades simpler, faster reads for extra storage and harder writes. You must keep the copies in sync, for example with a trigger or a background job.',
        topicTag: 'Normalisation', topicSlug: 'sql-normalization', difficulty: 'medium',
      },
      {
        id: 'sql-t4-q12', type: 'single',
        prompt: 'Column discount has CHECK (discount <= 50) but no NOT NULL. What happens when you insert a row with discount = NULL?',
        options: [
          'The insert fails because NULL is not <= 50',
          'The discount is stored as 0',
          'The insert is accepted, because a CHECK only rejects rows where the condition is false, and NULL <= 50 is unknown',
          'The insert is accepted but the CHECK constraint is disabled',
        ],
        correct: [2],
        explanation: 'CHECK passes when the expression is true or unknown. To block NULLs you also need NOT NULL on the column.',
        topicTag: 'Keys & constraints', topicSlug: 'sql-keys-constraints', difficulty: 'hard',
      },
      {
        id: 'sql-t4-q13', type: 'multi',
        prompt: 'Which statements about LAG and LEAD are true? (Select all that apply.)',
        options: [
          'LAG(x) reads x from the previous row in the window order',
          'LAG only works together with GROUP BY',
          'LEAD(x) returns NULL for the last row unless you give a default value',
          'LAG(x, 2) reads x from two rows back',
        ],
        correct: [0, 2, 3],
        explanation: 'LAG looks back and LEAD looks ahead by an offset (1 by default). When there is no such row they return NULL or the default you pass. They are window functions and need OVER, not GROUP BY.',
        topicTag: 'Window functions', topicSlug: 'sql-window-functions', difficulty: 'medium',
      },
      {
        id: 'sql-t4-q14', type: 'multi',
        prompt: 'Which anomalies can happen under PostgreSQL\'s default READ COMMITTED level? (Select all that apply.)',
        options: [
          'Dirty reads (seeing uncommitted changes)',
          'Non-repeatable reads',
          'Phantom reads',
          'Committed changes being lost after a server crash',
        ],
        correct: [1, 2],
        explanation: 'Each statement takes a fresh snapshot, so re-reading can show changed rows or new rows. PostgreSQL never shows uncommitted data, and durability protects committed data.',
        topicTag: 'Transactions', topicSlug: 'sql-transactions', difficulty: 'hard',
      },
      {
        id: 'sql-t4-q15', type: 'multi',
        prompt: 'Which statements about SERIAL and GENERATED ALWAYS AS IDENTITY in PostgreSQL are true? (Select all that apply.)',
        options: [
          'IDENTITY columns are the SQL-standard way and are recommended for new tables',
          'SERIAL guarantees ids with no gaps',
          'GENERATED ALWAYS rejects a manually supplied id unless you use OVERRIDING SYSTEM VALUE',
          'Both use a sequence behind the scenes',
        ],
        correct: [0, 2, 3],
        explanation: 'Both draw numbers from a sequence, and rolled-back inserts leave gaps in either. IDENTITY is standard SQL, and GENERATED ALWAYS protects the column from accidental manual values.',
        topicTag: 'PostgreSQL features', topicSlug: 'sql-postgres-features', difficulty: 'hard',
      },
      {
        id: 'sql-t4-q16', type: 'multi',
        prompt: 'Which queries list the emails that appear more than once in users? (Select all that apply.)',
        options: [
          'SELECT email FROM users GROUP BY email HAVING COUNT(*) > 1;',
          'SELECT DISTINCT email FROM users;',
          'SELECT email FROM users WHERE COUNT(email) > 1;',
          'SELECT email FROM (SELECT email, ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS rn FROM users) t WHERE rn = 2;',
        ],
        correct: [0, 3],
        explanation: 'GROUP BY with HAVING COUNT(*) > 1 keeps repeated emails, and rn = 2 exists only for emails seen at least twice. DISTINCT lists every email, and aggregates are not allowed in WHERE.',
        topicTag: 'Interview queries', topicSlug: 'sql-interview-queries', difficulty: 'medium',
      },
      {
        id: 'sql-t4-q17', type: 'output',
        prompt: 'Table sales is shown above. Two rows share day 2. What does this query return?',
        code: `SELECT day, SUM(amount) OVER (ORDER BY day) AS running
FROM sales
ORDER BY day, id;`,
        lang: 'sql',
        table: {
          columns: ['id', 'day', 'amount'],
          rows: [[1, 1, 100], [2, 2, 200], [3, 2, 50], [4, 3, 150]],
        },
        options: [
          '(1, 100), (2, 300), (2, 350), (3, 500)',
          '(1, 100), (2, 350), (2, 350), (3, 500)',
          '(1, 500), (2, 500), (2, 500), (3, 500)',
          '(1, 100), (2, 200), (2, 50), (3, 150)',
        ],
        correct: [1],
        explanation: 'With ORDER BY and no frame, the default frame is RANGE … CURRENT ROW, which includes all rows tied on the same day. Both day-2 rows get 100 + 200 + 50 = 350. Use ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW to get a row-by-row total.',
        topicTag: 'Window functions', topicSlug: 'sql-window-functions', difficulty: 'hard',
      },
      {
        id: 'sql-t4-q18', type: 'output',
        prompt: 'Table employees is shown above. What does this query return?',
        code: `WITH RECURSIVE team AS (
  SELECT id, name FROM employees WHERE id = 2
  UNION ALL
  SELECT e.id, e.name
  FROM employees e
  JOIN team t ON e.manager_id = t.id
)
SELECT name FROM team ORDER BY id;`,
        lang: 'sql',
        table: {
          columns: ['id', 'name', 'manager_id'],
          rows: [[1, 'Kiran', null], [2, 'Asha', 1], [3, 'Ravi', 2], [4, 'Meera', 3], [5, 'John', 1]],
        },
        options: ['Ravi, Meera', 'Asha, Ravi', 'Asha, Ravi, Meera, John', 'Asha, Ravi, Meera'],
        correct: [3],
        explanation: 'The first part starts with Asha. Each recursive step adds people whose manager is already in team: Ravi reports to Asha, then Meera reports to Ravi. John reports to Kiran, so he is not included.',
        topicTag: 'Subqueries & CTEs', topicSlug: 'sql-subqueries-cte', difficulty: 'hard',
      },
      {
        id: 'sql-t4-q19', type: 'output',
        prompt: 'Table employees is shown above. What does this query return?',
        code: `SELECT e.name
FROM employees e
JOIN employees m ON m.id = e.manager_id
WHERE e.salary > m.salary
ORDER BY e.id;`,
        lang: 'sql',
        table: {
          columns: ['id', 'name', 'salary', 'manager_id'],
          rows: [[1, 'Asha', 100000, null], [2, 'Ravi', 120000, 1], [3, 'Meera', 80000, 1], [4, 'John', 90000, 3], [5, 'Neha', 70000, 2]],
        },
        options: ['Ravi, John', 'Ravi', 'John, Neha', 'Asha, Ravi, John'],
        correct: [0],
        explanation: 'The self join pairs each employee with their manager. Ravi (120000) earns more than Asha (100000), and John (90000) earns more than Meera (80000). Asha has no manager, so the inner join drops her.',
        topicTag: 'Interview queries', topicSlug: 'sql-interview-queries', difficulty: 'medium',
      },
      {
        id: 'sql-t4-q20', type: 'output',
        prompt: 'Table logins (one user) is shown above. What does this query return?',
        code: `SELECT MAX(cnt) FROM (
  SELECT grp, COUNT(*) AS cnt
  FROM (
    SELECT login_date
         - (ROW_NUMBER() OVER (ORDER BY login_date))::int AS grp
    FROM logins
  ) t
  GROUP BY grp
) s;`,
        lang: 'sql',
        table: {
          columns: ['id', 'login_date'],
          rows: [[1, '2024-01-01'], [2, '2024-01-02'], [3, '2024-01-03'], [4, '2024-01-05'], [5, '2024-01-06']],
        },
        options: ['5', '2', '3', '1'],
        correct: [2],
        explanation: 'Subtracting the row number from each date gives the same value for days in an unbroken run. Jan 1–3 form one group of 3 and Jan 5–6 a group of 2, so the longest streak is 3.',
        topicTag: 'Interview queries', topicSlug: 'sql-interview-queries', difficulty: 'hard',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 5
  {
    number: 5, title: 'Full Mock OA (company style)', level: 'Full mock OA', durationMin: 40, passPercent: 60,
    questions: [
      {
        id: 'sql-t5-q01', type: 'single',
        prompt: 'In PostgreSQL, which condition matches names that start with "r" or "R"?',
        options: ["name LIKE 'r%'", "name ILIKE 'r%'", "name = 'r%'", "name LIKE '%r'"],
        correct: [1],
        explanation: 'ILIKE is PostgreSQL\'s case-insensitive LIKE, and % matches any characters after r. LIKE is case-sensitive, = does not use wildcards, and \'%r\' matches names ending in r.',
        topicTag: 'SELECT basics', topicSlug: 'sql-basics', difficulty: 'easy',
      },
      {
        id: 'sql-t5-q02', type: 'single',
        prompt: 'What does this query return?',
        code: `SELECT name
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);`,
        lang: 'sql',
        options: [
          'An error, because a subquery cannot be used in WHERE',
          'The employee with the highest salary only',
          'Employees whose salary is above the company-wide average',
          'Employees whose salary is above their own department\'s average',
        ],
        correct: [2],
        explanation: 'The inner query runs once and returns one number, the average of all salaries. The outer query keeps employees above it; a per-department average would need a correlated subquery.',
        topicTag: 'Subqueries & CTEs', topicSlug: 'sql-subqueries-cte', difficulty: 'easy',
      },
      {
        id: 'sql-t5-q03', type: 'single',
        prompt: 'What is a foreign key?',
        options: [
          'A column whose values must match an existing key in another (or the same) table',
          'A key that is stored outside the database',
          'Any column that has an index',
          'A second primary key used for backups',
        ],
        correct: [0],
        explanation: 'A foreign key keeps relationships valid (referential integrity): you cannot add an order for a customer id that does not exist.',
        topicTag: 'Keys & constraints', topicSlug: 'sql-keys-constraints', difficulty: 'easy',
      },
      {
        id: 'sql-t5-q04', type: 'single',
        prompt: 'For a row where both a and b are NULL, what does the condition a = b give in a WHERE clause?',
        options: [
          'TRUE, so the row is returned',
          'An error',
          'FALSE, but the row is still returned',
          'NULL (unknown), so the row is filtered out',
        ],
        correct: [3],
        explanation: 'Any comparison with NULL gives NULL, even NULL = NULL. WHERE keeps only rows where the condition is TRUE. Use IS NOT DISTINCT FROM if you want NULLs to count as equal.',
        topicTag: 'NULLs', topicSlug: 'sql-basics', difficulty: 'easy',
      },
      {
        id: 'sql-t5-q05', type: 'single',
        prompt: 'Table orders is empty. What does SELECT COUNT(*), SUM(amount) FROM orders; return?',
        options: [
          'No rows at all',
          'One row: 0 and 0',
          'One row: 0 and NULL',
          'One row: NULL and NULL',
        ],
        correct: [2],
        explanation: 'An aggregate query without GROUP BY always returns one row. COUNT returns 0 for no rows, but SUM of nothing is NULL; use COALESCE(SUM(amount), 0) if you need 0.',
        topicTag: 'GROUP BY & HAVING', topicSlug: 'sql-group-by', difficulty: 'medium',
      },
      {
        id: 'sql-t5-q06', type: 'single',
        prompt: 'Which query lists every employee with their manager\'s name, including employees who have no manager?',
        options: [
          'SELECT e.name, m.name FROM employees e JOIN employees m ON m.id = e.manager_id;',
          'SELECT e.name, m.name FROM employees e LEFT JOIN employees m ON e.id = m.manager_id;',
          'SELECT e.name, m.name FROM employees e LEFT JOIN employees m ON m.id = e.manager_id;',
          'SELECT name, manager_id FROM employees;',
        ],
        correct: [2],
        explanation: 'A self join with LEFT JOIN keeps employees whose manager_id is NULL. The inner join drops them, the reversed ON lists each person\'s reports instead, and the last query shows only the id.',
        topicTag: 'Joins', topicSlug: 'sql-joins', difficulty: 'medium',
      },
      {
        id: 'sql-t5-q07', type: 'single',
        prompt: 'In ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC), what does PARTITION BY dept do?',
        options: [
          'It restarts the numbering at 1 for each department',
          'It removes duplicate departments from the result',
          'It sorts the final result by department',
          'It stores each department in a separate table',
        ],
        correct: [0],
        explanation: 'PARTITION BY splits the rows into groups for the window calculation only. Each department gets its own numbering, and no rows are removed.',
        topicTag: 'Window functions', topicSlug: 'sql-window-functions', difficulty: 'easy',
      },
      {
        id: 'sql-t5-q08', type: 'single',
        prompt: 'A data warehouse uses a star schema: one large fact table joined to a few wide dimension tables with repeated values. Why is that acceptable there?',
        options: [
          'Warehouses never update data, so normalisation rules do not exist',
          'It is denormalised on purpose to make big read-heavy reports simpler and faster',
          'Star schemas are fully in BCNF',
          'Dimension tables cannot have primary keys',
        ],
        correct: [1],
        explanation: 'Analytics systems run large reads and load data in batches, so fewer joins matter more than avoiding duplication. OLTP apps with many small writes usually stay normalised.',
        topicTag: 'Normalisation', topicSlug: 'sql-normalization', difficulty: 'medium',
      },
      {
        id: 'sql-t5-q09', type: 'single',
        prompt: 'What kinds of conditions does PostgreSQL\'s default index type (B-tree) handle well?',
        options: [
          'Only exact equality (=)',
          'Only full-text search',
          'Only JSONB containment (@>)',
          'Equality and range conditions (=, <, >, BETWEEN) and ORDER BY on the indexed column',
        ],
        correct: [3],
        explanation: 'A B-tree keeps values in sorted order, so it can find one value, walk a range, or return rows already sorted. Full-text and JSONB containment need GIN.',
        topicTag: 'Indexes', topicSlug: 'sql-indexes', difficulty: 'medium',
      },
      {
        id: 'sql-t5-q10', type: 'single',
        prompt: 'What is a dirty read?',
        options: [
          'Reading a row that has been deleted and vacuumed',
          'Reading changes another transaction has made but not yet committed',
          'Reading the same row twice and getting different committed values',
          'Reading a table that has no primary key',
        ],
        correct: [1],
        explanation: 'A dirty read sees uncommitted data that might still be rolled back. PostgreSQL never allows dirty reads, even if you ask for Read Uncommitted.',
        topicTag: 'Transactions', topicSlug: 'sql-transactions', difficulty: 'medium',
      },
      {
        id: 'sql-t5-q11', type: 'single',
        prompt: 'What is the main difference between the JSON and JSONB types in PostgreSQL?',
        options: [
          'JSON is binary and JSONB is plain text',
          'JSONB can only store arrays',
          'JSONB stores a parsed binary form that is faster to query and can be indexed with GIN; JSON keeps the exact input text',
          'JSON supports the @> operator but JSONB does not',
        ],
        correct: [2],
        explanation: 'JSONB is a little slower to insert because it is parsed, but much faster to search. It does not keep whitespace, key order or duplicate keys, while JSON stores the text exactly.',
        topicTag: 'PostgreSQL features', topicSlug: 'sql-postgres-features', difficulty: 'medium',
      },
      {
        id: 'sql-t5-q12', type: 'single',
        prompt: 'users has duplicate emails. Which statement deletes the duplicates but keeps the row with the lowest id for each email?',
        options: [
          'DELETE FROM users a USING users b WHERE a.email = b.email AND a.id < b.id;',
          'DELETE FROM users a USING users b WHERE a.email = b.email AND a.id > b.id;',
          'DELETE FROM users WHERE email IN (SELECT email FROM users GROUP BY email HAVING COUNT(*) > 1);',
          'DELETE DISTINCT FROM users;',
        ],
        correct: [1],
        explanation: 'A row is deleted when another row with the same email has a smaller id, so only the lowest id survives. Using a.id < b.id keeps the highest id instead, and the IN version deletes every copy.',
        topicTag: 'Interview queries', topicSlug: 'sql-interview-queries', difficulty: 'hard',
      },
      {
        id: 'sql-t5-q13', type: 'single',
        prompt: 'Transaction A has locked row 1 and waits for row 2. Transaction B has locked row 2 and waits for row 1. What does PostgreSQL do?',
        options: [
          'Both wait forever until the server restarts',
          'It detects the deadlock and aborts one transaction with an error so the other can finish',
          'It commits both transactions in the order they started',
          'It silently skips the locked rows',
        ],
        correct: [1],
        explanation: 'PostgreSQL checks for deadlocks after a short wait and cancels one of the transactions. The app should retry it, and locking rows in the same order helps avoid deadlocks.',
        topicTag: 'Transactions', topicSlug: 'sql-transactions', difficulty: 'medium',
      },
      {
        id: 'sql-t5-q14', type: 'single',
        prompt: 'What does this index do?',
        code: `CREATE INDEX idx_pending_orders
ON orders (created_at)
WHERE status = 'pending';`,
        lang: 'sql',
        options: [
          'It indexes created_at for every order and sorts them by status',
          'It stops new orders from being inserted unless status is pending',
          'It indexes only the pending orders, so it is small and helps queries that filter on status = \'pending\'',
          'It is invalid: an index cannot have a WHERE clause',
        ],
        correct: [2],
        explanation: 'This is a partial index: only rows matching the WHERE are stored. It stays small and fast, and the planner can use it when a query has the same status = \'pending\' condition.',
        topicTag: 'Indexes', topicSlug: 'sql-indexes', difficulty: 'hard',
      },
      {
        id: 'sql-t5-q15', type: 'single',
        prompt: 'The tag \'sql\' already exists and name is UNIQUE. What does this statement return?',
        code: `INSERT INTO tags (name) VALUES ('sql')
ON CONFLICT (name) DO NOTHING
RETURNING id;`,
        lang: 'sql',
        options: [
          'The id of the existing \'sql\' tag',
          'A unique-violation error',
          'A new id, because a second row is inserted',
          'No rows, because nothing was inserted',
        ],
        correct: [3],
        explanation: 'RETURNING only returns rows the statement actually inserted or updated. With DO NOTHING the conflicting row is skipped, so you get an empty result and must SELECT the existing id separately.',
        topicTag: 'PostgreSQL features', topicSlug: 'sql-postgres-features', difficulty: 'hard',
      },
      {
        id: 'sql-t5-q16', type: 'multi',
        prompt: 'For a row where bonus is NULL, which of these conditions are TRUE? (Select all that apply.)',
        options: ['bonus IS NULL', 'bonus = NULL', 'COALESCE(bonus, 0) = 0', 'bonus <> 100'],
        correct: [0, 2],
        explanation: 'IS NULL is the right test, and COALESCE turns the NULL into 0 before comparing. Both = NULL and <> 100 compare against NULL, so they give unknown, not TRUE.',
        topicTag: 'NULLs', topicSlug: 'sql-basics', difficulty: 'easy',
      },
      {
        id: 'sql-t5-q17', type: 'multi',
        prompt: 'Which statements about constraints in PostgreSQL are true? (Select all that apply.)',
        options: [
          'A table has only one PRIMARY KEY, but it can span several columns (a composite key)',
          'A foreign key column can never be NULL',
          'By default, a UNIQUE column can hold more than one NULL',
          'NOT NULL is the same as CHECK (col <> 0)',
        ],
        correct: [0, 2],
        explanation: 'A composite primary key is still one key. UNIQUE treats NULLs as different from each other by default, so several NULLs are allowed. A foreign key may be NULL unless you add NOT NULL, and NOT NULL has nothing to do with zero.',
        topicTag: 'Keys & constraints', topicSlug: 'sql-keys-constraints', difficulty: 'medium',
      },
      {
        id: 'sql-t5-q18', type: 'multi',
        prompt: 'Which queries return the customers who have placed at least one order? (Select all that apply.)',
        options: [
          'SELECT name FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);',
          'SELECT name FROM customers WHERE id NOT IN (SELECT customer_id FROM orders);',
          'SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;',
          'SELECT name FROM customers WHERE id IN (SELECT customer_id FROM orders);',
        ],
        correct: [0, 3],
        explanation: 'EXISTS and IN both keep customers with a matching order, and neither repeats a customer who has many orders. The NOT IN and LEFT JOIN … IS NULL versions find customers with no orders.',
        topicTag: 'Subqueries & CTEs', topicSlug: 'sql-subqueries-cte', difficulty: 'medium',
      },
      {
        id: 'sql-t5-q19', type: 'multi',
        prompt: 'Which are signs that a table is not well normalised? (Select all that apply.)',
        options: [
          'Every table has a primary key',
          'A cell stores a comma-separated list of tags',
          'Changing one customer\'s address means updating many order rows',
          'Every non-key column depends on the whole key and nothing but the key',
        ],
        correct: [1, 2],
        explanation: 'A list in one cell breaks 1NF, and the same fact repeated in many rows causes update anomalies. The other two describe a well-designed table.',
        topicTag: 'Normalisation', topicSlug: 'sql-normalization', difficulty: 'medium',
      },
      {
        id: 'sql-t5-q20', type: 'multi',
        prompt: 'You run EXPLAIN ANALYZE on a slow query. Which details help you find the problem? (Select all that apply.)',
        options: [
          'A Seq Scan on a large table where you expected an Index Scan',
          'A big gap between the estimated rows and the actual rows',
          'The order of columns in the SELECT list',
          'The actual time spent in each step of the plan',
        ],
        correct: [0, 1, 3],
        explanation: 'A full scan of a big table, bad row estimates (often fixed with ANALYZE to refresh statistics) and the slowest plan nodes point to the bottleneck. Column order in SELECT does not affect speed.',
        topicTag: 'Indexes', topicSlug: 'sql-indexes', difficulty: 'hard',
      },
      {
        id: 'sql-t5-q21', type: 'output',
        prompt: 'Table employees is shown above. What does this query return?',
        code: `SELECT COUNT(*)
FROM employees
WHERE salary BETWEEN 40000 AND 60000;`,
        lang: 'sql',
        table: {
          columns: ['id', 'name', 'salary'],
          rows: [[1, 'Asha', 40000], [2, 'Ravi', 60000], [3, 'Meera', 55000], [4, 'John', 70000], [5, 'Neha', 30000]],
        },
        options: ['1', '2', '3', '4'],
        correct: [2],
        explanation: 'BETWEEN includes both ends, so 40000, 55000 and 60000 all match. 70000 and 30000 are outside the range.',
        topicTag: 'SELECT basics', topicSlug: 'sql-basics', difficulty: 'easy',
      },
      {
        id: 'sql-t5-q22', type: 'output',
        prompt: 'Table monthly_sales is shown above. What does this query return?',
        code: `SELECT month,
       revenue - LAG(revenue) OVER (ORDER BY month) AS change
FROM monthly_sales
ORDER BY month;`,
        lang: 'sql',
        table: {
          columns: ['month', 'revenue'],
          rows: [[1, 100], [2, 150], [3, 120]],
        },
        options: [
          '(1, 0), (2, 50), (3, -30)',
          '(1, NULL), (2, 50), (3, -30)',
          '(1, 100), (2, 50), (3, -30)',
          '(1, -50), (2, 30), (3, NULL)',
        ],
        correct: [1],
        explanation: 'LAG reads the previous month\'s revenue. Month 1 has no previous row, so LAG is NULL and the difference is NULL; then 150 − 100 = 50 and 120 − 150 = −30.',
        topicTag: 'Window functions', topicSlug: 'sql-window-functions', difficulty: 'medium',
      },
      {
        id: 'sql-t5-q23', type: 'output',
        prompt: 'Table orders is shown above. Table customers has rows (1, \'Asha\'), (2, \'Ravi\') and (3, \'Meera\'). What does this query return?',
        code: `SELECT c.name, COUNT(o.id) AS orders
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.name
ORDER BY c.name;`,
        lang: 'sql',
        table: {
          columns: ['id', 'customer_id', 'amount'],
          rows: [[1, 1, 500], [2, 1, 200], [3, 2, 300], [4, 4, 100]],
        },
        options: [
          '(Asha, 2), (Ravi, 1)',
          '(Asha, 2), (Meera, 1), (Ravi, 1)',
          '(Asha, 2), (Meera, NULL), (Ravi, 1)',
          '(Asha, 2), (Meera, 0), (Ravi, 1)',
        ],
        correct: [3],
        explanation: 'The LEFT JOIN keeps Meera with NULL order columns, and COUNT(o.id) skips NULLs, so she gets 0. COUNT(*) would wrongly give 1. Order 4 belongs to no listed customer, so it does not appear.',
        topicTag: 'Joins', topicSlug: 'sql-joins', difficulty: 'medium',
      },
      {
        id: 'sql-t5-q24', type: 'output',
        prompt: 'Table employees is shown above. What does this query return?',
        code: `SELECT name FROM (
  SELECT name, dept,
         DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk
  FROM employees
) t
WHERE rnk <= 2
ORDER BY name;`,
        lang: 'sql',
        table: {
          columns: ['id', 'name', 'dept', 'salary'],
          rows: [[1, 'Asha', 'Sales', 70000], [2, 'John', 'Sales', 70000], [3, 'Kiran', 'Sales', 50000], [4, 'Ravi', 'IT', 90000], [5, 'Neha', 'IT', 80000], [6, 'Dev', 'IT', 60000]],
        },
        options: [
          'Asha, John, Neha, Ravi',
          'Asha, John, Kiran, Neha, Ravi',
          'Asha, Neha, Ravi',
          'Asha, John, Ravi',
        ],
        correct: [1],
        explanation: 'In Sales, Asha and John tie at rank 1 and Kiran gets 2 because DENSE_RANK does not skip. In IT, Ravi is 1 and Neha is 2. With RANK, Kiran would be 3 and drop out.',
        topicTag: 'Interview queries', topicSlug: 'sql-interview-queries', difficulty: 'hard',
      },
      {
        id: 'sql-t5-q25', type: 'output',
        prompt: 'Table employees is shown above. What does this query return?',
        code: `SELECT DISTINCT salary
FROM employees
ORDER BY salary DESC
OFFSET 2 LIMIT 1;`,
        lang: 'sql',
        table: {
          columns: ['id', 'name', 'salary'],
          rows: [[1, 'Asha', 90000], [2, 'Ravi', 80000], [3, 'Meera', 80000], [4, 'John', 70000], [5, 'Neha', 60000]],
        },
        options: ['80000', '60000', '70000', '90000'],
        correct: [2],
        explanation: 'DISTINCT runs before OFFSET and LIMIT, giving 90000, 80000, 70000, 60000. Skipping two values leaves 70000, the third highest distinct salary. Without DISTINCT the answer would be 80000.',
        topicTag: 'Interview queries', topicSlug: 'sql-interview-queries', difficulty: 'hard',
      },
    ],
  },
];
