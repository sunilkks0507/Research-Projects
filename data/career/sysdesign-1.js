/* data/career/sysdesign-1.js — collection: sysdesign (primer: fundamentals and building blocks) */
window.SITE.sysdesign.push(
{
  id: 'sd-interview-framework',
  title: 'How to approach a system-design interview',
  category: 'fundamentals',
  summary: 'A repeatable 45-minute framework: clarify requirements, estimate scale, sketch the high-level design, go deep on two or three parts, then discuss bottlenecks and trade-offs.',
  body: [
    'A system-design (or “HLD”, high-level design) round is not a test of whether you know the “right” architecture. There is no single right answer. The interviewer wants to see how you turn a vague problem (“design WhatsApp”) into a reasonable design, how you reason about trade-offs, and whether you can communicate clearly while doing it.',
    '## A five-step framework (for a 45–60 minute round)',
    '- **1. Clarify requirements (5 min).** Functional: what must the system do? Non-functional: scale, latency, availability, consistency, durability. Ask “who are the users, how many, from where?”\n- **2. Estimate (3–5 min).** Back-of-envelope numbers: requests per second, storage per year, bandwidth. These decide whether you need sharding, caching or a CDN.\n- **3. High-level design (10 min).** Boxes and arrows: clients → load balancer → services → databases/caches/queues. Define the main APIs and the data model.\n- **4. Deep dive (15–20 min).** Pick the two or three hardest parts — often the interviewer will steer you — and go deep: schema, partition key, caching strategy, failure handling.\n- **5. Wrap up (5 min).** Bottlenecks, single points of failure, monitoring, what you would do with more time.',
    'Talk while you draw. Silence is the most common failure mode: the interviewer cannot give you credit for reasoning they cannot hear. Say things like “I am choosing Cassandra here because writes dominate and we can tolerate eventual consistency; if we needed transactions I would use PostgreSQL and shard it.”',
    '## What good answers show',
    '- **Trade-offs, not buzzwords.** Every choice costs something: a cache adds staleness, a queue adds latency and complexity, sharding makes joins hard.\n- **Numbers.** “50,000 writes per second is more than one PostgreSQL primary comfortably handles, so…” beats “we will scale it”.\n- **Failure thinking.** What happens when a node, a region, or a downstream service dies?\n- **Scope control.** Say what you are leaving out and why.',
    'Common expectations by level in Indian product companies: SDE-1 candidates may only get a low-level design (LLD) round — class diagrams for a parking lot or Splitwise. SDE-2 and above usually get at least one HLD round; senior and staff candidates are expected to drive the conversation, bring up operational concerns (deployments, monitoring, cost) and discuss alternatives without prompting.',
    'Practise by designing out loud with a timer, on a whiteboard or a simple drawing tool, and recording yourself. Use the case studies in this primer and compare your design with the trade-offs listed there.'
  ],
  example: 'Prompt: “Design a URL shortener.” Minute 0–5: confirm 100 million new links/month, 10:1 read:write, links never expire, custom aliases optional. Minute 5–8: 100M ÷ 30 days ÷ 86,400 s ≈ 40 writes/s, ≈ 400 reads/s average, maybe 4,000/s at peak; 100M × 500 bytes ≈ 50 GB/month, so roughly 600 GB/year. Minute 8–18: API (POST /links, GET /{code}), key generation, key-value store, cache, CDN. Minute 18–38: deep dive on unique short codes and cache hit rates. Minute 38–45: hot links, abuse, analytics pipeline, monitoring.',
  tags: ['interview', 'framework', 'hld'],
  related: ['sd-estimation', 'sd-url-shortener', 'checklist-system-design-round'],
  sources: [
    { t: 'The System Design Primer (GitHub)', u: 'https://github.com/donnemartin/system-design-primer', k: 'reference' },
    { t: 'Systems design — Wikipedia', u: 'https://en.wikipedia.org/wiki/Systems_design', unverified: true, k: 'wiki' }
  ],
  confidence: 'medium',
  checked: '2026-12'
},
{
  id: 'sd-estimation',
  title: 'Back-of-envelope estimation',
  category: 'fundamentals',
  summary: 'Quick, rounded arithmetic — users to requests per second, storage per year, bandwidth — that tells you which parts of a design actually need to scale.',
  body: [
    'A **back-of-the-envelope estimate** is a rough calculation done in your head or on a whiteboard to get the order of magnitude right. In system design you are not trying to be exact; you want to know whether something is 10, 1,000 or 100,000 per second, because each needs a very different design.',
    '## Handy numbers to memorise',
    '- 1 day ≈ 86,400 s ≈ **10⁵ seconds** (round up for easy maths).\n- 1 million requests/day ≈ **12 per second** on average.\n- Peak traffic is often **2–10×** the average (Indian consumer apps spike at evenings, sale days and cricket matches).\n- 1 KB × 1 million = 1 GB; 1 KB × 1 billion = 1 TB.\n- 2¹⁰ ≈ 1 thousand, 2²⁰ ≈ 1 million, 2³⁰ ≈ 1 billion, 2⁴⁰ ≈ 1 trillion.',
    '## The usual chain of reasoning',
    '- **Users → actions:** daily active users (DAU) × actions per user per day = actions per day.\n- **Actions → QPS:** actions per day ÷ 10⁵ = average queries per second; multiply by a peak factor.\n- **Read/write split:** most consumer systems are read-heavy (10:1 to 100:1), which points to caching and read replicas.\n- **Storage:** writes per day × bytes per record × days retained × replication factor (often 3).\n- **Bandwidth:** QPS × response size.',
    'Write requirements down before estimating. **Functional requirements** are features (“users can post a photo”). **Non-functional requirements** are qualities: latency (p99 under 200 ms), availability (99.9% = about 8.8 hours of downtime a year; 99.99% = about 53 minutes), durability, consistency and cost.',
    'State your assumptions out loud and round aggressively — 86,400 becomes 100,000, 2.6 million becomes 3 million. Interviewers care that you know a single PostgreSQL primary is comfortable at thousands, not millions, of writes per second, and that 1 PB does not fit on one machine.'
  ],
  example: 'A food-delivery app in India with 20 million DAU. Each user opens the app 3 times and makes ~20 API calls per session: 20M × 3 × 20 = 1.2 billion calls/day ÷ 10⁵ ≈ 12,000 requests/s on average; with a 5× dinner-time peak, design for ~60,000 requests/s. Orders: 2 million/day ≈ 20/s average, ~100/s peak — small for a database. Order records at 2 KB × 2M × 365 ≈ 1.5 TB/year, ×3 replicas ≈ 4.5 TB. Conclusion: reads (menus, restaurant lists) need heavy caching; the order database can stay relational.',
  tags: ['estimation', 'capacity-planning', 'interview'],
  related: ['sd-interview-framework', 'sd-latency-numbers', 'sd-big-o-at-scale'],
  sources: [
    { t: 'Back-of-the-envelope calculation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Back-of-the-envelope_calculation', unverified: true, k: 'wiki' },
    { t: 'High availability (nines table) — Wikipedia', u: 'https://en.wikipedia.org/wiki/High_availability', k: 'wiki' }
  ],
  checked: '2026-12'
},
{
  id: 'sd-latency-numbers',
  title: 'Latency numbers every engineer should know',
  category: 'fundamentals',
  summary: 'Memory is roughly 1,000× faster than an SSD read, and a datacentre round trip is far faster than a cross-continent one. These orders of magnitude drive caching and placement decisions.',
  body: [
    'A famous list of approximate latencies, popularised by Jeff Dean and Peter Norvig, gives intuition for where time goes in a system. Exact values vary by hardware generation; what matters is the **order of magnitude** and the ratios between them.',
    '## Approximate numbers (rounded)',
    '- CPU L1 cache reference: **~1 ns**\n- Main memory (RAM) reference: **~100 ns**\n- Compress 1 KB with a fast algorithm: **a few µs**\n- Read 4 KB randomly from an SSD: **~100 µs**\n- Round trip within the same datacentre: **~0.5 ms**\n- Read 1 MB sequentially from SSD: **~1 ms**\n- Disk (HDD) seek: **~10 ms**\n- Round trip Mumbai ↔ US East coast: **roughly 200 ms+**',
    '## What these numbers teach',
    '- **RAM beats disk by orders of magnitude.** That is why Redis/Memcached caches and in-memory indexes exist.\n- **Network hops add up.** A request that fans out to 10 services sequentially, each 5 ms, spends 50 ms just waiting. Parallelise calls or reduce hops.\n- **Distance is physics.** Light in fibre covers about 200 km per millisecond; no software trick beats that. Serve Indian users from Indian regions (Mumbai, Hyderabad, Delhi, Chennai) and push static content to CDN edges.\n- **Sequential beats random.** Logs, Kafka and LSM-tree databases are fast partly because they write sequentially.',
    'In interviews, use these numbers to justify decisions: “A cache hit costs well under a millisecond, a database query with a disk read can cost 5–10 ms, so a 90% hit rate cuts average read latency several-fold.”',
    'Also think in **percentiles**, not averages. p50 (median) tells you the typical request; p99 tells you what the slowest 1% of users suffer. When one page load makes 100 backend calls, almost every page load hits at least one p99-slow call — this is called tail latency amplification.'
  ],
  example: 'A product page needs: auth check (cache, 0.5 ms), product details (DB, 5 ms), price (service call in same DC, 2 ms), reviews (service, 8 ms), recommendations (ML service, 30 ms). Sequential: ≈ 45 ms. In parallel after auth: ≈ 0.5 + max(5, 2, 8, 30) ≈ 31 ms. Making recommendations load asynchronously after first paint brings the critical path to ≈ 9 ms of backend time — plus about 30–60 ms of network to a user in Bengaluru.',
  tags: ['latency', 'performance', 'fundamentals'],
  related: ['sd-caching', 'sd-cdn', 'sd-estimation'],
  sources: [
    { t: 'Latency numbers every programmer should know (gist)', u: 'https://gist.github.com/jboner/2841832', k: 'reference' },
    { t: 'Teach Yourself Programming in Ten Years — Peter Norvig', u: 'https://norvig.com/21-days.html', k: 'blog' }
  ],
  confidence: 'medium',
  checked: '2026-12'
},
{
  id: 'sd-big-o-at-scale',
  title: 'Big-O and complexity at scale',
  category: 'fundamentals',
  summary: 'Big-O notation describes how work grows with input size. At millions of users, the difference between O(n), O(n log n) and O(n²) is the difference between milliseconds and days.',
  viz: 'big-o-growth',
  body: [
    '**Big-O notation** describes how the number of steps an algorithm takes grows as its input size *n* grows, ignoring constant factors. O(1) means constant time regardless of size; O(n) means work grows in proportion to n; O(n²) means doubling the input quadruples the work.',
    '## Common classes, from best to worst',
    '- **O(1)** — hash-table lookup, array index. A Redis GET.\n- **O(log n)** — binary search, B-tree index lookup. A billion rows needs only ~30 comparisons.\n- **O(n)** — scanning a list once. A full table scan.\n- **O(n log n)** — efficient sorting (merge sort, Timsort).\n- **O(n²)** — comparing every pair, nested loops. Fine at n = 1,000; painful at n = 1,000,000.\n- **O(2ⁿ)** — trying every subset. Only feasible for tiny n (around 40 or less).',
    'In system design, Big-O shows up as **database indexes** (O(log n) lookup instead of O(n) scan), **data structure choice** in caches and rate limiters, and **fan-out** (a celebrity with 10 million followers makes “push to every follower” an O(followers) write).',
    'Constant factors matter too. An O(n) scan over data in RAM can beat an O(log n) lookup that has to hit the disk at every level. Big-O tells you how things *grow*; latency numbers tell you how big each step is.',
    'Use the visual below: move the *n* slider and switch the y-axis between linear and log scale to see how quickly O(n²) and O(2ⁿ) explode compared with O(log n).'
  ],
  example: 'Finding a user by phone number among 50 crore (500 million) rows. Without an index: a full scan of 500 million rows; at ~10 million rows/s that is about 50 seconds. With a B-tree index: about log₂(5×10⁸) ≈ 29 comparisons, and because each B-tree node holds hundreds of keys, only 3–4 page reads — a few milliseconds even from disk.',
  tags: ['big-o', 'algorithms', 'complexity'],
  related: ['sd-estimation', 'sd-sql-vs-nosql'],
  sources: [
    { t: 'Big O notation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Big_O_notation', unverified: true, k: 'wiki' },
    { t: 'Time complexity — Wikipedia', u: 'https://en.wikipedia.org/wiki/Time_complexity', unverified: true, k: 'wiki' }
  ],
  confidence: 'medium',
  checked: '2026-12'
},
{
  id: 'sd-scaling',
  title: 'Scaling: vertical vs horizontal',
  category: 'fundamentals',
  summary: 'Vertical scaling buys a bigger machine; horizontal scaling adds more machines. Most large systems scale stateless tiers horizontally and work hard to make state the only hard part.',
  body: [
    '**Vertical scaling (scale up)** means giving one server more CPU, RAM or faster disks. It is simple — no code changes — and today a single large cloud VM can have hundreds of cores and terabytes of RAM. But it has a ceiling, gets disproportionately expensive near the top, and the machine remains a single point of failure.',
    '**Horizontal scaling (scale out)** means adding more servers and spreading work across them, usually behind a load balancer. It can grow almost without limit and survives individual machine failures, but it brings distributed-systems problems: coordination, partial failures, consistency and more moving parts to operate.',
    '## The key trick: stateless services',
    '- A **stateless** service keeps no user data in its own memory between requests; sessions live in a shared store (Redis) or a signed token (JWT). Any instance can handle any request, so you can add or remove instances freely.\n- **Stateful** components — databases, caches, queues — are the hard part. Scale them with read replicas, caching, partitioning (sharding) and by choosing databases built to scale out.',
    '## A typical growth path',
    '- One server running app + database.\n- Separate database server; scale it up.\n- Several stateless app servers behind a load balancer; autoscaling.\n- Cache (Redis) and a CDN for static assets.\n- Database read replicas for read-heavy traffic.\n- Asynchronous work via queues.\n- Shard the database or move hot data to a horizontally scalable store.\n- Multiple regions for latency and disaster recovery.',
    'Do not over-engineer. Many successful products run for years on a few well-tuned machines. In interviews, show that you know when each step becomes necessary, based on your estimates.'
  ],
  example: 'An ed-tech app serves 3,000 requests/s at exam-result time. One 16-core app server handles ~800 requests/s at 70% CPU, so you need ≥ 4 instances; run 6 across two availability zones for headroom and failure tolerance. Autoscaling adds instances when average CPU exceeds 60%. The single PostgreSQL primary handles 300 writes/s easily; two read replicas absorb the 2,700 reads/s that miss the cache.',
  tags: ['scalability', 'stateless', 'autoscaling'],
  related: ['sd-load-balancers', 'sd-replication', 'sd-sharding'],
  sources: [
    { t: 'Scalability — Wikipedia', u: 'https://en.wikipedia.org/wiki/Scalability', unverified: true, k: 'wiki' },
    { t: 'The Twelve-Factor App: Processes', u: 'https://12factor.net/processes', k: 'reference' }
  ],
  checked: '2026-12'
},
{
  id: 'sd-load-balancers',
  title: 'Load balancers',
  category: 'building-blocks',
  summary: 'A load balancer spreads incoming requests across healthy servers, hides failures from users and lets you add capacity without changing clients.',
  viz: 'load-balancing',
  body: [
    'A **load balancer (LB)** sits between clients and a pool of servers. Clients connect to one address; the LB forwards each connection or request to one of the backends, checks their health, and stops sending traffic to failing ones.',
    '## Layer 4 vs layer 7',
    '- **L4 (transport layer)** balancers route TCP/UDP connections using IPs and ports, without reading the request. Very fast; good for any protocol.\n- **L7 (application layer)** balancers understand HTTP: they can route `/api/*` and `/images/*` to different pools, terminate TLS, add headers, do retries and rate limiting. Examples: Nginx, HAProxy, Envoy, cloud application load balancers.',
    '## Balancing algorithms',
    '- **Round robin** — each server in turn. Simple; assumes equal servers and requests.\n- **Weighted round robin** — bigger servers get more.\n- **Least connections / least outstanding requests** — send to the least busy; good when request costs vary.\n- **Hashing (IP or key)** — the same client or key goes to the same server (useful for caches; see consistent hashing).\n- **Power of two choices** — pick two servers at random and send to the less loaded; surprisingly effective.',
    '## Health checks and high availability',
    '- Active health checks poll an endpoint like `/healthz`; passive checks watch for errors.\n- The LB itself must not be a single point of failure: run a pair, or use a managed cloud LB, plus DNS-based or anycast distribution across regions.\n- **Sticky sessions** tie a user to one server; avoid them by keeping services stateless.',
    'Load balancing also happens at other layers: DNS returns different IPs for different users (GeoDNS), and inside a service mesh each client may balance across instances itself (client-side load balancing).'
  ],
  example: 'Three app servers each handle 1,000 requests/s. Traffic is 2,400 requests/s. With round robin each gets ~800/s (80% busy). If server B fails its health check, the LB removes it within a few seconds and A and C each get 1,200/s — over capacity — so autoscaling adds a server. With least-connections, a server slowed down by a long garbage-collection pause automatically receives fewer new requests.',
  tags: ['load-balancing', 'availability', 'networking'],
  related: ['sd-scaling', 'sd-consistent-hashing', 'sd-cdn'],
  sources: [
    { t: 'Load balancing (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Load_balancing_(computing)', unverified: true, k: 'wiki' },
    { t: 'What is load balancing? — Cloudflare', u: 'https://www.cloudflare.com/learning/performance/what-is-load-balancing/', unverified: true, k: 'reference' }
  ],
  confidence: 'medium',
  checked: '2026-12'
},
{
  id: 'sd-caching',
  title: 'Caching',
  category: 'building-blocks',
  summary: 'A cache keeps a copy of frequently used data in a faster place. It is the cheapest way to cut latency and load — at the cost of possibly serving stale data.',
  viz: 'lru-cache',
  body: [
    'A **cache** stores the results of expensive work (a database query, an API call, a rendered page) so the next request can be answered faster. Caches exist at every level: the browser, the CDN, the API gateway, the application’s memory, a shared cache like Redis or Memcached, and the database’s own buffer pool.',
    '## Caching strategies',
    '- **Cache-aside (lazy loading):** the app checks the cache; on a miss it reads the database and writes the result into the cache. Most common.\n- **Read-through:** the cache itself loads from the database on a miss.\n- **Write-through:** writes go to the cache and the database together; reads are always fresh but writes are slower.\n- **Write-back (write-behind):** writes go to the cache and are flushed to the database later; fast but risks data loss.\n- **Write-around:** writes skip the cache; good when written data is rarely re-read.',
    '## Eviction and expiry',
    '- **TTL (time to live)** — each entry expires after, say, 60 seconds. Simple way to bound staleness.\n- **LRU (least recently used)** evicts the item not used for the longest time; **LFU** evicts the least frequently used. Try the visual below.',
    '## Classic problems',
    '- **Invalidation:** when data changes, delete or update the cached copy. “There are only two hard things in computer science: cache invalidation and naming things.”\n- **Thundering herd / cache stampede:** a hot key expires and thousands of requests hit the database at once. Fix with request coalescing, locks, or refreshing slightly before expiry.\n- **Hot keys:** one key gets a huge share of traffic (a viral post); replicate it or add a small in-process cache.\n- **Consistency:** caches make data eventually consistent; never cache things that must be exact (like a wallet balance used for a debit decision) without care.',
    'Measure **hit rate**. A 95% hit rate means only 1 in 20 requests reaches the database — a 20× reduction in database load.'
  ],
  example: 'A product catalogue gets 50,000 reads/s. A Redis cluster answers in ~1 ms; PostgreSQL in ~10 ms. With a 95% hit rate, the database sees 2,500 reads/s instead of 50,000, and average latency ≈ 0.95 × 1 + 0.05 × 10 ≈ 1.5 ms. If prices change, the price service deletes the `product:{id}` key on update so the next read reloads fresh data; a 5-minute TTL caps staleness if a delete is ever missed.',
  tags: ['caching', 'redis', 'performance'],
  related: ['sd-cdn', 'sd-distributed-cache', 'sd-latency-numbers'],
  sources: [
    { t: 'Cache (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cache_(computing)', unverified: true, k: 'wiki' },
    { t: 'Redis documentation', u: 'https://redis.io/docs/latest/', unverified: true, k: 'docs' }
  ],
  confidence: 'medium',
  checked: '2026-12'
},
{
  id: 'sd-cdn',
  title: 'Content delivery networks (CDNs)',
  category: 'building-blocks',
  summary: 'A CDN is a network of servers around the world (and around India) that cache content close to users, cutting latency and absorbing traffic spikes and attacks.',
  viz: 'dns-resolution',
  body: [
    'A **content delivery network** places **edge servers** (points of presence, PoPs) in many cities. When a user in Patna requests an image, it is served from a nearby edge rather than from your origin server in Mumbai or Virginia. Large CDNs have PoPs in multiple Indian cities.',
    '## How a request reaches the edge',
    '- The CDN gives your domain a DNS entry (often via a CNAME). Its DNS or **anycast** routing sends each user to a nearby edge.\n- On a **cache hit** the edge replies immediately. On a **miss** it fetches from the origin (or a regional mid-tier cache), stores it, then replies.\n- HTTP headers like `Cache-Control: max-age=31536000, immutable` tell the edge and browser how long to keep a file.',
    '## What to put on a CDN',
    '- **Static assets**: JS, CSS, fonts, images — use content-hashed filenames (`app.3f9a.js`) so you can cache them “forever” and simply change the name on deploy.\n- **Media**: video segments for streaming, downloads, app updates.\n- **Cacheable API responses**: public, rarely changing data with short TTLs.\n- **Dynamic acceleration**: even uncacheable requests benefit from TLS termination at the edge and optimised routes back to origin.',
    '## Extra benefits',
    '- **Offload:** the origin sees only misses — often under 5–10% of requests.\n- **DDoS protection and WAF:** the CDN’s huge capacity absorbs attacks.\n- **Edge compute:** small functions at the edge for redirects, A/B tests, auth checks.',
    '**Invalidation** (purging) is the main pain: purges take time to propagate, so prefer versioned URLs over purging.'
  ],
  example: 'A news site serves 2 TB of images per day. With a 92% CDN hit rate, the origin serves only 160 GB/day. A Delhi user’s image arrives from a Delhi edge in ~20 ms instead of ~150 ms from a US origin. On election-results day traffic triples, but the edges absorb nearly all of it.',
  tags: ['cdn', 'caching', 'latency'],
  related: ['sd-caching', 'sd-video-streaming', 'sd-latency-numbers'],
  sources: [
    { t: 'Content delivery network — Wikipedia', u: 'https://en.wikipedia.org/wiki/Content_delivery_network', unverified: true, k: 'wiki' },
    { t: 'What is a CDN? — Cloudflare', u: 'https://www.cloudflare.com/learning/cdn/what-is-a-cdn/', unverified: true, k: 'reference' },
    { t: 'RFC 8246: HTTP Immutable Responses', u: 'https://www.rfc-editor.org/rfc/rfc8246', k: 'reference' },
    { t: 'HTTP caching — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching', unverified: true, k: 'docs' }
  ],
  checked: '2026-12'
},
{
  id: 'sd-sql-vs-nosql',
  title: 'Databases: SQL vs NoSQL',
  category: 'building-blocks',
  summary: 'Relational (SQL) databases give you joins, transactions and a flexible query language; NoSQL stores trade some of that for easy horizontal scaling and specific access patterns. Choose by access pattern, not fashion.',
  viz: 'btree-index',
  body: [
    'A **relational database** (PostgreSQL, MySQL, Oracle, SQL Server) stores data in tables with a fixed schema and uses **SQL** to query it. It supports **ACID transactions** (atomicity, consistency, isolation, durability), joins across tables, secondary indexes (usually B-trees) and strong consistency. It is the right default for most business data: users, orders, payments, inventory.',
    '**NoSQL** is an umbrella term for databases that are not relational. The main families:',
    '- **Key-value** (Redis, DynamoDB): get/put by key. Extremely fast and scalable; little querying power.\n- **Document** (MongoDB, Couchbase): JSON-like documents; flexible schema; good when you read whole objects.\n- **Wide-column** (Cassandra, HBase, ScyllaDB): rows partitioned by key with sorted columns; huge write throughput; great for time-series and messages.\n- **Graph** (Neo4j): nodes and edges; good for relationship queries (friends of friends, fraud rings).\n- **Search engines** (Elasticsearch/OpenSearch): inverted indexes for full-text search.',
    '## How to choose',
    '- Need multi-row transactions, complex queries, reporting? → **SQL**.\n- Known, simple access pattern (by user id, by chat id + time) at very high write volume? → **wide-column or key-value**.\n- Flexible, nested data read as a unit? → **document**.\n- Text search, filters and ranking? → **search engine**, fed from the primary database.\n- It is normal to use several (“polyglot persistence”), with one source of truth.',
    'Myths to avoid: SQL databases *can* scale (read replicas, partitioning, sharding tools like Vitess or Citus, distributed SQL such as CockroachDB, YugabyteDB, Spanner or TiDB). NoSQL is not automatically faster — it is faster *for the access pattern it was modelled for*. Many NoSQL systems now offer transactions too.',
    'Model NoSQL tables around queries: in Cassandra you often store the same data twice in two tables because each table can be queried efficiently only by its partition key.'
  ],
  example: 'A chat app stores 5 billion messages a day. Query: “last 50 messages in chat X”. Cassandra table `messages_by_chat` with partition key `chat_id` and clustering key `message_time DESC` serves this with a single-partition read, and spreads writes across hundreds of nodes. User accounts, payments and subscriptions (thousands of writes/s, need transactions) stay in PostgreSQL.',
  tags: ['databases', 'sql', 'nosql'],
  related: ['sd-replication', 'sd-sharding', 'sd-cap-pacelc'],
  sources: [
    { t: 'Relational database — Wikipedia', u: 'https://en.wikipedia.org/wiki/Relational_database', unverified: true, k: 'wiki' },
    { t: 'NoSQL — Wikipedia', u: 'https://en.wikipedia.org/wiki/NoSQL', k: 'wiki' },
    { t: 'Relational vs NoSQL data — Microsoft Learn', u: 'https://learn.microsoft.com/dotnet/architecture/cloud-native/relational-vs-nosql-data', k: 'docs' },
    { t: 'ACID — Wikipedia', u: 'https://en.wikipedia.org/wiki/ACID', unverified: true, k: 'wiki' }
  ],
  checked: '2026-12'
},
{
  id: 'sd-replication',
  title: 'Replication',
  category: 'building-blocks',
  summary: 'Replication keeps copies of the same data on several machines for availability, durability and read scaling. The design question is how copies stay in sync — and what happens when they don’t.',
  viz: 'raft-election',
  body: [
    '**Replication** means storing the same data on multiple nodes. Benefits: the system survives a node failure (availability), data survives a disk failure (durability), and reads can be spread across copies (read scaling) or served from a nearby region (latency).',
    '## Three main topologies',
    '- **Single-leader (primary–replica):** all writes go to one leader, which streams changes to followers. Reads can go to followers. Used by PostgreSQL, MySQL, MongoDB replica sets. Simple and common.\n- **Multi-leader:** several nodes accept writes (often one per region) and sync with each other. Lower write latency across regions, but **write conflicts** must be resolved.\n- **Leaderless:** clients write to several replicas and read from several (Dynamo-style: Cassandra, Riak). Uses **quorums**: with N replicas, write to W and read from R; if W + R > N, a read overlaps at least one up-to-date copy.',
    '## Synchronous vs asynchronous',
    '- **Synchronous:** the leader waits for followers to confirm before acknowledging. No data loss if the leader dies, but slower, and a slow follower blocks writes.\n- **Asynchronous:** the leader acknowledges immediately. Fast, but recent writes can be lost on failover, and followers lag (**replication lag**) — a user may not see their own update if their next read hits a lagging replica.\n- **Semi-synchronous:** wait for at least one follower. A common compromise.',
    '## Failover',
    '- When a leader dies, a new one must be chosen. Consensus algorithms such as **Raft** and Paxos let a group agree on a leader safely, avoiding “split brain” (two leaders). Try the Raft visual below.\n- Typical fixes for replication lag: read-your-own-writes (route a user’s reads to the leader for a few seconds after they write), monotonic reads (stick a user to one replica).'
  ],
  example: 'PostgreSQL with one primary in Mumbai AZ-1 and two replicas (AZ-2 sync, AZ-3 async). Writes: 2,000/s, all to the primary; each commit waits ~1 ms for the AZ-2 replica. Reads: 18,000/s, spread across the two replicas. If the primary fails, the AZ-2 replica — guaranteed to have every committed write — is promoted within ~30 seconds. Cassandra alternative: N = 3, W = 2, R = 2 → W + R = 4 > 3, so reads see the latest acknowledged write and any one node can be down.',
  tags: ['replication', 'availability', 'consensus'],
  related: ['sd-sharding', 'sd-cap-pacelc', 'sd-consistency-patterns'],
  sources: [
    { t: 'Replication (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Replication_(computing)', unverified: true, k: 'wiki' },
    { t: 'Raft consensus algorithm', u: 'https://raft.github.io/', k: 'reference' },
    { t: 'PostgreSQL: High Availability, Load Balancing, and Replication', u: 'https://www.postgresql.org/docs/current/high-availability.html', unverified: true, k: 'docs' }
  ],
  checked: '2026-12'
},
{
  id: 'sd-sharding',
  title: 'Sharding and partitioning',
  category: 'building-blocks',
  summary: 'Sharding splits one big dataset across many machines so that each holds only part of it. The choice of shard key decides whether load spreads evenly — and which queries become hard.',
  viz: 'hashing',
  body: [
    '**Partitioning** splits data into pieces; **sharding** usually means putting those pieces on different servers. You shard when data or write traffic no longer fits on one machine, even after vertical scaling, caching and read replicas. Each shard is usually also replicated.',
    '## Ways to split',
    '- **Range partitioning:** by key ranges (user ids 1–1M on shard A, 1M–2M on shard B; or by date). Good for range scans; risk of **hot spots** (all new users or today’s data hit one shard).\n- **Hash partitioning:** shard = hash(key) mod N. Spreads load evenly; range queries must hit every shard. Changing N reshuffles almost everything — **consistent hashing** fixes this.\n- **Directory / lookup-based:** a lookup service maps each key (or tenant) to a shard. Flexible, but the directory must be fast and highly available.\n- **Geographic:** Indian users’ data in India, EU users in the EU — also helps with data-residency laws.',
    '## Choosing a shard key',
    '- High cardinality (many distinct values) and even access.\n- Matches your main query: if you always fetch by `user_id`, shard by `user_id` so a request touches one shard.\n- Avoid monotonically increasing keys (timestamps, auto-increment ids) with range sharding.',
    '## What gets harder',
    '- **Cross-shard queries and joins** — scatter-gather to all shards, or denormalise.\n- **Cross-shard transactions** — need two-phase commit or sagas; design to avoid them.\n- **Rebalancing** when adding shards; **hot keys** like a celebrity account.\n- **Unique ids** — use Snowflake-style ids or UUIDs instead of per-database auto-increment.',
    'Tools: Vitess (MySQL), Citus (PostgreSQL), MongoDB sharded clusters, and distributed databases (Cassandra, DynamoDB, CockroachDB, Spanner) that partition automatically.'
  ],
  example: '40 crore (400 million) users × 5 KB profile + activity ≈ 2 TB, plus 20,000 writes/s at peak — too much for one primary to handle comfortably. Shard by hash(user_id) into 64 logical shards placed on 8 physical database clusters (8 shards each). Each cluster sees ~2,500 writes/s and ~250 GB. To grow, move some logical shards to new clusters — no rehashing of keys needed.',
  tags: ['sharding', 'partitioning', 'databases'],
  related: ['sd-consistent-hashing', 'sd-replication', 'sd-sql-vs-nosql'],
  sources: [
    { t: 'Shard (database architecture) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Shard_(database_architecture)', k: 'wiki' },
    { t: 'Partition (database) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Partition_(database)', unverified: true, k: 'wiki' },
    { t: 'Vitess', u: 'https://vitess.io/', k: 'docs' }
  ],
  checked: '2026-12'
},
{
  id: 'sd-consistent-hashing',
  title: 'Consistent hashing',
  category: 'building-blocks',
  summary: 'Consistent hashing places servers and keys on a ring so that adding or removing a server moves only about 1/N of the keys, instead of nearly all of them.',
  viz: 'consistent-hashing',
  body: [
    'With simple hash partitioning, a key goes to server `hash(key) mod N`. If N changes from 4 to 5, roughly 80% of keys map to a different server — a disaster for a cache (mass misses) or a database (mass data movement).',
    '**Consistent hashing**, described by Karger and colleagues in 1997, fixes this. Imagine the hash space as a **ring** (0 to 2³²−1, wrapping around). Each server is hashed to one or more points on the ring. Each key is hashed onto the ring and belongs to the **first server clockwise** from it.',
    '## Why it helps',
    '- Adding a server takes over only the keys between it and its predecessor — about **1/N** of all keys.\n- Removing a server hands its keys to the next server clockwise; everything else stays put.',
    '## Virtual nodes',
    '- With few servers, random positions make arcs uneven, so one server can get much more load.\n- Fix: give each physical server many **virtual nodes** (say 100–200 points on the ring). Load evens out, and when a server leaves its keys spread across many others rather than dumping on one neighbour.\n- Weighted capacity: a bigger server gets more virtual nodes.',
    '## Where it is used',
    '- Distributed caches (client libraries for Memcached), Amazon’s **Dynamo** design and Cassandra, CDNs, load balancers that need key affinity, and sharded message brokers.\n- **Replication on the ring:** store each key on the next R distinct servers clockwise.',
    'Alternatives with similar goals include **rendezvous (highest-random-weight) hashing** and **jump consistent hash**. Try adding and removing nodes in the visual to see how few keys move.'
  ],
  example: '10 cache servers hold 10 million keys. Adding an 11th server: with `mod N`, about 10/11 ≈ 91% of keys move (≈ 9.1 million misses hitting the database). With consistent hashing and virtual nodes, about 1/11 ≈ 9% move (≈ 0.9 million), spread evenly across the 10 old servers.',
  tags: ['hashing', 'distributed-systems', 'partitioning'],
  related: ['sd-sharding', 'sd-distributed-cache', 'sd-load-balancers'],
  sources: [
    { t: 'Consistent Hashing and Random Trees (Karger et al., STOC 1997)', u: 'https://cs.brown.edu/courses/csci2950-u/f09/papers/chash97stoc.pdf', k: 'paper' },
    { t: 'Consistent hashing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Consistent_hashing', k: 'wiki' },
    { t: 'Rendezvous hashing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Rendezvous_hashing', unverified: true, k: 'wiki' }
  ],
  checked: '2026-12'
},
{
  id: 'sd-cap-pacelc',
  title: 'CAP theorem and PACELC',
  category: 'fundamentals',
  summary: 'When a network partition splits a distributed system, it must choose between consistency and availability (CAP). PACELC adds that even without partitions, there is a trade-off between latency and consistency.',
  viz: 'cap-theorem',
  body: [
    'The **CAP theorem**, conjectured by Eric Brewer in 2000 and proved by Seth Gilbert and Nancy Lynch in 2002, concerns three properties of a replicated data store:',
    '- **Consistency (C):** every read sees the most recent write (linearisability) — as if there were a single copy.\n- **Availability (A):** every request to a non-failed node gets a non-error response.\n- **Partition tolerance (P):** the system keeps working even if the network drops or delays messages between nodes.',
    'Networks *do* partition, so P is not optional. The real choice is: **during a partition, do you refuse some requests to stay consistent (CP), or answer them all and risk returning stale or conflicting data (AP)?** The “pick 2 of 3” slogan is misleading — when there is no partition, you can have both C and A.',
    '## PACELC',
    'Daniel Abadi’s **PACELC** formulation extends CAP: *if there is a Partition, choose Availability or Consistency; Else (normal operation), choose Latency or Consistency.* Keeping replicas strongly consistent requires coordination (waiting for other nodes), which costs latency even on a good day.',
    '- **PC/EC** — e.g. systems built on consensus such as Spanner, etcd/ZooKeeper, HBase-like designs: consistent always, pay in latency/availability.\n- **PA/EL** — Dynamo-style stores such as Cassandra (in default settings) and DynamoDB’s eventually consistent reads: fast and available, eventually consistent.\n- Many systems are **tunable** per request (Cassandra consistency levels, DynamoDB strongly consistent reads, MongoDB read/write concerns).',
    'In interviews, apply it per feature, not per company: a payment ledger needs CP behaviour (better to refuse than double-spend), while a like counter or “last seen” status can be AP.'
  ],
  example: 'A cart service replicated across Mumbai and Hyderabad regions loses the link between them for 2 minutes. AP choice: both regions keep accepting cart updates; afterwards, carts are merged (union of items) — a user might see a removed item reappear. CP choice: the region without a majority rejects writes for 2 minutes; users there see errors. For carts, AP is usually fine; for the wallet debit at checkout, CP is required.',
  tags: ['cap', 'pacelc', 'consistency', 'distributed-systems'],
  related: ['sd-consistency-patterns', 'sd-replication', 'sd-payment-system'],
  sources: [
    { t: 'CAP theorem — Wikipedia', u: 'https://en.wikipedia.org/wiki/CAP_theorem', k: 'wiki' },
    { t: 'PACELC — Wikipedia', u: 'https://en.wikipedia.org/wiki/PACELC_theorem', k: 'wiki' }
  ],
  checked: '2026-12'
},
{
  id: 'sd-message-queues',
  title: 'Message queues and event streaming',
  category: 'building-blocks',
  summary: 'Queues and logs decouple producers from consumers: work is accepted fast, processed asynchronously, buffered during spikes and retried on failure.',
  body: [
    'A **message queue** lets one service (the producer) hand off work to another (the consumer) without waiting for it. The producer writes a message and moves on; consumers read and process messages at their own pace. This decouples services in time and in load.',
    '## Two styles',
    '- **Work queues** (RabbitMQ, Amazon SQS, ActiveMQ): each message is delivered to one consumer and deleted once acknowledged. Great for background jobs — sending emails, generating PDFs, resizing images.\n- **Event logs / streams** (Apache Kafka, Pulsar, Kinesis): messages are appended to a durable, ordered log split into **partitions**. Consumers track their own offset, many independent **consumer groups** can read the same events, and events can be replayed. Great for event-driven architectures, analytics pipelines, change data capture.',
    '## Delivery guarantees',
    '- **At-most-once:** may lose messages, never duplicates.\n- **At-least-once:** never loses, may duplicate — the usual default. Consumers must be **idempotent** (processing a message twice has the same effect as once).\n- **Exactly-once:** possible within limited scopes (e.g. Kafka transactions inside Kafka), but end-to-end it is usually built as at-least-once + idempotency.',
    '## Things to design for',
    '- **Ordering:** Kafka guarantees order only within a partition, so partition by the key whose order matters (order_id, user_id).\n- **Back-pressure and lag:** monitor consumer lag; autoscale consumers.\n- **Retries and dead-letter queues (DLQ):** after N failed attempts, park the message for inspection instead of blocking the queue.\n- **Poison messages, schema evolution** (use a schema registry), and **retention**.\n- **Pub/sub:** one event (OrderPlaced) fans out to many subscribers (inventory, notifications, analytics).',
    'Queues add latency, operational cost and eventual consistency. Use them when work can be asynchronous, when you need to absorb spikes, or when several systems react to the same event.'
  ],
  example: 'A flash sale produces 50,000 orders in 10 minutes (~83/s), but the invoice service can generate only 30 PDFs/s. The order service publishes OrderPlaced events to Kafka (12 partitions keyed by order_id) and returns in 20 ms. Invoice consumers drain the backlog over ~28 minutes; the notification and analytics services consume the same events independently. A malformed event fails 5 times and lands in the DLQ instead of blocking its partition.',
  tags: ['queues', 'kafka', 'async', 'event-driven'],
  related: ['sd-idempotency', 'sd-notification-service', 'sd-microservices-vs-monolith'],
  sources: [
    { t: 'Message queue — Wikipedia', u: 'https://en.wikipedia.org/wiki/Message_queue', unverified: true, k: 'wiki' },
    { t: 'Apache Kafka documentation', u: 'https://kafka.apache.org/documentation/', unverified: true, k: 'docs' },
    { t: 'Publish–subscribe pattern — Wikipedia', u: 'https://en.wikipedia.org/wiki/Publish%E2%80%93subscribe_pattern', unverified: true, k: 'wiki' }
  ],
  confidence: 'medium',
  checked: '2026-12'
},
{
  id: 'sd-rate-limiting',
  title: 'Rate limiting',
  category: 'patterns',
  summary: 'Rate limiting caps how many requests a client can make in a time window, protecting services from overload, abuse and runaway costs. Token bucket is the most common algorithm.',
  viz: 'token-bucket',
  body: [
    '**Rate limiting** restricts how often a user, API key, IP address or service can call an endpoint — for example 100 requests per minute per user, or 5 OTP requests per hour per phone number. Over-limit requests are rejected (HTTP **429 Too Many Requests**, defined in RFC 6585), delayed or queued.',
    '## Why',
    '- Protect backends from overload and noisy neighbours.\n- Stop abuse: brute-force logins, OTP/SMS bombing, scraping.\n- Enforce plans (free tier vs paid tier) and control costs of paid downstream APIs.',
    '## Algorithms',
    '- **Token bucket:** a bucket holds up to *capacity* tokens and refills at *r* tokens per second; each request takes a token or is rejected. Allows short bursts up to capacity while enforcing the long-run average rate. Try it in the visual below.\n- **Leaky bucket:** requests enter a queue that drains at a constant rate; smooths output traffic.\n- **Fixed window counter:** count requests per calendar minute. Simple, but allows up to 2× bursts at window boundaries.\n- **Sliding window log:** store timestamps of recent requests; exact but memory-heavy.\n- **Sliding window counter:** weighted mix of the current and previous window counts; a good approximation with little memory.',
    '## Where to enforce',
    '- At the edge (CDN/WAF, API gateway) for coarse IP limits; in the service for per-user business limits.\n- In a distributed system, counters usually live in Redis (atomic INCR or a Lua script) so all instances share them; local in-memory limits are faster but approximate.',
    'Return helpful headers (remaining quota and `Retry-After`), and make clients back off with exponential backoff plus jitter instead of retrying immediately. See the rate-limiter case study for a full design.'
  ],
  example: 'OTP endpoint: token bucket per phone number with capacity 3 and refill rate 1 token per 10 minutes. A user can request 3 OTPs quickly (a burst), then only one more every 10 minutes. A bot hammering 1,000 numbers is separately capped by an IP bucket of capacity 20, refilling 1/s. At ₹0.20 per SMS, blocking 1 million abusive requests a day saves about ₹2 lakh a day.',
  tags: ['rate-limiting', 'token-bucket', 'api'],
  related: ['sd-rate-limiter-design', 'sd-api-design', 'sd-big-o-at-scale'],
  sources: [
    { t: 'Rate limiting — Wikipedia', u: 'https://en.wikipedia.org/wiki/Rate_limiting', unverified: true, k: 'wiki' },
    { t: 'Token bucket — Wikipedia', u: 'https://en.wikipedia.org/wiki/Token_bucket', unverified: true, k: 'wiki' },
    { t: 'RFC 6585: Additional HTTP Status Codes (429)', u: 'https://www.rfc-editor.org/rfc/rfc6585', k: 'reference' }
  ],
  checked: '2026-12'
},
{
  id: 'sd-api-design',
  title: 'API design: REST, gRPC and GraphQL',
  category: 'patterns',
  summary: 'REST over HTTP/JSON is the default for public APIs; gRPC is efficient for internal service-to-service calls; GraphQL lets clients ask for exactly the data a screen needs. Good APIs are consistent, versioned and safe to retry.',
  body: [
    'An **API** (application programming interface) is the contract between a client and a service. In interviews, defining the main APIs early makes the rest of the design concrete.',
    '## REST',
    '- **Resources** with URLs (`/users/42/orders`) and HTTP methods: GET (read), POST (create), PUT (replace), PATCH (partial update), DELETE.\n- Status codes carry meaning: 200 OK, 201 Created, 400 Bad Request, 401/403 auth errors, 404 Not Found, 409 Conflict, 429 Too Many Requests, 5xx server errors.\n- Human-readable JSON, cacheable GETs, works everywhere. Document it with **OpenAPI**.',
    '## gRPC',
    '- Remote procedure calls defined in **Protocol Buffers**; binary encoding over HTTP/2; generated clients in many languages.\n- Smaller payloads, streaming in both directions, strict contracts — popular for internal microservice calls. Harder to call directly from browsers and to debug with curl.',
    '## GraphQL',
    '- One endpoint; the client sends a query describing exactly which fields it wants, avoiding over-fetching and many round trips.\n- Great for varied frontends (web, Android, iOS) on the same data. Costs: caching is harder, and expensive queries need depth/complexity limits.',
    '## Design habits that matter',
    '- **Pagination** for lists: cursor-based (`?after=abc&limit=20`) is stable under inserts; offset is simpler but slow and shifty at depth.\n- **Versioning** (`/v1/`) and backward-compatible changes (add fields, never repurpose them).\n- **Idempotency keys** for POSTs that create money movements or orders.\n- Consistent naming, error format, timestamps in UTC ISO-8601, and **rate limits**.\n- Authentication (OAuth 2.0 / tokens) and authorisation checks on every resource — broken object-level authorisation is a top API vulnerability.'
  ],
  example: 'Ride-hailing APIs: `POST /v1/rides` with body {pickup, drop, vehicleType} and header `Idempotency-Key: 7f1c…` returns 201 {rideId, fareEstimate: 245, currency: "INR"}. `GET /v1/rides/{rideId}` returns status. Internally, the ride service calls the pricing service over gRPC: `GetFare(FareRequest) returns (FareResponse)` — around 200 bytes on the wire versus ~1 KB of JSON. The driver app gets live location over a WebSocket or gRPC stream.',
  tags: ['api', 'rest', 'grpc', 'graphql'],
  related: ['sd-idempotency', 'sd-rate-limiting', 'sd-microservices-vs-monolith'],
  sources: [
    { t: 'REST — Wikipedia', u: 'https://en.wikipedia.org/wiki/REST', unverified: true, k: 'wiki' },
    { t: 'Introduction to gRPC', u: 'https://grpc.io/docs/what-is-grpc/introduction/', k: 'docs' },
    { t: 'Learn GraphQL', u: 'https://graphql.org/learn/', k: 'docs' }
  ],
  checked: '2026-12'
}
);
