/* data/career/questions-system-design.js — collection: questions (system design interview questions with answer outlines) */
window.SITE.questions.push({
  id: 'q-sd-approach',
  title: 'How do you approach a 45-minute system design interview?',
  topic: 'system-design',
  level: 'medium',
  answer: [
    'Interviewers grade the **process** as much as the final diagram. A reliable structure:',
    '- **1. Clarify requirements (5 min):** functional (what users do) and non-functional (scale, latency, availability, consistency, cost). Ask: daily active users? read/write ratio? global or India-only? Write the agreed scope down.\n- **2. Estimate (3–5 min):** back-of-the-envelope numbers — requests per second (1 million requests/day ≈ 12 per second on average; plan for peaks several times higher), storage per year, bandwidth. These justify later choices.\n- **3. API and data model:** key endpoints (`POST /orders`) and main entities/tables.\n- **4. High-level design:** clients → CDN → load balancer → stateless services → cache → databases → queues → async workers. Walk one request end to end.\n- **5. Deep dive (15–20 min):** the hardest parts — sharding, hot keys, consistency, failure handling — usually where the interviewer steers.\n- **6. Wrap up:** bottlenecks, single points of failure, monitoring and alerting, trade-offs you made and what you would change at 10× scale.',
    'Habits that score well: state trade-offs explicitly (“I choose eventual consistency for the feed because…”), drive the conversation, and keep numbers rough but reasonable.'
  ],
  followups: ['Estimate the storage needed for 1 crore users uploading 2 photos a day.', 'What non-functional requirements do you always ask about?'],
  tags: ['system-design', 'interview-approach'],
  related: ['q-sd-scaling-basics', 'q-sd-url-shortener'],
  sources: [
    { t: 'Back-of-the-envelope calculation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Back-of-the-envelope_calculation', k: 'wiki', unverified: true },
    { t: 'Scalability — Wikipedia', u: 'https://en.wikipedia.org/wiki/Scalability', k: 'wiki', unverified: true }
  ],
  confidence: 'medium',
  checked: '2026-12'
}, {
  id: 'q-sd-scaling-basics',
  title: 'Your app’s traffic grows 100×. How do you scale it? Vertical vs horizontal scaling and stateless services.',
  topic: 'system-design',
  level: 'easy',
  answer: [
    '- **Vertical scaling (scale up):** a bigger machine. Simple, no code change, but has a ceiling, gets expensive, and remains a single point of failure.\n- **Horizontal scaling (scale out):** more machines behind a load balancer. Near-unlimited and fault-tolerant, but requires design changes.',
    '**Typical path:**\n- Make app servers **stateless** — move sessions to Redis or use tokens, store uploads in object storage (S3) — so any server can handle any request and autoscaling works.\n- Put a **CDN** in front for static assets and cacheable pages.\n- Add a **cache** (Redis) for hot reads.\n- Database: tune queries and indexes, add **read replicas**, then **shard** when writes or data size outgrow one primary.\n- Move slow work (emails, image processing, reports) to **message queues** and background workers.\n- Split into services along clear domain boundaries only when team size or scaling needs justify it.\n- Add **observability** and load testing to find the next bottleneck before users do.',
    'Always say what you would measure first — scaling the wrong component wastes money.'
  ],
  followups: ['What makes a service stateless?', 'How does autoscaling decide when to add servers?', 'Where is the bottleneck usually first?'],
  tags: ['system-design', 'scalability'],
  related: ['q-net-load-balancer', 'q-sd-caching-strategies', 'q-db-sharding-replication'],
  sources: [
    { t: 'Scalability — Wikipedia', u: 'https://en.wikipedia.org/wiki/Scalability', k: 'wiki', unverified: true },
    { t: 'The Twelve-Factor App', u: 'https://12factor.net/', k: 'reference', unverified: true }
  ],
  confidence: 'medium',
  checked: '2026-12'
}, {
  id: 'q-sd-url-shortener',
  title: 'Design a URL shortener like bit.ly or TinyURL.',
  topic: 'system-design',
  level: 'medium',
  answer: [
    '**Requirements:** create a short link for a long URL; redirect quickly; optional custom alias, expiry and click analytics. Very read-heavy (perhaps 100 redirects per creation). Assume about 10 crore (100 million) new links a month.',
    '**Key generation:** a 7-character **base62** code (a–z, A–Z, 0–9) gives 62⁷ ≈ 3.5 trillion combinations — plenty.\n- Option A: a unique numeric ID (DB sequence, or a distributed ID generator handing out ranges to each server) encoded in base62. No collisions; but sequential codes are guessable — shuffle or encrypt the ID if that matters.\n- Option B: hash the URL (e.g. MD5) and take 7 characters — must detect and resolve collisions.\n- Option C: a key-generation service that pre-creates random unused keys.',
    '**Storage:** a simple mapping `code → long_url, user_id, created_at, expires_at`. A key-value or wide-column store scales easily; PostgreSQL works fine at moderate scale with sharding by code.',
    '**Redirect path:** cache hot codes in Redis (a small fraction of links gets most clicks) and serve from the edge where possible. Use **301** (permanent — browsers cache it, fewer hits) or **302** (temporary — every click reaches you, better for analytics).',
    '**Analytics:** do not write to the DB on every click synchronously — publish click events to Kafka and aggregate asynchronously. Also: rate-limit creation and scan for malicious URLs.'
  ],
  followups: ['How do you support custom aliases without collisions?', '301 or 302 — which and why?', 'How do you handle expired links and clean them up?'],
  tags: ['system-design', 'case-study'],
  related: ['q-sd-unique-id', 'q-sd-caching-strategies', 'q-sd-approach'],
  sources: [
    { t: 'URL shortening — Wikipedia', u: 'https://en.wikipedia.org/wiki/URL_shortening', k: 'wiki', unverified: true },
    { t: 'Base62 — Wikipedia', u: 'https://en.wikipedia.org/wiki/Base62', k: 'wiki', unverified: true }
  ],
  confidence: 'medium',
  checked: '2026-12'
}, {
  id: 'q-sd-rate-limiter',
  title: 'Design a rate limiter for an API (e.g. 100 requests per minute per user).',
  topic: 'system-design',
  level: 'medium',
  answer: [
    '**Where:** at the API gateway or as middleware, keyed by user ID, API key or IP. Return **HTTP 429 Too Many Requests** with a `Retry-After` header.',
    '**Algorithms:**\n- **Fixed window counter:** count per minute bucket. Simple, but allows bursts of up to 2× at window boundaries.\n- **Sliding window log:** store each request timestamp; precise but memory-heavy.\n- **Sliding window counter:** weighted mix of the current and previous windows — a good approximation with little memory.\n- **Token bucket:** tokens refill at a steady rate up to a capacity; each request spends one. Allows controlled bursts — widely used.\n- **Leaky bucket:** requests queue and drain at a fixed rate; smooths traffic.',
    '**Distributed implementation:** keep counters in **Redis** so all gateway instances share them. Make check-and-increment atomic with `INCR` + `EXPIRE` or a Lua script. For very high traffic, allow small local counters that sync periodically, accepting slight inaccuracy.',
    '- Decide fail-open vs fail-closed if Redis is down (usually fail-open for user experience, fail-closed for sensitive endpoints like OTP sending).\n- Different limits per plan or endpoint (OTP/login endpoints much stricter to stop abuse).'
  ],
  followups: ['How do you rate-limit across multiple data centres?', 'Why use a Lua script in Redis?', 'Token bucket vs leaky bucket?'],
  tags: ['system-design', 'case-study', 'api'],
  related: ['q-sd-distributed-cache', 'q-net-http-methods-status'],
  sources: [
    { t: 'Token bucket — Wikipedia', u: 'https://en.wikipedia.org/wiki/Token_bucket', k: 'wiki', unverified: true },
    { t: 'Rate limiting — Wikipedia', u: 'https://en.wikipedia.org/wiki/Rate_limiting', k: 'wiki', unverified: true },
    { t: 'RFC 6585: Additional HTTP Status Codes (429)', u: 'https://rfc-editor.org/rfc/rfc6585', k: 'reference' }
  ],
  checked: '2026-12'
}, {
  id: 'q-sd-chat-app',
  title: 'Design a chat application like WhatsApp (one-to-one and group messages, delivery receipts, online status).',
  topic: 'system-design',
  level: 'hard',
  answer: [
    '**Requirements:** 1:1 and group chat, sent/delivered/read ticks, last seen/online, offline delivery, media sharing, message history. Huge scale, low latency; ordering within a conversation matters.',
    '**Connections:** each online client keeps a persistent **WebSocket** (or MQTT-style) connection to a **chat gateway** server. A presence/session store (Redis) maps `user_id → gateway server`.',
    '**Send flow:** A sends a message → gateway → chat service assigns a per-conversation sequence number / timestamp and **persists** it → looks up B’s gateway → pushes it. B’s client ACKs → “delivered” tick sent back to A. If B is offline, the message waits in B’s inbox, and a push notification goes via FCM/APNs; on reconnect B syncs everything after its last seen sequence number.',
    '**Storage:** messages in a wide-column store partitioned by `conversation_id` and sorted by sequence (Cassandra/HBase style) — write-heavy and naturally time-ordered. Media goes to object storage plus a CDN; messages carry only the media URL. (WhatsApp uses end-to-end encryption based on the Signal Protocol, so servers cannot read message content — worth a mention; check its security whitepaper for what the servers retain.)',
    '**Groups:** fan-out on write to each member’s inbox for small groups; for very large groups, store once and have members pull.',
    '- Presence: heartbeats with TTL keys; publish status changes only to contacts who are online, and throttle them.\n- Idempotent message IDs generated on the client let retries avoid duplicates.'
  ],
  followups: ['How do you guarantee message ordering?', 'How does end-to-end encryption change the design?', 'How do you design “last seen” at scale?'],
  tags: ['system-design', 'case-study', 'real-time'],
  related: ['q-net-websockets-polling', 'q-sd-notification-system', 'q-sd-message-queues'],
  sources: [
    { t: 'RFC 6455: The WebSocket Protocol', u: 'https://www.rfc-editor.org/rfc/rfc6455', k: 'reference', unverified: true },
    { t: 'WhatsApp — Wikipedia', u: 'https://en.wikipedia.org/wiki/WhatsApp', k: 'wiki', unverified: true },
    { t: 'WhatsApp Security Whitepaper', u: 'https://www.Whatsapp.Com/security/WhatsApp-Security-Whitepaper.pdf', k: 'reference' }
  ],
  confidence: 'medium',
  checked: '2026-12'
}, {
  id: 'q-sd-news-feed',
  title: 'Design a news feed like Instagram or LinkedIn.',
  topic: 'system-design',
  level: 'hard',
  answer: [
    '**Requirements:** users post; followers see a feed of recent posts from people they follow, ranked; very read-heavy; feed load in a couple of hundred milliseconds.',
    '**Fan-out on write (push):** when a user posts, write the post ID into each follower’s precomputed feed (a Redis list or feed table). Reads are fast. Problem: a celebrity with crores of followers makes one post cost crores of writes.',
    '**Fan-out on read (pull):** at read time, fetch recent posts from everyone the user follows and merge them. Writes are cheap; reads are slow for users who follow many accounts.',
    '**Hybrid (the usual answer):** push for normal users; for celebrities, skip fan-out and merge their recent posts at read time. Only fan out to recently active followers to save work.',
    '**Other pieces:** posts in a sharded DB keyed by post ID; media in object storage behind a CDN; a **ranking** service scoring candidates (recency, affinity, engagement prediction) instead of pure time order; cursor-based pagination; counters (likes, comments) updated asynchronously through a queue and cached.',
    '- Handle deletes and privacy changes (filter at read time), and backfill a feed when a user follows someone new.'
  ],
  followups: ['How do you handle a celebrity with 10 crore followers?', 'How would you add ranking?', 'How do you paginate a feed that changes constantly?'],
  tags: ['system-design', 'case-study'],
  related: ['q-sd-caching-strategies', 'q-sd-message-queues'],
  sources: [
    { t: 'Cache (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cache_(computing)', k: 'wiki', unverified: true },
    { t: 'Redis documentation', u: 'https://redis.io/docs/latest/', k: 'docs' }
  ],
  confidence: 'medium',
  checked: '2026-12'
}, {
  id: 'q-sd-payment-system',
  title: 'Design a payment system or UPI-style money transfer. How do you avoid charging a customer twice?',
  topic: 'system-design',
  level: 'hard',
  answer: [
    '**Core requirements:** correctness above everything — no money created or lost, no double charges, a full audit trail — then availability and latency.',
    '**Key ideas:**\n- **Idempotency:** the client generates an idempotency key (or the merchant order ID) per payment attempt. The server stores the key with the result; a retry with the same key returns the stored result instead of charging again.\n- **Double-entry ledger:** every movement is recorded as matching debit and credit entries in an append-only ledger; balances derive from the ledger. Never update balances without a ledger record.\n- **State machine:** CREATED → PENDING → SUCCESS / FAILED (and REFUNDED); transitions are validated and persisted.\n- **External calls** to banks or the network (in India, NPCI for UPI) can time out with an unknown result. Do not blindly retry the debit — mark it PENDING and **reconcile**: poll the status API, process callbacks/webhooks, and run daily reconciliation against bank settlement files.\n- **Distributed consistency:** use the outbox pattern (write the state change and an event in one DB transaction, then publish) and sagas with compensating actions (refund) instead of distributed transactions.',
    '**Other concerns:** strong consistency (a relational DB with ACID) for ledger and wallet balances; PCI-DSS compliance and tokenisation of card data; fraud and risk checks; rate limiting; encryption; and in India, RBI data-localisation rules for payment data.'
  ],
  followups: ['What happens if the bank times out after debiting the customer?', 'How do webhooks from the payment gateway stay idempotent?', 'Why use a double-entry ledger?'],
  tags: ['system-design', 'case-study', 'payments'],
  related: ['q-db-acid', 'q-net-http-methods-status', 'q-sd-message-queues'],
  sources: [
    { t: 'Unified Payments Interface — Wikipedia', u: 'https://en.wikipedia.org/wiki/Unified_Payments_Interface', k: 'wiki', unverified: true },
    { t: 'Idempotence — Wikipedia', u: 'https://en.wikipedia.org/wiki/Idempotence', k: 'wiki', unverified: true },
    { t: 'RBI — Storage of Payment System Data', u: 'https://website.rbi.org.in/web/rbi/-/notifications/storage-of-payment-system-data-11244', k: 'official' }
  ],
  checked: '2026-12'
}, {
  id: 'q-sd-ticket-booking',
  title: 'Design a ticket booking system like BookMyShow or IRCTC Tatkal, where thousands want the same seats at once.',
  topic: 'system-design',
  level: 'hard',
  answer: [
    '**The core problem:** many users race for a small number of seats; you must never double-book, and the system must survive huge spikes (Tatkal opens at a fixed time, big movie or cricket releases).',
    '**Seat holding:** when a user selects seats, create a temporary **hold** with a short expiry (e.g. 5–10 minutes) while they pay. Implement it atomically:\n- DB: `UPDATE seats SET status = \'HELD\', held_by = ?, hold_until = now() + interval \'10 min\' WHERE show_id = ? AND seat_no IN (…) AND status = \'AVAILABLE\'` — check the affected row count; or `SELECT … FOR UPDATE`.\n- Or Redis `SET seat:key user NX EX 600` as a fast lock, with the DB as the source of truth.\nOn payment success → BOOKED; on failure or expiry → AVAILABLE again (a background job or TTL sweeps expired holds).',
    '**Handling spikes:** a **virtual waiting room / queue** in front that admits users at a controlled rate; CDN and cache for show listings and seat maps (seat availability can be slightly stale for display but must be checked strictly at hold time); autoscaling; rate limits and bot protection (CAPTCHA, per-user limits).',
    '**Payments:** idempotent payment calls; if payment succeeds after the hold expired and the seat is gone, refund automatically.',
    'Partition data by show/event so one blockbuster does not slow everything else.'
  ],
  followups: ['How do you release seats whose holds expired?', 'Pessimistic or optimistic locking here?', 'How would a virtual waiting room work?'],
  tags: ['system-design', 'case-study', 'concurrency'],
  related: ['q-db-locking', 'q-sd-payment-system', 'q-sd-rate-limiter'],
  sources: [
    { t: 'Indian Railway Catering and Tourism Corporation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Indian_Railway_Catering_and_Tourism_Corporation', k: 'wiki', unverified: true },
    { t: 'Optimistic concurrency control — Wikipedia', u: 'https://en.wikipedia.org/wiki/Optimistic_concurrency_control', k: 'wiki', unverified: true }
  ],
  confidence: 'medium',
  checked: '2026-12'
}, {
  id: 'q-sd-ride-hailing',
  title: 'Design a ride-hailing service like Ola or Uber (or the rider-matching part of a food-delivery app).',
  topic: 'system-design',
  level: 'hard',
  answer: [
    '**Requirements:** riders request a ride; nearby available drivers are found and offered the trip; live location tracking; ETA and pricing; trip lifecycle and payment.',
    '**Location ingestion:** each active driver sends GPS updates every few seconds — with lakhs of drivers this is a very high write rate. Keep only the **latest** location in memory (Redis or an in-memory geo service); stream the history to Kafka for analytics instead of writing every ping to the main DB.',
    '**Finding nearby drivers:** a spatial index — **geohash** (encode lat/lng into a string prefix; nearby points share prefixes), **quadtree**, Uber’s **H3** hexagons, or Redis `GEOSEARCH`. Query the rider’s cell plus neighbouring cells, filter available drivers, rank by ETA (from a routing/maps service, not straight-line distance).',
    '**Matching:** offer to the best driver with a timeout, then the next; lock the driver (atomic status change) to avoid assigning one driver to two riders. Batch matching over a few seconds can optimise globally.',
    '**Other parts:** trip service with a state machine (REQUESTED → ACCEPTED → ARRIVED → IN_PROGRESS → COMPLETED); WebSocket or push updates to rider and driver apps; surge pricing computed per area from demand/supply; payments; sharding by city/region.'
  ],
  followups: ['How does geohash help find nearby drivers?', 'How do you prevent a driver being matched to two riders?', 'How would you compute surge pricing?'],
  tags: ['system-design', 'case-study', 'geo'],
  related: ['q-sd-chat-app', 'q-sd-message-queues'],
  sources: [
    { t: 'Geohash — Wikipedia', u: 'https://en.wikipedia.org/wiki/Geohash', k: 'wiki', unverified: true },
    { t: 'Quadtree — Wikipedia', u: 'https://en.wikipedia.org/wiki/Quadtree', k: 'wiki', unverified: true },
    { t: 'Uber Engineering — H3 hexagonal hierarchical spatial index', u: 'https://www.uber.com/en-US/blog/h3/', k: 'blog' },
    { t: 'Redis GEOSEARCH', u: 'https://redis.io/docs/latest/commands/geosearch/', k: 'docs' }
  ],
  checked: '2026-12'
}, {
  id: 'q-sd-notification-system',
  title: 'Design a notification system that sends SMS, email and push notifications (e.g. order updates and OTPs).',
  topic: 'system-design',
  level: 'medium',
  answer: [
    '**Requirements:** multiple channels; transactional (OTP, order shipped) vs promotional messages; user preferences and opt-outs; templates; retries; tracking delivery; high throughput during sales.',
    '**Flow:** services call a **Notification API** (`POST /notify` with user, template, data, priority, idempotency key) → validate, check preferences and rate limits → render the template → enqueue on a **per-channel queue** (Kafka/RabbitMQ/SQS) → channel workers call providers (SMS gateways, an email service, FCM/APNs) → record status.',
    '**Design points:**\n- Separate high-priority queues (OTP must arrive in seconds) from bulk marketing so a campaign cannot delay OTPs.\n- **Retries with exponential backoff**, and failover to a secondary SMS provider; dead-letter queue for permanent failures.\n- **Idempotency** to avoid duplicate messages when producers retry.\n- Respect quiet hours, frequency caps and unsubscribes. In India, commercial SMS must follow TRAI’s DLT rules (registered sender IDs and templates).\n- Store notification logs for audit and an in-app notification inbox.'
  ],
  followups: ['How do you ensure an OTP is not delayed by a marketing blast?', 'How do you avoid sending the same notification twice?', 'How do you track delivery and open rates?'],
  tags: ['system-design', 'case-study', 'queues'],
  related: ['q-sd-message-queues', 'q-sd-rate-limiter', 'q-net-websockets-polling'],
  sources: [
    { t: 'Message queue — Wikipedia', u: 'https://en.wikipedia.org/wiki/Message_queue', k: 'wiki', unverified: true },
    { t: 'Firebase Cloud Messaging documentation', u: 'https://firebase.google.com/docs/cloud-messaging', k: 'docs', unverified: true }
  ],
  confidence: 'medium',
  checked: '2026-12'
}, {
  id: 'q-sd-video-streaming',
  title: 'Design a video streaming platform like YouTube or Hotstar that can handle an IPL final.',
  topic: 'system-design',
  level: 'hard',
  answer: [
    '**Video on demand:** uploads go to object storage → a **transcoding pipeline** (queue + workers) converts each video into several resolutions and bitrates (240p to 4K) and cuts it into small segments (a few seconds each) with manifests for **HLS/DASH** → segments are served through a **CDN**. Players use **adaptive bitrate streaming**: they switch quality segment by segment based on measured bandwidth — essential on variable mobile networks.',
    '**Live streaming at cricket scale:** the source feed is encoded live into segments; origin servers push to many CDN edges, often across multiple CDN providers. Disney+ Hotstar reported about 5.9 crore (59 million) peak concurrent viewers for the 2023 World Cup final, so:\n- Pre-scale everything **before** the match; load-test with synthetic traffic.\n- Protect the origin with multi-tier caching so millions of viewers hit edges, not origin.\n- Graceful degradation: turn off non-essential features (recommendations, comments) under load, lower default bitrate.\n- Expect spikes at toss, wickets and innings breaks when users refresh and reconnect.',
    '**Other services:** metadata DB, search, recommendations, watch-history, DRM and entitlement checks, analytics through a streaming pipeline.'
  ],
  followups: ['How does adaptive bitrate streaming work?', 'Why segment videos into small chunks?', 'How do you reduce live-stream latency?'],
  tags: ['system-design', 'case-study', 'cdn'],
  related: ['q-sd-caching-strategies', 'q-sd-message-queues'],
  sources: [
    { t: 'Adaptive bitrate streaming — Wikipedia', u: 'https://en.wikipedia.org/wiki/Adaptive_bitrate_streaming', k: 'wiki', unverified: true },
    { t: 'Content delivery network — Wikipedia', u: 'https://en.wikipedia.org/wiki/Content_delivery_network', k: 'wiki', unverified: true },
    { t: 'ICC — Records tumble as hundreds of millions tune in to Men\u2019s Cricket World Cup 2023', u: 'https://www.icc-cricket.com/news/records-tumble-as-hundreds-of-millions-of-fans-tune-in-to-mens-cricket-world-cup-2023', k: 'news' }
  ],
  checked: '2026-12'
}, {
  id: 'q-sd-search-autocomplete',
  title: 'Design search autocomplete (typeahead) suggestions for an e-commerce site.',
  topic: 'system-design',
  level: 'medium',
  answer: [
    '**Requirements:** top 5–10 suggestions per keystroke, in well under 100 ms; ranked by popularity (and maybe personalisation); updated from recent searches; handles typos and Indian languages/transliteration if required.',
    '**Data structure:** a **trie** of popular queries, where each node stores the precomputed **top-k** completions for that prefix, so a lookup is just walking the prefix — O(length of prefix). Built offline from search logs (e.g. hourly/daily aggregation of query counts with time decay).',
    '**Serving:** trie shards in memory on suggestion servers (partitioned by prefix range), replicated for availability; a cache for the hottest short prefixes; the client **debounces** keystrokes and caches results locally.',
    '**Updates:** stream search logs to Kafka → aggregation jobs compute counts → rebuild or patch the trie periodically and swap atomically. Filter offensive or blocked terms.',
    'Alternative: Elasticsearch/OpenSearch “completion suggester” or edge n-gram indexes, with fuzzy matching for typos.'
  ],
  followups: ['How do you handle typos?', 'How do you make suggestions trending in near real-time?', 'How do you personalise suggestions?'],
  tags: ['system-design', 'case-study', 'search'],
  related: ['q-trie', 'q-js-debounce-throttle', 'q-top-k-frequent'],
  sources: [
    { t: 'Trie — Wikipedia', u: 'https://en.wikipedia.org/wiki/Trie', k: 'wiki', unverified: true },
    { t: 'Autocomplete — Wikipedia', u: 'https://en.wikipedia.org/wiki/Autocomplete', k: 'wiki', unverified: true }
  ],
  confidence: 'medium',
  checked: '2026-12'
}, {
  id: 'q-sd-caching-strategies',
  title: 'Explain caching strategies: cache-aside, write-through, write-back. How do you handle cache invalidation and stampedes?',
  topic: 'system-design',
  level: 'medium',
  answer: [
    '**Patterns:**\n- **Cache-aside (lazy loading):** the app reads the cache; on a miss it reads the DB and populates the cache with a TTL. On writes, update the DB then **delete** the cache key. Most common.\n- **Read-through:** the cache library loads from the DB itself on a miss.\n- **Write-through:** writes go to the cache and DB together; reads are always fresh, writes slower.\n- **Write-back (write-behind):** write to the cache and flush to the DB asynchronously; fast writes, risk of data loss on crash.\n- **Write-around:** write only to the DB; the cache fills on later reads.',
    '**Invalidation:** TTLs as a safety net; delete-on-write; event-driven invalidation (DB change events via CDC). Delete rather than update the cached value to avoid races between concurrent writers.',
    '**Failure modes:**\n- **Cache stampede (thundering herd):** a hot key expires and thousands of requests hit the DB at once → use a lock/single-flight so one request rebuilds, serve stale while revalidating, or add random jitter to TTLs.\n- **Cache penetration:** repeated lookups for keys that do not exist → cache “not found” briefly or use a Bloom filter.\n- **Hot keys:** replicate the key or add a small local in-process cache.',
    'Eviction: LRU or LFU (Redis supports both via `maxmemory-policy`).'
  ],
  followups: ['Why delete the cache key instead of updating it on writes?', 'How does a Bloom filter prevent cache penetration?', 'Local cache vs distributed cache?'],
  tags: ['system-design', 'caching'],
  related: ['q-sd-distributed-cache', 'q-lru-cache'],
  sources: [
    { t: 'Cache (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cache_(computing)', k: 'wiki', unverified: true },
    { t: 'Redis documentation', u: 'https://redis.io/docs/latest/', k: 'docs' }
  ],
  checked: '2026-12'
}, {
  id: 'q-sd-distributed-cache',
  title: 'Design a distributed cache. What is consistent hashing and why is it needed?',
  topic: 'system-design',
  level: 'hard',
  answer: [
    '**Naive sharding** with `hash(key) % N` breaks when N changes: adding one node remaps almost every key, causing a flood of cache misses that can overload the database.',
    '**Consistent hashing:** place both nodes and keys on a hash ring (e.g. 0 to 2³² − 1). A key belongs to the first node clockwise from its position. Adding or removing a node moves only about 1/N of the keys — those between it and its neighbour. **Virtual nodes** (each physical node appears at many points on the ring) spread load evenly and let stronger machines take more.',
    '**Rest of the design:**\n- Each node is an in-memory hash map with LRU eviction and TTLs.\n- **Replication** of each key to the next one or two nodes on the ring for availability.\n- Clients (or a proxy) know the ring layout via a config service.\n- Handle hot keys (replicate or add local caching) and node failures (health checks, rebalancing).',
    'Real systems: Memcached client libraries (e.g. libketama) use consistent hashing; Redis Cluster instead uses 16,384 **hash slots** assigned to nodes, a related idea. Dynamo-style stores such as Cassandra use a consistent-hashing token ring for data partitioning.'
  ],
  followups: ['What are virtual nodes and why use them?', 'How does Redis Cluster differ from consistent hashing?', 'How do you handle a hot key?'],
  tags: ['system-design', 'caching', 'distributed-systems'],
  related: ['q-sd-caching-strategies', 'q-db-sharding-replication'],
  sources: [
    { t: 'Consistent hashing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Consistent_hashing', k: 'wiki', unverified: true },
    { t: 'Redis Cluster specification', u: 'https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/', k: 'docs', unverified: true },
    { t: 'Scale with Redis Cluster', u: 'https://redis.io/docs/latest/operate/oss_and_stack/management/scaling/', k: 'docs' },
    { t: 'Cassandra documentation — Dynamo-style architecture', u: 'https://cassandra.apache.org/doc/4.0/cassandra/architecture/dynamo.html', k: 'docs' }
  ],
  checked: '2026-12'
}, {
  id: 'q-sd-message-queues',
  title: 'Why use a message queue? Compare Kafka and RabbitMQ, and explain delivery guarantees.',
  topic: 'system-design',
  level: 'medium',
  answer: [
    '**Why:** decouple producers from consumers, absorb traffic spikes (buffering), do slow work asynchronously, and fan one event out to many consumers (order placed → inventory, email, analytics).',
    '- **RabbitMQ:** a traditional message broker — messages are routed via exchanges to queues and **removed once acknowledged**. Flexible routing, per-message acks, priorities. Good for task queues and RPC-style work.\n- **Kafka:** a distributed, **append-only log**. Topics are split into partitions; messages are retained for a configured time and consumers track their own **offsets**, so many consumer groups can read independently and **replay** history. Ordering is guaranteed only **within a partition** (choose the key, e.g. `order_id`, accordingly). Very high throughput — suits event streaming, logs, CDC and analytics pipelines.',
    '**Delivery guarantees:**\n- **At-most-once:** may lose messages, never duplicates.\n- **At-least-once:** never loses, may duplicate — the usual default. Make consumers **idempotent** (dedupe by message ID, upserts).\n- **Exactly-once:** hard end to end; Kafka offers exactly-once semantics within Kafka using idempotent producers and transactions.',
    'Also mention dead-letter queues for poison messages, consumer lag monitoring and back-pressure.'
  ],
  followups: ['How do you keep the order of events for one user in Kafka?', 'What is consumer lag?', 'What is the outbox pattern?'],
  tags: ['system-design', 'queues', 'kafka'],
  related: ['q-sd-notification-system', 'q-sd-payment-system'],
  sources: [
    { t: 'Apache Kafka documentation', u: 'https://kafka.apache.org/documentation/', k: 'docs', unverified: true },
    { t: 'RabbitMQ documentation', u: 'https://www.rabbitmq.com/docs', k: 'docs', unverified: true }
  ],
  confidence: 'medium',
  checked: '2026-12'
}, {
  id: 'q-sd-microservices-vs-monolith',
  title: 'Monolith vs microservices — when would you choose each?',
  topic: 'system-design',
  level: 'medium',
  answer: [
    'A **monolith** is one deployable application. A **microservices** architecture splits the system into small services, each owning its data and deployed independently, communicating over the network (REST/gRPC/events).',
    '**Microservices benefits:** independent deployment and scaling, team autonomy (each team owns services end to end), fault isolation, freedom to choose technology per service.',
    '**Costs:** network calls fail and add latency; distributed transactions are hard (sagas, eventual consistency); debugging needs distributed tracing; more infrastructure (service discovery, API gateway, CI/CD per service, observability); data duplication across services.',
    '**Balanced answer:** start with a **modular monolith** with clear module boundaries; extract services when there is a real reason — a part needs separate scaling, many teams step on each other’s deployments, or different reliability needs. Split along business capabilities (bounded contexts: orders, payments, catalogue), not technical layers. A “distributed monolith” — services that must deploy together and share a database — has the costs of both and benefits of neither.',
    'Supporting patterns worth naming: API gateway, circuit breakers and timeouts, retries with backoff, database-per-service, event-driven communication.'
  ],
  followups: ['How would you break a monolith into services?', 'What is a circuit breaker?', 'How do services find each other?'],
  tags: ['system-design', 'architecture'],
  related: ['q-sd-message-queues', 'q-k8s-pod-deployment-service'],
  sources: [
    { t: 'Microservices — Wikipedia', u: 'https://en.wikipedia.org/wiki/Microservices', k: 'wiki', unverified: true },
    { t: 'Microservices — Martin Fowler', u: 'https://martinfowler.com/articles/microservices.html', k: 'blog' }
  ],
  checked: '2026-12'
}, {
  id: 'q-sd-consistency-models',
  title: 'Strong vs eventual consistency — explain with examples. How do you get read-your-writes?',
  topic: 'system-design',
  level: 'medium',
  answer: [
    '- **Strong consistency:** after a write completes, every subsequent read anywhere returns it — as if there were a single copy. Needed for bank balances, inventory counts at checkout, seat booking. Costs latency and some availability (writes coordinate across replicas).\n- **Eventual consistency:** replicas converge if writes stop; reads may briefly return old values. Fine for like counts, view counts, feeds, product reviews, “last seen”.',
    'In-between guarantees users actually notice:\n- **Read-your-writes:** after I update my profile, I see the update. Achieve it by reading from the leader for a short time after a user’s write, or by tracking a version/timestamp and reading from a replica that has caught up.\n- **Monotonic reads:** I never see data go “back in time” — pin a user to one replica.\n- **Causal consistency:** a reply is never visible before the comment it answers.',
    'Techniques: synchronous vs asynchronous replication, quorum reads/writes (R + W > N), consensus protocols (Raft, Paxos) for strongly consistent metadata.'
  ],
  followups: ['How would you implement read-your-writes with read replicas?', 'What is Raft used for?'],
  tags: ['system-design', 'distributed-systems', 'consistency'],
  related: ['q-db-cap-theorem', 'q-db-sharding-replication'],
  sources: [
    { t: 'Eventual consistency — Wikipedia', u: 'https://en.wikipedia.org/wiki/Eventual_consistency', k: 'wiki', unverified: true },
    { t: 'Consistency model — Wikipedia', u: 'https://en.wikipedia.org/wiki/Consistency_model', k: 'wiki', unverified: true }
  ],
  confidence: 'medium',
  checked: '2026-12'
}, {
  id: 'q-sd-unique-id',
  title: 'Design a unique ID generator for a distributed system (like Twitter Snowflake).',
  topic: 'system-design',
  level: 'medium',
  answer: [
    '**Requirements:** globally unique, generated without a central bottleneck, ideally roughly **time-sortable** (good for DB index locality and pagination), fits in 64 bits.',
    '**Options:**\n- **DB auto-increment:** simple; a single point of failure and bottleneck. Multiple DBs with different offsets/steps help a little.\n- **UUID v4:** 128-bit random, no coordination — but large and random, which fragments B-tree indexes. **UUID v7** (RFC 9562) is time-ordered and fixes the locality problem.\n- **Range allocation:** a central service hands each app server a block of 1,000 IDs at a time.\n- **Snowflake-style:** 64 bits = 1 sign bit + **41 bits of milliseconds** since a custom epoch (about 69 years) + **10 bits machine ID** (1,024 machines) + **12 bits sequence** (4,096 IDs per millisecond per machine).',
    '**Snowflake edge cases:** sequence overflow within a millisecond (wait for the next ms); **clock moving backwards** after NTP adjustments (refuse to generate or wait until the clock catches up); assigning machine IDs uniquely (config, ZooKeeper/etcd lease). IDs reveal creation time — sometimes a privacy concern.'
  ],
  followups: ['What happens if the system clock goes backwards?', 'UUID v4 vs v7 as a primary key?', 'How would you assign worker IDs automatically?'],
  tags: ['system-design', 'distributed-systems'],
  related: ['q-sd-url-shortener', 'q-db-clustered-index'],
  sources: [
    { t: 'Snowflake ID — Wikipedia', u: 'https://en.wikipedia.org/wiki/Snowflake_ID', k: 'wiki', unverified: true },
    { t: 'RFC 9562: Universally Unique IDentifiers (UUIDs)', u: 'https://www.rfc-editor.org/rfc/rfc9562', k: 'reference' }
  ],
  confidence: 'medium',
  checked: '2026-12'
}, {
  id: 'q-sd-file-storage',
  title: 'Design a file storage and sync service like Google Drive or Dropbox.',
  topic: 'system-design',
  level: 'hard',
  answer: [
    '**Requirements:** upload/download large files, sync across devices, sharing and permissions, version history, offline edits; high durability.',
    '**Key design:**\n- Split files into **chunks** (e.g. 4 MB) identified by a content hash (SHA-256). Upload only chunks that changed (delta sync) and skip chunks the server already has (**deduplication**). Resumable uploads after network drops.\n- **Block storage:** chunks live in object storage (S3-like), replicated or erasure-coded for durability; clients upload directly with pre-signed URLs so bytes do not pass through app servers.\n- **Metadata service:** a strongly consistent DB storing files, folders, versions, chunk lists, owners and sharing ACLs.\n- **Sync:** when metadata changes, a notification service tells the user’s other devices (long polling/WebSocket) to pull the new chunk list.',
    '**Conflicts:** two devices edit the same file offline — keep both versions (“conflicted copy”) or use operational transforms/CRDTs for collaborative documents.',
    'Other concerns: quotas, virus scanning, encryption at rest and in transit, CDN for popular shared downloads, garbage collection of unreferenced chunks.'
  ],
  followups: ['How does chunking enable deduplication?', 'How do you resolve edit conflicts?', 'Why use pre-signed URLs for uploads?'],
  tags: ['system-design', 'case-study', 'storage'],
  related: ['q-sd-notification-system', 'q-sd-consistency-models'],
  sources: [
    { t: 'Object storage — Wikipedia', u: 'https://en.wikipedia.org/wiki/Object_storage', k: 'wiki', unverified: true },
    { t: 'Amazon S3 documentation', u: 'https://docs.aws.amazon.com/s3/', k: 'docs', unverified: true }
  ],
  confidence: 'medium',
  checked: '2026-12'
}, {
  id: 'q-sd-food-delivery',
  title: 'Design the order flow of a food-delivery app like Swiggy or Zomato.',
  topic: 'system-design',
  level: 'hard',
  answer: [
    '**Requirements:** browse nearby restaurants and menus; cart and checkout; payment; restaurant accepts and prepares; a delivery partner is assigned; live tracking; ratings. Huge lunch and dinner peaks.',
    '**Services:** restaurant/menu catalogue (read-heavy — cache heavily, search via Elasticsearch with geo filters on serviceable area); cart; **order service** (state machine: PLACED → PAYMENT_CONFIRMED → ACCEPTED → PREPARING → PICKED_UP → DELIVERED / CANCELLED); payment (idempotent, via a gateway); **dispatch/assignment service** for delivery partners; tracking; notifications.',
    '**Order flow:** checkout validates the cart against live menu and prices → creates the order and payment intent → on payment success, an `OrderPlaced` event goes to Kafka → restaurant app is notified; dispatch starts finding a partner, timed so the partner arrives when food is ready (using predicted preparation time and travel ETA) → partner location streams to the customer app.',
    '**Key concerns:** consistency of order state (one owner service, events for others), idempotent event handling, ETA prediction with ML, surge handling (queue, degrade non-critical features), restaurant availability toggles, and city-wise partitioning.'
  ],
  followups: ['How do you assign delivery partners efficiently?', 'What happens if the restaurant rejects an order after payment?', 'How do you show restaurants that deliver to a user’s address?'],
  tags: ['system-design', 'case-study'],
  related: ['q-sd-ride-hailing', 'q-sd-payment-system', 'q-sd-message-queues'],
  sources: [
    { t: 'Geohash — Wikipedia', u: 'https://en.wikipedia.org/wiki/Geohash', k: 'wiki', unverified: true },
    { t: 'Apache Kafka documentation', u: 'https://kafka.apache.org/documentation/', k: 'docs', unverified: true }
  ],
  confidence: 'medium',
  checked: '2026-12',
});
