/* data/career/questions-sql-db.js — collection: questions (SQL queries, indexes, transactions, database design) */
window.SITE.questions.push({
  id: 'q-sql-joins',
  title: 'Explain INNER, LEFT, RIGHT, FULL OUTER, CROSS and SELF joins with an example.',
  topic: 'sql',
  level: 'easy',
  answer: [
    'Take tables `employees(id, name, dept_id, manager_id)` and `departments(id, name)`.',
    '- **INNER JOIN:** only rows that match on both sides — employees who have a valid department.\n- **LEFT (OUTER) JOIN:** all rows from the left table, with NULLs where the right side has no match — every employee, even those without a department.\n- **RIGHT JOIN:** the mirror image; usually rewritten as a LEFT JOIN by swapping tables.\n- **FULL OUTER JOIN:** all rows from both sides, matched where possible (MySQL lacks it; emulate with LEFT JOIN UNION RIGHT JOIN).\n- **CROSS JOIN:** every combination (Cartesian product) — m × n rows.\n- **SELF JOIN:** a table joined to itself with aliases — e.g. each employee with their manager’s name: `FROM employees e LEFT JOIN employees m ON e.manager_id = m.id`.',
    '**Anti-join** (very common): departments with no employees — `LEFT JOIN employees e ON e.dept_id = d.id WHERE e.id IS NULL`, or `NOT EXISTS (...)`.',
    '- Trap: putting a condition on the right table in `WHERE` instead of `ON` silently turns a LEFT JOIN into an INNER JOIN.\n- Trap: `NOT IN (subquery)` returns no rows if the subquery contains a NULL; prefer `NOT EXISTS`.'
  ],
  followups: ['Find employees who earn more than their managers.', 'What is the difference between a condition in ON and in WHERE for a LEFT JOIN?', 'How many rows does a join of 5 and 3 rows return in each type?'],
  tags: ['sql', 'joins'],
  related: ['q-sql-second-highest-salary', 'q-sql-where-vs-having'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Joins Between Tables — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/tutorial-join.html', k: 'docs', unverified: true },
    { t: 'Join (SQL) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Join_(SQL)', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-sql-second-highest-salary',
  title: 'Write a query to find the second (or Nth) highest salary.',
  topic: 'sql',
  level: 'easy',
  answer: [
    'Probably the most-asked SQL question in Indian interviews. Clarify first: if two people share the top salary, is the “second highest” the next *distinct* value? Usually yes.',
    '- **Subquery:** `SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);`\n- **LIMIT/OFFSET:** `SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1;` (Nth: `OFFSET N-1`). In SQL Server/Oracle use `OFFSET … FETCH NEXT 1 ROWS ONLY`.\n- **Window function (most general):** `SELECT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS r FROM employees) t WHERE r = 2;` — `DENSE_RANK` handles ties correctly.',
    '- Edge case: when there is no second salary, the `MAX` version returns NULL (often what is expected) while the `LIMIT` version returns no row.\n- Correlated version: rows where exactly N−1 distinct salaries are greater — works everywhere but is slow on big tables.'
  ],
  followups: ['Find the highest salary in each department.', 'Return NULL when there is no second highest.', 'Why DENSE_RANK and not ROW_NUMBER here?'],
  tags: ['sql', 'window-functions'],
  related: ['q-sql-window-functions', 'q-sql-top-n-per-group'],
  checked: '2026-12',
  sources: [
    { t: 'LIMIT and OFFSET — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/queries-limit.html', k: 'docs', unverified: true },
    { t: 'Window Functions — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/functions-window.html', k: 'docs' }
  ]
}, {
  id: 'q-sql-window-functions',
  title: 'What are window functions? Explain ROW_NUMBER, RANK and DENSE_RANK, and compute a running total.',
  topic: 'sql',
  level: 'medium',
  answer: [
    'A **window function** computes a value over a set of rows related to the current row **without collapsing them** — unlike `GROUP BY`, every input row stays in the result. Syntax: `fn() OVER (PARTITION BY … ORDER BY … [frame])`.',
    'For salaries 100, 90, 90, 80:\n- `ROW_NUMBER()` → 1, 2, 3, 4 (unique, ties broken arbitrarily)\n- `RANK()` → 1, 2, 2, 4 (gaps after ties)\n- `DENSE_RANK()` → 1, 2, 2, 3 (no gaps)',
    '**Running total:** `SUM(amount) OVER (PARTITION BY customer_id ORDER BY txn_date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`. **Month-over-month change:** `amount - LAG(amount) OVER (ORDER BY month)`. **7-day moving average:** `AVG(x) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)`.',
    '- Window functions are evaluated after `WHERE`/`GROUP BY`/`HAVING`, so you cannot filter on them directly — wrap in a subquery or CTE.\n- Default frame with `ORDER BY` is `RANGE … CURRENT ROW`, which includes all peers with the same sort value; use `ROWS` for a strict row-based running total.'
  ],
  followups: ['Find users who logged in on 3 consecutive days.', 'Compute each product’s share of its category revenue.', 'Difference between ROWS and RANGE frames?'],
  tags: ['sql', 'window-functions', 'analytics'],
  related: ['q-sql-second-highest-salary', 'q-sql-top-n-per-group'],
  checked: '2026-12',
  sources: [
    { t: 'Window Functions tutorial — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/tutorial-window.html', k: 'docs' },
    { t: 'Window Functions — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/functions-window.html', k: 'docs' }
  ]
}, {
  id: 'q-sql-top-n-per-group',
  title: 'Find the top 3 highest-paid employees in each department.',
  topic: 'sql',
  level: 'medium',
  answer: [
    '**Window function approach (standard):**\n`WITH ranked AS (SELECT e.*, DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS r FROM employees e) SELECT * FROM ranked WHERE r <= 3;`',
    'Pick the ranking function by the business rule: `ROW_NUMBER` gives exactly 3 rows per department (ties cut arbitrarily), `RANK` may skip positions after ties, and `DENSE_RANK` returns everyone within the top 3 distinct salaries (possibly more than 3 people).',
    '**Without window functions** (older MySQL 5.x): a correlated subquery — keep a row if fewer than 3 distinct salaries in its department are greater: `WHERE 3 > (SELECT COUNT(DISTINCT e2.salary) FROM employees e2 WHERE e2.dept_id = e.dept_id AND e2.salary > e.salary)`. Correct but O(n²)-ish.',
    '- PostgreSQL also offers `LATERAL` joins, and `DISTINCT ON` for the top 1 per group.\n- An index on `(dept_id, salary DESC)` helps.'
  ],
  followups: ['Return the department name too, including departments with no employees.', 'Find the latest order per customer.'],
  tags: ['sql', 'window-functions'],
  related: ['q-sql-window-functions', 'q-sql-second-highest-salary'],
  checked: '2026-12',
  sources: [
    { t: 'Window Functions tutorial — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/tutorial-window.html', k: 'docs' }
  ]
}, {
  id: 'q-sql-where-vs-having',
  title: 'What is the difference between WHERE and HAVING? What is the logical order of SQL clauses?',
  topic: 'sql',
  level: 'easy',
  answer: [
    '**WHERE** filters individual rows *before* grouping; it cannot use aggregates. **HAVING** filters groups *after* `GROUP BY`, so it can use aggregates like `COUNT(*) > 5`.',
    'Example — cities with more than 100 active customers: `SELECT city, COUNT(*) FROM customers WHERE status = \'active\' GROUP BY city HAVING COUNT(*) > 100;`',
    '**Logical evaluation order:** FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT (window functions here) → DISTINCT → ORDER BY → LIMIT/OFFSET. This explains why a column alias from SELECT usually cannot be used in WHERE but can be used in ORDER BY.',
    '- Performance: filter in WHERE whenever possible so fewer rows reach the grouping step.'
  ],
  followups: ['Can you use HAVING without GROUP BY?', 'Why can’t you use a SELECT alias in WHERE?'],
  tags: ['sql', 'aggregation'],
  related: ['q-sql-find-delete-duplicates', 'q-sql-joins'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Aggregate Functions tutorial — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/tutorial-agg.html', k: 'docs', unverified: true },
    { t: 'Table Expressions — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/queries-table-expressions.html', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-sql-find-delete-duplicates',
  title: 'Find duplicate rows (e.g. duplicate emails) and delete them while keeping one copy.',
  topic: 'sql',
  level: 'medium',
  answer: [
    '**Find:** `SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;`',
    '**Delete, keeping the smallest id** — window version (PostgreSQL, SQL Server, MySQL 8): `DELETE FROM users WHERE id IN (SELECT id FROM (SELECT id, ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS rn FROM users) t WHERE rn > 1);`',
    'Self-join version: `DELETE u1 FROM users u1 JOIN users u2 ON u1.email = u2.email AND u1.id > u2.id;` (MySQL syntax). Without any unique id, PostgreSQL can use the hidden `ctid`; otherwise copy distinct rows to a new table and swap.',
    '- Run it inside a transaction and check the count with a SELECT first.\n- Then prevent recurrence with a **UNIQUE constraint** on email (and normalise case — e.g. a unique index on `lower(email)`).\n- On huge tables, delete in batches to avoid long locks and replication lag.'
  ],
  followups: ['How would you de-duplicate case-insensitively?', 'How do you delete 50 million rows without locking the table for long?'],
  tags: ['sql', 'data-cleaning'],
  related: ['q-sql-where-vs-having', 'q-sql-window-functions'],
  checked: '2026-12',
  sources: [
    { t: 'DELETE — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/sql-delete.html', k: 'docs' },
    { t: 'Window Functions — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/functions-window.html', k: 'docs' }
  ]
}, {
  id: 'q-sql-recursive-cte',
  title: 'What is a CTE? Write a recursive query to list an employee’s full reporting chain.',
  topic: 'sql',
  level: 'hard',
  answer: [
    'A **CTE** (Common Table Expression) is a named temporary result defined with `WITH name AS (…)` for one statement. It makes complex queries readable by breaking them into steps.',
    'A **recursive CTE** has an *anchor* part and a *recursive* part joined with `UNION ALL`. Reporting chain upward from employee 42:\n`WITH RECURSIVE chain AS (SELECT id, name, manager_id, 0 AS lvl FROM employees WHERE id = 42 UNION ALL SELECT e.id, e.name, e.manager_id, c.lvl + 1 FROM employees e JOIN chain c ON e.id = c.manager_id) SELECT * FROM chain;`',
    'Swap the join condition (`e.manager_id = c.id`) to get everyone *under* a manager (the org tree). Other uses: category trees, bill of materials, generating date series, graph paths.',
    '- Guard against cycles in bad data (track visited ids in an array, or limit depth).\n- SQL Server omits the `RECURSIVE` keyword; MySQL supports recursive CTEs from version 8.0.'
  ],
  followups: ['How do you stop infinite recursion on cyclic data?', 'Difference between a CTE, a subquery and a temporary table?'],
  tags: ['sql', 'cte', 'hierarchy'],
  related: ['q-sql-joins'],
  checked: '2026-12',
  sources: [
    { t: 'WITH Queries (Common Table Expressions) — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/queries-with.html', k: 'docs' }
  ]
}, {
  id: 'q-sql-union-vs-union-all',
  title: 'UNION vs UNION ALL; DELETE vs TRUNCATE vs DROP.',
  topic: 'sql',
  level: 'easy',
  answer: [
    '- **UNION** combines results and removes duplicates (needs a sort or hash step — slower).\n- **UNION ALL** keeps all rows including duplicates — faster; use it whenever duplicates are impossible or acceptable.\nBoth require the same number of columns with compatible types.',
    '- **DELETE:** DML; removes selected rows (`WHERE` allowed), logs each row, fires row triggers, can be rolled back.\n- **TRUNCATE:** removes all rows quickly by deallocating storage; no `WHERE`; usually resets identity/auto-increment counters. In PostgreSQL it is transactional and can be rolled back; in MySQL and Oracle it causes an implicit commit and cannot be.\n- **DROP:** removes the table itself — structure, data, indexes and constraints.',
    'Interview tip: mention that TRUNCATE’s rollback behaviour is database-specific — saying so shows real experience.'
  ],
  followups: ['Can TRUNCATE be used on a table referenced by a foreign key?', 'Why is UNION slower than UNION ALL?'],
  tags: ['sql'],
  related: ['q-sql-joins'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Combining Queries (UNION, INTERSECT, EXCEPT) — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/queries-union.html', k: 'docs', unverified: true },
    { t: 'TRUNCATE — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/sql-truncate.html', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-db-indexes',
  title: 'What is a database index and how does a B-tree index speed up queries? What are the costs?',
  topic: 'sql',
  level: 'medium',
  answer: [
    'An **index** is a separate data structure that lets the database find rows without scanning the whole table — like the index at the back of a book. Without it, `WHERE phone = \'98…\'` on 50 million rows is a full table scan.',
    'Most relational indexes are **B-trees** (strictly B+ trees): balanced, very wide trees whose leaves hold sorted keys with pointers to rows. Because each node holds hundreds of keys, even a billion rows need only about 4–5 levels, so a lookup touches only a few pages. Sorted leaves also make **range queries** (`BETWEEN`, `>`), `ORDER BY` and left-anchored `LIKE \'abc%\'` efficient (in PostgreSQL, outside the C locale this needs an index with `text_pattern_ops`).',
    '**Costs:** extra disk space; every INSERT/UPDATE/DELETE must also update each index (slower writes); too many indexes confuse the optimiser and bloat memory.',
    '**When an index is not used:** a function on the column (`WHERE LOWER(email) = …` — create an expression index instead), a leading wildcard (`LIKE \'%abc\'`), implicit type conversion, low-selectivity columns such as `gender`, or when the optimiser decides a scan is cheaper for a large fraction of rows.',
    '- Other types: hash (equality only), GIN (full-text, JSONB, arrays), GiST, BRIN (huge naturally ordered tables).'
  ],
  followups: ['Why B+ trees and not binary search trees or hash tables?', 'What is a covering index?', 'How do you decide which columns to index?'],
  tags: ['database', 'indexes'],
  related: ['q-db-composite-index', 'q-db-clustered-index', 'q-db-explain-slow-query'],
  checked: '2026-12',
  sources: [
    { t: 'Indexes — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/indexes.html', k: 'docs', unverified: true },
    { t: 'B-tree — Wikipedia', u: 'https://en.wikipedia.org/wiki/B-tree', k: 'wiki' }
  ]
}, {
  id: 'q-db-clustered-index',
  title: 'Clustered vs non-clustered index — what is the difference?',
  topic: 'sql',
  level: 'medium',
  answer: [
    '- A **clustered index** determines the physical order in which the table’s rows are stored — the leaf level of the index *is* the data. There can be only one per table. In MySQL’s InnoDB, the primary key is the clustered index (if none is defined, InnoDB uses the first UNIQUE NOT NULL index, or a hidden generated row ID).\n- A **non-clustered (secondary) index** is a separate structure whose leaves store the key plus a pointer to the row. In InnoDB, that pointer is the **primary key value**, so a secondary lookup is a two-step search (secondary index → primary key → row).',
    '**Practical consequences:**\n- In InnoDB, keep primary keys short and ideally increasing (auto-increment or time-ordered IDs). Random UUIDv4 keys cause page splits and bloat every secondary index.\n- Range scans on the clustered key are very fast because rows are stored together.\n- A **covering index** — one that contains all columns a query needs (e.g. `INCLUDE` in PostgreSQL/SQL Server) — avoids the extra lookup to the table.',
    'PostgreSQL is different: tables are unordered heaps and every index is secondary; the `CLUSTER` command reorders a table once but the order is not maintained.'
  ],
  followups: ['Why are random UUID primary keys bad for InnoDB?', 'What is an index-only scan?'],
  tags: ['database', 'indexes', 'mysql'],
  related: ['q-db-indexes', 'q-db-composite-index'],
  checked: '2026-12',
  sources: [
    { t: 'Clustered and Secondary Indexes — MySQL 8.0 Reference Manual', u: 'https://dev.mysql.com/doc/refman/8.0/en/innodb-index-types.html', k: 'docs' },
    { t: 'Database index — Wikipedia', u: 'https://en.wikipedia.org/wiki/Database_index', k: 'wiki' }
  ]
}, {
  id: 'q-db-composite-index',
  title: 'You have an index on (city, age). Which queries can use it? Explain the leftmost-prefix rule.',
  topic: 'sql',
  level: 'medium',
  answer: [
    'A **composite (multi-column) index** on `(city, age)` is sorted by city first, then by age within each city — like a phone book sorted by surname, then first name.',
    '- `WHERE city = \'Pune\'` → uses the index (leftmost column).\n- `WHERE city = \'Pune\' AND age > 30` → uses both columns efficiently.\n- `WHERE age = 30` alone → traditionally cannot seek on it, because ages are scattered across all cities. Some databases can do a “skip scan” (PostgreSQL 18 added one for B-tree indexes, used when the planner thinks it pays off — mainly when the leading column has few distinct values); otherwise the whole index may be scanned.\n- `WHERE city = \'Pune\' ORDER BY age` → can avoid a sort.',
    '**Column order rule of thumb:** equality columns first, then range or sort columns. Higher selectivity first helps only among equality columns. Once a column is used with a range (`>`, `BETWEEN`), later columns cannot be used for seeking.',
    '- One composite index on (a, b) also serves queries on `a` alone — so a separate index on `a` is usually redundant.\n- Design indexes from your real query patterns (slow query log, `pg_stat_statements`).'
  ],
  followups: ['Would an index on (age, city) be better for `city = ? AND age > ?`?', 'What is index selectivity?'],
  tags: ['database', 'indexes'],
  related: ['q-db-indexes', 'q-db-explain-slow-query'],
  checked: '2026-12',
  sources: [
    { t: 'Multicolumn Indexes — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/indexes-multicolumn.html', k: 'docs' }
  ]
}, {
  id: 'q-db-explain-slow-query',
  title: 'A query has become slow in production. How do you investigate and fix it?',
  topic: 'sql',
  level: 'hard',
  answer: [
    '**1. Confirm and measure:** find it in the slow-query log or `pg_stat_statements`; note frequency, average and p99 time. Check whether data volume, a deploy, or a change in parameters triggered it.',
    '**2. Read the plan:** `EXPLAIN` shows the estimated plan; `EXPLAIN ANALYZE` (PostgreSQL) or `EXPLAIN ANALYZE` in MySQL (8.0.18 and later) runs it and shows actual rows and time. Look for sequential scans on big tables, nested loops over many rows, sorts or hashes spilling to disk, and big gaps between estimated and actual row counts (stale statistics — run `ANALYZE`).',
    '**3. Fix, in order of cost:**\n- Add or adjust an index (composite, covering, partial or expression index).\n- Rewrite the query: avoid functions on indexed columns, `SELECT *`, `OR` across columns (try `UNION ALL`), and deep `OFFSET` pagination (use keyset pagination: `WHERE id > last_seen_id LIMIT 50`).\n- Fix **N+1** query patterns in the ORM (one query per row in a loop) with joins or batch fetching.\n- Cache hot, rarely-changing results; add read replicas for read-heavy load.\n- For very large tables: partitioning, archiving old data, or pre-aggregated summary tables.',
    '**4. Verify:** compare plans and timings before and after; watch write performance after adding indexes.'
  ],
  followups: ['What is the N+1 query problem?', 'Why is OFFSET pagination slow for page 10,000?', 'What are table statistics and why do they go stale?'],
  tags: ['database', 'performance'],
  related: ['q-db-indexes', 'q-db-composite-index'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Using EXPLAIN — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/using-explain.html', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-db-normalisation',
  title: 'Explain normalisation: 1NF, 2NF, 3NF and BCNF. When would you denormalise?',
  topic: 'sql',
  level: 'medium',
  answer: [
    '**Normalisation** organises tables to remove redundancy, so each fact is stored once and update anomalies (changing a customer’s address in one row but not another) cannot happen.',
    '- **1NF:** atomic values, no repeating groups — no `phones = "98…, 99…"` column; use a separate `customer_phones` table.\n- **2NF:** 1NF + no non-key column depends on only *part* of a composite key. In `order_items(order_id, product_id, qty, product_name)`, `product_name` depends only on `product_id` → move it to `products`.\n- **3NF:** 2NF + no **transitive** dependency: non-key columns depend only on the key. In `employees(id, dept_id, dept_name)`, `dept_name` depends on `dept_id` → move it to `departments`.\n- **BCNF:** every determinant is a candidate key — a stricter 3NF that matters in tables with overlapping candidate keys.',
    '**Denormalisation** deliberately adds redundancy for read speed: storing `customer_name` on orders for fast listing, counters such as `likes_count`, reporting/analytics tables, or document databases built around access patterns. The cost is keeping copies in sync (triggers, application code, events). OLTP systems lean normalised; analytics warehouses use denormalised star schemas.'
  ],
  followups: ['Design tables for a library or a college management system.', 'What is a star schema?', 'What are insert, update and delete anomalies?'],
  tags: ['database', 'design'],
  related: ['q-db-sql-vs-nosql', 'q-db-acid'],
  checked: '2026-12',
  sources: [
    { t: 'Database normalization — Wikipedia', u: 'https://en.wikipedia.org/wiki/Database_normalization', k: 'wiki' }
  ]
}, {
  id: 'q-db-acid',
  title: 'What are ACID properties? Explain with a bank transfer example.',
  topic: 'sql',
  level: 'easy',
  answer: [
    'A **transaction** groups operations into one unit. Transferring ₹5,000 from A to B is: debit A, credit B.',
    '- **Atomicity:** all or nothing. If the credit fails, the debit is rolled back — money never disappears.\n- **Consistency:** the transaction moves the database from one valid state to another; constraints (balance ≥ 0, foreign keys) hold afterwards.\n- **Isolation:** concurrent transactions do not see each other’s half-finished work; the result is as if they ran in some order (to the degree set by the isolation level).\n- **Durability:** once committed, the change survives crashes and power loss — usually guaranteed by a write-ahead log (WAL) flushed to disk before the commit is acknowledged.',
    '`BEGIN; UPDATE accounts SET bal = bal - 5000 WHERE id = \'A\' AND bal >= 5000; UPDATE accounts SET bal = bal + 5000 WHERE id = \'B\'; COMMIT;` — and check the first update actually changed one row before continuing.',
    '- Across microservices (wallet service and ledger service), a single ACID transaction is not available; use patterns such as the **saga** with compensating actions, the outbox pattern and idempotent operations.'
  ],
  followups: ['How does a write-ahead log provide durability?', 'How do you keep two microservices consistent without distributed transactions?'],
  tags: ['database', 'transactions'],
  related: ['q-db-isolation-levels', 'q-db-locking'],
  checked: '2026-12',
  sources: [
    { t: 'ACID — Wikipedia', u: 'https://en.wikipedia.org/wiki/ACID', k: 'wiki' },
    { t: 'Transactions tutorial — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/tutorial-transactions.html', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-db-isolation-levels',
  title: 'Explain transaction isolation levels and the anomalies they prevent (dirty read, non-repeatable read, phantom).',
  topic: 'sql',
  level: 'hard',
  answer: [
    '**Anomalies:**\n- **Dirty read:** reading another transaction’s uncommitted change (which may be rolled back).\n- **Non-repeatable read:** reading the same row twice in one transaction and getting different values because someone committed an update in between.\n- **Phantom read:** re-running a range query returns new rows inserted by another transaction.\n- **Lost update / write skew:** two transactions read, then both write based on stale data (e.g. two doctors both go off-call because each saw the other on call).',
    '**SQL standard levels:**\n- **Read Uncommitted:** allows dirty reads.\n- **Read Committed:** no dirty reads. Default in PostgreSQL, Oracle and SQL Server.\n- **Repeatable Read:** rows you read do not change during the transaction. Default in MySQL InnoDB. (PostgreSQL’s implementation, snapshot isolation, also prevents phantoms.)\n- **Serializable:** results equivalent to running transactions one at a time; prevents write skew. Expect serialization failures that the application must **retry**.',
    'Most modern databases implement these with **MVCC** (multi-version concurrency control): readers see a snapshot and do not block writers.',
    '- Practical fixes for lost updates at Read Committed: atomic updates (`SET qty = qty - 1 WHERE qty > 0`), `SELECT … FOR UPDATE`, or optimistic version checks.'
  ],
  followups: ['What is MVCC?', 'How would you prevent overselling the last item in stock?', 'What is write skew?'],
  tags: ['database', 'transactions', 'concurrency'],
  related: ['q-db-acid', 'q-db-locking'],
  checked: '2026-12',
  sources: [
    { t: 'Transaction Isolation — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/transaction-iso.html', k: 'docs' },
    { t: 'Isolation (database systems) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Isolation_(database_systems)', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-db-locking',
  title: 'Optimistic vs pessimistic locking — when would you use each?',
  topic: 'sql',
  level: 'medium',
  answer: [
    '**Pessimistic locking** assumes conflicts are likely: lock the row before working on it, e.g. `SELECT … FROM seats WHERE id = 7 FOR UPDATE;` inside a transaction. Others wait until you commit. Simple and safe for hot rows, but holds locks (keep transactions short) and can deadlock if rows are locked in different orders.',
    '**Optimistic locking** assumes conflicts are rare: add a `version` column; read it, and update with `UPDATE … SET …, version = version + 1 WHERE id = ? AND version = ?`. If zero rows are updated, someone else changed it — reload and retry or show an error. JPA/Hibernate supports this with `@Version`.',
    '**Choosing:**\n- Low contention, long user “think time” (editing a profile form) → optimistic.\n- High contention on a few rows (last seats in a flash sale, wallet balance) → pessimistic, or a single atomic conditional update like `UPDATE stock SET qty = qty - 1 WHERE id = ? AND qty > 0`.\n- Across services or caches → distributed locks (e.g. Redis with expiry) — use carefully, with fencing tokens.',
    '- `SELECT … FOR UPDATE SKIP LOCKED` is a neat way to build a job queue in PostgreSQL or MySQL 8.'
  ],
  followups: ['How does JPA’s @Version work?', 'How would you avoid deadlocks when locking two rows?', 'What does SKIP LOCKED do?'],
  tags: ['database', 'concurrency'],
  related: ['q-db-isolation-levels', 'q-sd-ticket-booking'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Explicit Locking — PostgreSQL documentation', u: 'https://www.postgresql.org/docs/current/explicit-locking.html', k: 'docs' },
    { t: 'Optimistic concurrency control — Wikipedia', u: 'https://en.wikipedia.org/wiki/Optimistic_concurrency_control', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-db-sql-vs-nosql',
  title: 'SQL vs NoSQL — how do you choose a database for a new service?',
  topic: 'sql',
  level: 'medium',
  answer: [
    '**Relational (SQL)** — PostgreSQL, MySQL: fixed schema, joins, strong ACID transactions, rich ad-hoc queries. Default choice for core business data: orders, payments, users, inventory.',
    '**NoSQL families:**\n- **Key-value** (Redis, DynamoDB): very fast lookups by key — caching, sessions, rate-limit counters.\n- **Document** (MongoDB): flexible JSON-like documents — catalogues with varying attributes, content.\n- **Wide-column** (Cassandra, HBase): huge write throughput, partitioned by key — time-series, chat messages, event logs.\n- **Graph** (Neo4j): relationship-heavy queries — social graphs, fraud rings.\n- **Search** (Elasticsearch/OpenSearch): full-text search and log analytics.',
    '**Decision questions:** Do I need multi-row transactions and joins? What are the main access patterns? Read/write volume and growth? Consistency needs? Team familiarity and operational cost?',
    'Many systems are **polyglot**: PostgreSQL as the source of truth, Redis for caching, Elasticsearch for search, a warehouse for analytics. Note that modern SQL databases scale further than people assume (read replicas, partitioning, JSONB), and many NoSQL databases now offer some transactions.'
  ],
  followups: ['Which database would you use for a chat app’s messages, and why?', 'How does DynamoDB partition data?'],
  tags: ['database', 'nosql', 'design'],
  related: ['q-db-normalisation', 'q-db-cap-theorem', 'q-db-sharding-replication'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'NoSQL — Wikipedia', u: 'https://en.wikipedia.org/wiki/NoSQL', k: 'wiki', unverified: true },
    { t: 'Relational database — Wikipedia', u: 'https://en.wikipedia.org/wiki/Relational_database', k: 'wiki' }
  ]
}, {
  id: 'q-db-cap-theorem',
  title: 'Explain the CAP theorem. Is your favourite database CP or AP?',
  topic: 'system-design',
  level: 'medium',
  answer: [
    'The **CAP theorem** says that when a **network partition** (P) splits a distributed data system, it must choose between **Consistency** (every read sees the latest write, or gets an error) and **Availability** (every request gets a non-error response, possibly stale). Partitions are unavoidable in real networks, so the practical choice is CP vs AP *during* a partition.',
    '- **CP examples:** systems built on consensus such as etcd and ZooKeeper; HBase; MongoDB with majority writes and reads. Some requests fail during a partition rather than return stale data.\n- **AP examples:** Cassandra and DynamoDB-style stores with eventual consistency — keep serving and reconcile later.\n- Many databases are tunable per request (Cassandra’s consistency levels, quorum reads and writes where R + W > N).',
    '**PACELC** extends it: if Partitioned, choose A or C; **Else**, choose Latency or Consistency. Even without failures, strong consistency costs latency (e.g. cross-region synchronous replication).',
    'Use-case framing works best: a bank balance or seat inventory needs consistency; a like counter or “last seen” status can be eventually consistent.'
  ],
  followups: ['What is eventual consistency?', 'What does a quorum mean, and why R + W > N?', 'Where would a single-node PostgreSQL fit in CAP?'],
  tags: ['distributed-systems', 'database'],
  related: ['q-db-sql-vs-nosql', 'q-sd-consistency-models'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'CAP theorem — Wikipedia', u: 'https://en.wikipedia.org/wiki/CAP_theorem', k: 'wiki', unverified: true },
    { t: 'PACELC theorem — Wikipedia', u: 'https://en.wikipedia.org/wiki/PACELC_design_principle', k: 'wiki' }
  ]
}, {
  id: 'q-db-sharding-replication',
  title: 'Replication vs sharding (partitioning) — how do you scale a database?',
  topic: 'sql',
  level: 'hard',
  answer: [
    '**Scale in steps:** optimise queries and indexes → vertical scaling (bigger machine) → caching → **read replicas** → **sharding**.',
    '**Replication** copies the same data to several nodes. Leader–follower: writes go to the leader, reads can go to followers. Benefits: read scaling and high availability (promote a follower if the leader fails). Asynchronous replication causes **replication lag** — a user may not see their own just-saved profile; fix by reading from the leader after writes (“read-your-writes”).',
    '**Sharding** splits data across nodes so each holds a subset — e.g. by `user_id`. It scales writes and storage. Strategies:\n- **Hash-based** (`hash(user_id) % N`, better with consistent hashing): even spread, but range queries hit all shards.\n- **Range-based** (by date or id range): good for range scans, risk of hot spots.\n- **Directory/lookup-based:** a mapping service decides placement; flexible but an extra component.',
    '**Costs of sharding:** cross-shard joins and transactions become hard, re-sharding moves data, hot keys (a celebrity account) can overload one shard, and operations get complex. Pick a shard key aligned with the main access pattern. Tools such as Vitess (MySQL) and Citus (PostgreSQL), or natively distributed databases, take on much of this work.'
  ],
  followups: ['How would you choose a shard key for an e-commerce orders table?', 'How do you re-shard without downtime?', 'What is replication lag and how do you handle it?'],
  tags: ['database', 'scalability', 'distributed-systems'],
  related: ['q-db-sql-vs-nosql', 'q-sd-distributed-cache', 'q-db-cap-theorem'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Shard (database architecture) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Shard_(database_architecture)', k: 'wiki', unverified: true },
    { t: 'Replication (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Replication_(computing)', k: 'wiki' }
  ]
});
