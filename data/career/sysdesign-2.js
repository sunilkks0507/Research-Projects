/* data/career/sysdesign-2.js — collection: sysdesign (primer: patterns and case studies) */
window.SITE.sysdesign.push(
{
  id: 'sd-idempotency',
  checked: '2026-12',
  title: 'Idempotency and safe retries',
  category: 'patterns',
  summary: 'An idempotent operation has the same effect whether it runs once or ten times. Networks force retries, so anything that moves money or creates orders must be idempotent.',
  body: [
    'In distributed systems you often cannot tell whether a request failed or only its *response* was lost. A client that times out does not know if the payment went through. The safe move is to retry — which is only safe if the operation is **idempotent**.',
    '## Naturally idempotent vs not',
    '- GET, PUT (replace with this value) and DELETE are idempotent by HTTP definition: repeating them leaves the same final state.\n- POST (create) and “add ₹500 to balance” are **not**: repeating them creates duplicates or double-credits.',
    '## Making operations idempotent',
    '- **Idempotency key:** the client generates a unique key (a UUID) per logical operation and sends it with every retry (`Idempotency-Key` header). The server stores key → result; a repeat with the same key returns the stored result instead of re-executing.\n- **Unique constraints:** a database unique index on (merchant_id, order_ref) makes a duplicate insert fail harmlessly.\n- **Conditional writes:** “set status = PAID where status = PENDING”, or optimistic locking with a version number.\n- **Dedup tables for consumers:** store processed message ids; skip ones already seen.',
    '## Details that trip people up',
    '- Store the key and the result **atomically** with the business change (same transaction), or a crash between them breaks the guarantee.\n- Handle concurrent duplicates: the second request arriving while the first is still processing should wait or get “in progress”, not run in parallel.\n- Expire keys after a sensible window (e.g. 24 hours) and scope them per client.\n- Retries need **exponential backoff with jitter** so that thousands of clients do not retry in lockstep.',
    'UPI and card networks rely on unique transaction reference numbers for the same reason: a reference that has already been processed is never processed twice, and status-check APIs let the client ask “what happened to transaction X?” instead of blindly retrying.'
  ],
  example: 'A user taps “Pay ₹1,499”. The app creates key k = 9b2e… and calls POST /payments. The server debits the wallet and commits {k → paymentId P1, status SUCCESS} in one transaction, but the response is lost on a flaky 4G connection. The app retries after 1 s, then 2 s (with jitter). The server finds k, returns P1/SUCCESS, and debits nothing further. Without the key, the user would be charged ₹2,998.',
  tags: ['idempotency', 'retries', 'payments'],
  related: ['sd-payment-system', 'sd-message-queues', 'sd-api-design'],
  sources: [
    { t: 'Idempotence — Wikipedia', u: 'https://en.wikipedia.org/wiki/Idempotence', k: 'wiki', unverified: true },
    { t: 'RFC 9110: HTTP Semantics (idempotent methods)', u: 'https://www.rfc-editor.org/rfc/rfc9110', k: 'reference', unverified: true },
    { t: 'Exponential backoff — Wikipedia', u: 'https://en.wikipedia.org/wiki/Exponential_backoff', k: 'wiki', unverified: true },
    { t: 'Idempotent — MDN Web Docs', u: 'https://developer.mozilla.org/en-US/docs/Glossary/Idempotent', k: 'docs' }
  ]
},
{
  id: 'sd-consistency-patterns',
  checked: '2026-12',
  title: 'Consistency patterns',
  category: 'patterns',
  summary: 'Consistency models describe what a read is allowed to return after a write. Strong consistency is simplest to reason about; eventual consistency is cheaper and more available. Many useful guarantees sit in between.',
  body: [
    'When data is copied across caches, replicas and services, a read may not reflect the latest write. A **consistency model** is the promise the system makes about this.',
    '## The spectrum',
    '- **Strong (linearisable):** once a write is acknowledged, every later read sees it — as if there were one copy. Needs coordination (consensus, synchronous replication). Used for balances, inventory decrements, leader election, locks.\n- **Eventual:** if writes stop, all replicas eventually converge. Reads may be stale in between. Used for like counts, view counts, social feeds, DNS, CDN caches.\n- **In between (session guarantees):** *read-your-own-writes* (you always see your own updates), *monotonic reads* (you never see time go backwards), *causal consistency* (if B was caused by A, everyone sees A before B — a reply never appears before the message it answers).',
    '## Consistency across services',
    '- A single database transaction cannot span two microservices. Options:\n- **Two-phase commit (2PC):** a coordinator asks all participants to prepare, then commit. Strong but blocking and fragile; rare across services.\n- **Saga:** a sequence of local transactions, each with a **compensating action** if a later step fails (cancel the hotel booking if the flight booking fails).\n- **Transactional outbox:** write the business change and an “event to publish” row in the same local transaction; a relay publishes it to Kafka. Prevents the classic bug of updating the DB but failing to publish the event (or vice versa).',
    '## Choosing',
    '- Ask: what is the cost of a stale or conflicting read? A stale follower count is harmless; overselling the last ticket or double-spending ₹10,000 is not.\n- Make the UX honest: “Payment processing…” with a status check is better than pretending a pending operation succeeded.'
  ],
  example: 'Booking the last seat on a Bengaluru–Delhi flight: seat inventory uses a strongly consistent conditional update (`UPDATE seats SET held_by = :user WHERE seat = 14C AND held_by IS NULL`) so two users cannot hold 14C. The booking saga then charges payment; if payment fails within 10 minutes, a compensating step releases 14C. The “seats left: 3” badge on the search page is served from a cache refreshed every 30 s — eventually consistent and fine.',
  tags: ['consistency', 'saga', 'transactions'],
  related: ['sd-cap-pacelc', 'sd-replication', 'sd-idempotency'],
  sources: [
    { t: 'Consistency model — Wikipedia', u: 'https://en.wikipedia.org/wiki/Consistency_model', k: 'wiki', unverified: true },
    { t: 'Eventual consistency — Wikipedia', u: 'https://en.wikipedia.org/wiki/Eventual_consistency', k: 'wiki', unverified: true },
    { t: 'Pattern: Saga — microservices.io', u: 'https://microservices.io/patterns/data/saga.html', k: 'reference' }
  ]
},
{
  id: 'sd-microservices-vs-monolith',
  confidence: 'medium', checked: '2026-12',
  title: 'Microservices vs monolith',
  category: 'patterns',
  summary: 'A monolith is one deployable application; microservices split it into independently deployable services. Microservices help large organisations move independently but add heavy distributed-systems cost.',
  body: [
    'A **monolith** packages all features in one codebase and one deployable unit, usually with one database. A **modular monolith** keeps that single deployment but enforces clean internal module boundaries. **Microservices** split the system into small services, each owning its data and deployed independently, communicating over the network.',
    '## Why teams move to microservices',
    '- **Independent deployment:** the payments team ships without waiting for the search team.\n- **Independent scaling:** scale the hot search service without scaling everything.\n- **Fault isolation** (if designed well) and freedom to pick different technologies.\n- **Organisational scale:** Conway’s law — systems mirror the communication structure of the organisations that build them. Hundreds of engineers in one codebase slow each other down.',
    '## What they cost',
    '- Network calls instead of function calls: latency, partial failures, retries, timeouts.\n- **Distributed data:** no cross-service joins or transactions; you need sagas, events and eventual consistency.\n- Operational overhead: service discovery, CI/CD per service, observability, distributed tracing, versioned APIs, on-call per service.\n- The **distributed monolith** trap: services so tightly coupled that they must be deployed together — all the costs, none of the benefits.',
    '## Practical guidance',
    '- Start with a well-structured (modular) monolith; Martin Fowler’s “MonolithFirst” argument is that you rarely know the right boundaries up front.\n- Split along **business capabilities** (orders, payments, catalogue) with clear data ownership, when team size or scaling needs justify it.\n- Use the **strangler fig** pattern to migrate gradually: route one capability at a time to a new service.',
    'In interviews, avoid drawing 15 services by reflex. Draw the few that represent genuinely different responsibilities or scaling needs, and say why.'
  ],
  example: 'A startup of 12 engineers runs a Spring Boot monolith on 4 instances with one PostgreSQL database — deploys take 10 minutes and everyone understands the code. At 150 engineers, deploys collide daily and the search feature needs 40 instances while checkout needs 6. They extract search (its own Elasticsearch index fed by change events) and payments (strict compliance, separate on-call) first, leaving the rest in the monolith.',
  tags: ['microservices', 'monolith', 'architecture'],
  related: ['sd-api-design', 'sd-message-queues', 'sd-observability'],
  sources: [
    { t: 'Microservices — Martin Fowler', u: 'https://martinfowler.com/articles/microservices.html', k: 'blog', unverified: true },
    { t: 'MonolithFirst — Martin Fowler', u: 'https://martinfowler.com/bliki/MonolithFirst.html', k: 'blog', unverified: true },
    { t: 'Microservices — Wikipedia', u: 'https://en.wikipedia.org/wiki/Microservices', k: 'wiki', unverified: true }
  ]
},
{
  id: 'sd-observability',
  confidence: 'medium', checked: '2026-12',
  title: 'Observability: logs, metrics and traces',
  category: 'patterns',
  summary: 'Observability is how well you can understand what a system is doing from the outside. Metrics tell you something is wrong, traces tell you where, logs tell you why.',
  body: [
    'You cannot fix what you cannot see. **Observability** is the ability to answer new questions about a running system — “why are payments from Chennai slow since 3 pm?” — using the data it emits, without shipping new code.',
    '## The three main signals',
    '- **Metrics:** numeric time series (requests/s, error rate, p99 latency, CPU). Cheap to store and great for dashboards and alerts. Tools: Prometheus, Grafana, cloud monitoring.\n- **Logs:** timestamped event records. Use **structured** (JSON) logs with fields like request_id, user_id, latency_ms so they can be searched and aggregated. Tools: ELK/OpenSearch, Loki.\n- **Traces:** follow one request across services as a tree of **spans**, showing where time went. Tools: OpenTelemetry (the vendor-neutral standard), Jaeger, Zipkin.',
    '## What to measure',
    '- **Four golden signals** (Google SRE book): latency, traffic, errors, saturation.\n- **RED** for services: Rate, Errors, Duration. **USE** for resources: Utilisation, Saturation, Errors.\n- Business metrics too: orders per minute, payment success rate — they often catch problems technical metrics miss.',
    '## SLOs and alerting',
    '- An **SLI** (indicator) is a measurement, e.g. % of requests under 300 ms. An **SLO** (objective) is a target, e.g. 99.9% over 30 days. The gap (0.1%) is the **error budget**.\n- Alert on symptoms users feel (SLO burn rate), not on every CPU spike. Every page should be actionable.',
    '## Practical tips',
    '- Propagate a **correlation/trace id** through every hop, including queues.\n- Watch **cardinality**: a metric label per user id can explode storage costs.\n- Sample traces (keep all errors and slow ones), and set log retention by value.\n- Practise with dashboards before incidents; write runbooks; hold blameless postmortems.'
  ],
  example: 'SLO: 99.9% of UPI-payment API calls succeed in under 2 s over 30 days. At 5 million calls/day that is 150 million calls a month and an error budget of 150,000 slow or failed calls. At 4 pm the error rate jumps from 0.05% to 2%: the burn-rate alert pages on-call. A trace shows 1.8 s spent waiting on the bank-connector service; its logs show timeouts to one partner bank. On-call routes traffic for that bank to a fallback and opens an incident.',
  tags: ['observability', 'monitoring', 'sre', 'opentelemetry'],
  related: ['sd-microservices-vs-monolith', 'sd-latency-numbers', 'roadmap-devops-sre'],
  sources: [
    { t: 'Monitoring Distributed Systems — Google SRE book', u: 'https://sre.google/sre-book/monitoring-distributed-systems/', k: 'book', unverified: true },
    { t: 'OpenTelemetry documentation', u: 'https://opentelemetry.io/docs/', k: 'docs', unverified: true },
    { t: 'Observability (software) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Observability_(software)', k: 'wiki', unverified: true }
  ]
},
{
  id: 'sd-url-shortener',
  confidence: 'medium', checked: '2026-12',
  title: 'Case study: URL shortener (like bit.ly)',
  category: 'case-study',
  summary: 'Map short codes to long URLs at very high read volume. The interesting parts are generating unique short codes, a read-optimised store with caching, and redirect semantics.',
  body: [
    '## Requirements',
    '- Functional: create a short link for a long URL (optional custom alias, optional expiry); redirect short → long; basic click analytics.\n- Non-functional: very low redirect latency, high availability (a broken short link breaks every place it was shared), read-heavy (100:1 is common), links must not collide.',
    '## API and data model',
    '- `POST /v1/links {longUrl, alias?, expiresAt?}` → `{code}`; `GET /{code}` → **301** (permanent, cached by browsers — fewer hits, less analytics) or **302** (temporary — every click reaches you, better analytics).\n- Table `links(code PK, long_url, user_id, created_at, expires_at)` — a simple key-value access pattern that suits DynamoDB/Cassandra, or sharded PostgreSQL.',
    '## Generating short codes',
    '- **Base62** (a–z, A–Z, 0–9): 7 characters give 62⁷ ≈ 3.5 trillion codes.\n- Option A — **counter + base62:** a distributed id generator (ranges handed out to each server, or a Snowflake-style id) converted to base62. No collisions; codes are guessable unless shuffled.\n- Option B — **hash** (e.g. first 7 chars of base62(MD5/SHA of URL + salt)): check for collision and retry.\n- Option C — **pre-generated key service:** a background job fills a table of unused random codes; app servers grab batches. Fast and unguessable.',
    '## Read path',
    '- CDN/edge → redirect service → cache (Redis) → database. Popular links follow a power law, so a cache with even 20% of links can serve the vast majority of clicks.\n- Analytics: write click events asynchronously to a queue (Kafka) → stream processor → analytics store; never slow the redirect for analytics.',
    '## Extras worth mentioning',
    '- Abuse: malware/phishing checks on creation, rate limits per user.\n- Expiry cleanup via TTL or a background job; avoid reusing codes too soon.\n- Multi-region read replicas for global low latency.'
  ],
  example: '100 million new links/month ≈ 40 writes/s (peak ~200/s). Reads 100× → ~4,000 redirects/s average, ~20,000/s peak. Storage: 100M × 12 months × 5 years × ~500 bytes ≈ 3 TB over five years. Cache the hottest 20% of last month’s links: 20M × 500 B ≈ 10 GB — fits in one Redis node; replicate for availability.',
  tags: ['case-study', 'url-shortener', 'hashing'],
  related: ['sd-interview-framework', 'sd-caching', 'sd-cdn', 'sd-estimation'],
  sources: [
    { t: 'URL shortening — Wikipedia', u: 'https://en.wikipedia.org/wiki/URL_shortening', k: 'wiki', unverified: true },
    { t: 'Binary-to-text encoding — Wikipedia', u: 'https://en.wikipedia.org/wiki/Binary-to-text_encoding', k: 'wiki', unverified: true },
    { t: 'Snowflake ID — Wikipedia', u: 'https://en.wikipedia.org/wiki/Snowflake_ID', k: 'wiki', unverified: true }
  ]
},
{
  id: 'sd-rate-limiter-design',
  confidence: 'medium', checked: '2026-12',
  title: 'Case study: distributed rate limiter',
  category: 'case-study',
  summary: 'Design a rate limiter shared by many API servers: per-user and per-IP limits, configurable rules, sub-millisecond checks, and sensible behaviour when the limiter itself fails.',
  viz: 'token-bucket',
  body: [
    '## Requirements',
    '- Limit requests per key (user id, API key, IP, phone number) per rule, e.g. 100/min per user on `/search`, 5/hour per phone on `/otp`.\n- Shared across 50+ stateless API servers; adds < 1–2 ms latency; rules configurable without deploys.\n- Clear responses: HTTP 429 with a `Retry-After` header.',
    '## Where it runs',
    '- As **middleware** in each service, or centrally in the **API gateway**. Gateway enforcement protects everything behind it; in-service enforcement can use richer business context.',
    '## Algorithm and storage',
    '- **Token bucket** per (rule, key): store `tokens` and `last_refill_ts` in **Redis**. On each request, compute refilled tokens = min(capacity, tokens + rate × elapsed), then take one if available. Do this in a **Lua script** (or a single atomic command) so concurrent requests cannot both take the last token.\n- Alternative: **sliding window counter** with two INCR counters (current and previous minute) and a weighted sum — simple and memory-light.\n- Set key TTLs so idle users’ buckets disappear.',
    '## Scaling and failure',
    '- Shard Redis by key (consistent hashing / Redis Cluster). One check ≈ one round trip (~0.5 ms in-region).\n- **Hot keys** (one abusive IP): add a small local in-memory pre-limiter in each server.\n- **If Redis is down**: fail open (allow traffic, protect with coarse local limits) for most APIs; fail closed for sensitive ones like OTP or login.\n- Multi-region: per-region limits are usually acceptable; exact global limits need cross-region coordination and cost latency.',
    '## Rules and observability',
    '- Rules stored in a config service (YAML/DB), cached in each server, hot-reloaded.\n- Emit metrics: allowed vs rejected per rule; alert when a rule rejects unexpectedly many legitimate users.'
  ],
  example: '10 million active users, rule “100 requests/min per user”, 80,000 requests/s total. Redis memory: 10M buckets × ~100 bytes ≈ 1 GB — small. Redis load: 80,000 Lua calls/s, spread over a 6-shard cluster ≈ 13,000/s per shard, well within what a Redis node typically handles. Each check adds ~0.5–1 ms.',
  tags: ['case-study', 'rate-limiting', 'redis'],
  related: ['sd-rate-limiting', 'sd-distributed-cache', 'sd-consistent-hashing'],
  sources: [
    { t: 'Rate limiting — Wikipedia', u: 'https://en.wikipedia.org/wiki/Rate_limiting', k: 'wiki', unverified: true },
    { t: 'Token bucket — Wikipedia', u: 'https://en.wikipedia.org/wiki/Token_bucket', k: 'wiki', unverified: true },
    { t: 'Redis documentation', u: 'https://redis.io/docs/latest/', k: 'docs' }
  ]
},
{
  id: 'sd-news-feed',
  confidence: 'medium', checked: '2026-12',
  title: 'Case study: news feed',
  category: 'case-study',
  summary: 'Show each user a ranked feed of posts from accounts they follow. The core trade-off is fan-out on write (precompute feeds) vs fan-out on read (assemble at request time), with a hybrid for celebrities.',
  body: [
    '## Requirements',
    '- Users post (text/images), follow others, and see a feed of recent posts from followees, ranked. Feed loads in < 300 ms; a new post appears in followers’ feeds within seconds to a minute (eventual consistency is fine).',
    '## Fan-out on write (push)',
    '- When a user posts, a worker inserts the post id into each follower’s precomputed **feed cache** (e.g. a Redis list or a Cassandra row per user, capped at a few hundred ids).\n- Reading a feed is then one fast lookup. But a celebrity with 5 crore followers would trigger 5 crore writes per post — slow and wasteful, especially for inactive followers.',
    '## Fan-out on read (pull)',
    '- At read time, fetch recent posts from each followee and merge. Cheap writes, but reads are expensive for users who follow thousands of accounts.',
    '## Hybrid (what large systems do)',
    '- Push for normal users; **pull for celebrities** (accounts above a follower threshold), merging their recent posts at read time.\n- Skip push for inactive users; rebuild their feed when they return.',
    '## Other components',
    '- **Post service** + object storage and **CDN** for media; **social-graph store** for follows; **ranking service** (recency + engagement signals + ML models); **pagination** with cursors.\n- Counters (likes, views) are approximate and aggregated asynchronously.\n- Media upload via pre-signed URLs straight to object storage; thumbnails generated by async workers.'
  ],
  example: '20 crore (200M) DAU, each opening the feed 10 times/day → 2 billion feed reads/day ≈ 23,000/s average, ~100,000/s at peak. 1 crore new posts/day; average 200 followers → 2 billion feed inserts/day ≈ 23,000/s — manageable with Kafka-driven workers. Storing 500 post ids × 8 bytes for 20 crore users ≈ 800 GB of feed cache across a Redis/Cassandra cluster.',
  tags: ['case-study', 'news-feed', 'fan-out'],
  related: ['sd-caching', 'sd-message-queues', 'sd-cdn'],
  sources: [
    { t: 'News feed — Wikipedia', u: 'https://en.wikipedia.org/wiki/News_feed', k: 'wiki', unverified: true },
    { t: 'The System Design Primer (GitHub)', u: 'https://github.com/donnemartin/system-design-primer', k: 'reference', unverified: true }
  ]
},
{
  id: 'sd-chat-app',
  checked: '2026-12',
  title: 'Case study: chat app (like WhatsApp)',
  category: 'case-study',
  summary: 'Deliver one-to-one and group messages in real time over persistent connections, store them reliably, show delivery/read ticks and presence, and keep working on flaky mobile networks.',
  body: [
    '## Requirements',
    '- 1:1 and group chat (groups of around a thousand members or more (WhatsApp’s limit has been raised several times; check the current figure)), sent/delivered/read ticks, online/last-seen, media sharing, push notifications when offline, message history on new devices. Very low latency; never lose an acknowledged message.\n- Scale reference: WhatsApp reported 2 billion users (February 2020) and roughly 100 billion messages a day (October 2020).',
    '## Connections',
    '- Each online client keeps a long-lived connection (**WebSocket** or a custom protocol over TCP/TLS) to a **chat gateway** server. A gateway can hold hundreds of thousands of mostly idle connections.\n- A **session/presence service** (in Redis) maps user_id → gateway server, so any server can route a message to the recipient’s gateway.',
    '## Sending a message',
    '- Client sends {client_msg_id, chat_id, body}. Gateway → chat service assigns a server id/timestamp, **persists** it (Cassandra/HBase partitioned by chat_id), then acks the sender (single tick).\n- If the recipient is online, push it through their gateway; their ack marks it delivered (double tick). If offline, store in their pending queue and send a push notification (FCM/APNs).\n- The client_msg_id makes retries idempotent; per-chat sequence numbers keep ordering.',
    '## Groups, media and encryption',
    '- Small groups: fan out to each member’s connection or pending queue. Large groups/channels: fan out on read.\n- Media goes to object storage via upload URLs; the message carries only a reference; a CDN serves downloads.\n- **End-to-end encryption** (WhatsApp uses the Signal protocol): the server routes ciphertext it cannot read, so features like server-side search are not possible.',
    '## Reliability',
    '- Reconnect with backoff; on reconnect, sync missed messages since the last seen sequence number.\n- Presence updates are expensive at scale — batch them and send only to users who are currently looking.'
  ],
  example: '50 crore (500M) DAU each send 40 messages/day = 20 billion messages/day ≈ 230,000 messages/s average, maybe 1 million/s at peak (festival greetings at midnight on New Year are a classic spike). At ~100 bytes of metadata + text per message, that is about 2 TB/day before replication. With 5 crore concurrent connections and ~5 lakh connections per gateway, you need ~100 gateway servers, plus headroom.',
  tags: ['case-study', 'chat', 'websocket', 'real-time'],
  related: ['sd-notification-service', 'sd-sql-vs-nosql', 'sd-idempotency'],
  sources: [
    { t: 'WebSocket — Wikipedia', u: 'https://en.wikipedia.org/wiki/WebSocket', k: 'wiki', unverified: true },
    { t: 'RFC 6455: The WebSocket Protocol', u: 'https://www.rfc-editor.org/rfc/rfc6455', k: 'reference', unverified: true },
    { t: 'WhatsApp — Wikipedia', u: 'https://en.wikipedia.org/wiki/WhatsApp', k: 'wiki', unverified: true },
    { t: 'Two Billion Users — Connecting the World Privately (WhatsApp/Meta, 2020)', u: 'https://about.fb.com/news/2020/02/two-billion-users/', k: 'official' }
  ]
},
{
  id: 'sd-ride-hailing',
  checked: '2026-12',
  title: 'Case study: ride-hailing (Ola/Uber)',
  category: 'case-study',
  summary: 'Match riders with nearby drivers in seconds. The hard parts are ingesting a flood of driver location updates, fast geospatial search, a reliable trip state machine and surge pricing.',
  body: [
    '## Requirements',
    '- Riders see nearby cabs, request a ride, get matched within seconds, track the driver live, pay at the end. Drivers stream location every few seconds.\n- Matching must not assign one driver to two riders. Location data is high-volume but short-lived.',
    '## Location ingestion',
    '- Driver apps send GPS updates every ~4 seconds to a **location service** (via a persistent connection or lightweight HTTP).\n- Keep only the latest location in memory: an in-memory geospatial index (Redis GEO, or custom) partitioned by city/region. Stream raw updates to Kafka for analytics, ETA models and trip history.',
    '## Geospatial search',
    '- Divide the map into cells: **geohash** (base32 strings where shared prefixes mean nearby), Google’s **S2** cells or Uber’s **H3** hexagons.\n- To find drivers near a rider: look up the rider’s cell and its neighbours, filter by vehicle type and availability, then rank by **ETA** (road distance, not straight-line distance — Bengaluru traffic makes this crucial).',
    '## Matching and trip lifecycle',
    '- Dispatch offers the ride to the best driver(s); the driver has ~15 s to accept. Use a lock or conditional update on the driver’s state (AVAILABLE → OFFERED) so two dispatchers cannot assign the same driver.\n- Trip is a **state machine**: REQUESTED → ACCEPTED → ARRIVED → IN_PROGRESS → COMPLETED/CANCELLED, persisted in a strongly consistent database.',
    '## Pricing, payments and safety',
    '- Fare = base + per km + per minute, multiplied by a **surge** factor computed per cell from demand/supply ratios every minute or so.\n- Payments (UPI, cards, wallet, cash) via an idempotent payment service after the trip.\n- Safety features: trip sharing, SOS button, driver verification — mention them; interviewers in India often ask.'
  ],
  example: 'A city with 1 lakh online drivers each sending a location every 4 s → 25,000 updates/s for that city; ~5 cities like it → ~125,000 updates/s. Each latest location is ~50 bytes → 5 lakh drivers × 50 B = 25 MB — easily in memory. Ride requests: 20 lakh rides/day ≈ 23/s average, ~150/s at office-hour peaks; each search scans the rider’s geohash cell plus 8 neighbours (~1 km² each).',
  tags: ['case-study', 'geospatial', 'matching'],
  related: ['sd-sharding', 'sd-message-queues', 'sd-payment-system'],
  sources: [
    { t: 'Geohash — Wikipedia', u: 'https://en.wikipedia.org/wiki/Geohash', k: 'wiki' },
    { t: 'H3: hexagonal hierarchical geospatial indexing', u: 'https://h3geo.org/', k: 'docs', unverified: true },
    { t: 'Redis documentation', u: 'https://redis.io/docs/latest/', k: 'docs' },
    { t: 'H3: Uber’s hexagonal hierarchical spatial index — Uber Engineering', u: 'https://www.uber.com/us/en/blog/h3/', k: 'blog' }
  ]
},
{
  id: 'sd-payment-system',
  checked: '2026-12',
  title: 'Case study: UPI-like payment system',
  category: 'case-study',
  summary: 'Move money between bank accounts in seconds, exactly once, with a trustworthy ledger. Correctness beats availability: idempotency, a double-entry ledger, timeouts with status checks, and reconciliation are the core.',
  body: [
    '**UPI** (Unified Payments Interface), launched by NPCI in 2016, lets users pay from a bank account using a virtual payment address (VPA, like name@bank) through apps such as PhonePe, Google Pay and Paytm. It has processed over 10 billion transactions a month since 2023. Interview prompts are usually “design a UPI-like system” or “design a payment app on top of UPI”.',
    '## Actors in a UPI-style flow',
    '- **Payer app (PSP)** → **central switch** (NPCI in UPI) → **payer’s bank** (debit) → **payee’s bank** (credit) → responses flow back. The user authorises with a UPI PIN, which is encrypted on the device and verified by the issuing bank.',
    '## Core design principles',
    '- **Idempotency everywhere:** every transaction has a globally unique reference id; any participant receiving a duplicate returns the original result.\n- **Timeouts and status checks, not blind retries:** if the bank does not respond in time, the transaction is marked PENDING and the app polls a status API; reversal flows handle debits that succeeded without a matching credit.\n- **State machine** for each transaction: INITIATED → DEBIT_PENDING → DEBITED → CREDIT_PENDING → SUCCESS, or FAILED/REVERSED — persisted before every external call.',
    '## The ledger',
    '- **Double-entry bookkeeping:** every movement is recorded as a debit to one account and an equal credit to another, in one ACID transaction; balances are derived from (or reconciled against) the entries. Entries are **append-only** — corrections are new entries, never edits.\n- A relational database (sharded by account) is common because transactions and constraints matter more than raw throughput.',
    '## Reconciliation, risk and compliance',
    '- Daily (and intra-day) **reconciliation** compares your records with the switch’s and banks’ settlement files and flags mismatches.\n- **Fraud/risk checks** (velocity limits, device binding, anomaly models) run inline within a tight latency budget.\n- India-specific: RBI requires payment system data to be stored in India; check current NPCI/RBI rules for limits and dispute timelines.',
    '## Scaling',
    '- Spikes on salary days, festive sales and at month-end. Scale stateless API and switch layers horizontally; shard ledgers by account; use queues for notifications and analytics but **never** for the synchronous money path’s source of truth.'
  ],
  example: 'Target: 50 crore (500M) transactions/day ≈ 5,800/s average, ~20,000/s at festive peaks. Each transaction writes ~4 ledger rows (debit/credit at both PSP and bank levels) → ~80,000 row inserts/s at peak, across, say, 32 ledger shards ≈ 2,500 inserts/s each. A bank timeout after 30 s leaves ₹2,000 in PENDING; the status-check job asks the bank every 30 s; if the debit succeeded but the credit failed, an automatic reversal returns the money, typically within the timeline NPCI rules specify.',
  tags: ['case-study', 'payments', 'upi', 'ledger'],
  related: ['sd-idempotency', 'sd-consistency-patterns', 'sd-cap-pacelc'],
  sources: [
    { t: 'Unified Payments Interface — Wikipedia', u: 'https://en.wikipedia.org/wiki/Unified_Payments_Interface', k: 'wiki' },
    { t: 'NPCI — National Payments Corporation of India', u: 'https://www.npci.org.in/', k: 'official' },
    { t: 'Double-entry bookkeeping — Wikipedia', u: 'https://en.wikipedia.org/wiki/Double-entry_bookkeeping', k: 'wiki', unverified: true }
  ]
},
{
  id: 'sd-notification-service',
  confidence: 'medium', checked: '2026-12',
  title: 'Case study: notification service',
  category: 'case-study',
  summary: 'Send push, SMS, email and WhatsApp notifications for many product teams: one API, user preferences, templates, rate limits, retries with provider failover, and no duplicate OTPs.',
  body: [
    '## Requirements',
    '- Internal teams call one API: “send template X to user Y on channels [push, sms, email]”. Supports transactional (OTP, order shipped — urgent) and promotional (sale campaigns — bulk, can wait) messages.\n- Respect user preferences, quiet hours and regulations. In India, commercial SMS must follow TRAI’s DLT (distributed ledger) registration rules for senders and templates — check current rules.',
    '## Architecture',
    '- **Notification API** validates the request, checks the user’s preferences and opt-outs, renders the **template** (with language/locale), and publishes a job to a **queue per channel and priority** (e.g. `sms-high`, `sms-bulk`).\n- **Channel workers** consume jobs and call providers: FCM/APNs for push, SMS gateways, email (SMTP/API), WhatsApp Business API.\n- A **status store** records each notification’s state (queued → sent → delivered/failed) from provider callbacks (webhooks).',
    '## Reliability',
    '- At-least-once processing + **idempotency key** per notification so a retry never sends two OTPs.\n- **Retries with backoff**; **provider failover** — if SMS provider A’s error rate spikes, route to provider B.\n- Dead-letter queue for permanent failures; dashboards per provider.',
    '## Protecting users and the system',
    '- **Priority isolation:** a 2-crore-user campaign must never delay OTPs — separate queues and worker pools.\n- **Rate limits** per user (no more than N promotional messages per day) and per provider (their throughput caps).\n- Deduplicate and collapse (“5 new messages” instead of five pushes).\n- Track opens/clicks for analytics; drop invalid device tokens reported by FCM/APNs.'
  ],
  example: 'Normal load: 5,000 transactional messages/s. A Diwali campaign adds 2 crore (20M) pushes to send within 1 hour → ~5,600/s extra on the bulk queue. OTP queue has dedicated workers with a 3-second delivery target; bulk workers are capped so provider limits are not exceeded. If SMS provider A returns errors for 5% of requests over 1 minute, the router shifts OTP traffic to provider B.',
  tags: ['case-study', 'notifications', 'queues'],
  related: ['sd-message-queues', 'sd-rate-limiting', 'sd-idempotency'],
  sources: [
    { t: 'Firebase Cloud Messaging', u: 'https://firebase.google.com/docs/cloud-messaging', k: 'docs', unverified: true },
    { t: 'Push technology — Wikipedia', u: 'https://en.wikipedia.org/wiki/Push_technology', k: 'wiki', unverified: true },
    { t: 'Telecom Regulatory Authority of India (TRAI)', u: 'https://www.trai.gov.in/', k: 'gov', unverified: true }
  ]
},
{
  id: 'sd-search-autocomplete',
  confidence: 'medium', checked: '2026-12',
  title: 'Case study: search autocomplete',
  category: 'case-study',
  summary: 'Return the top suggestions for a typed prefix within about 100 ms. Precompute top-k completions per prefix offline, serve them from memory, and update them as query trends change.',
  body: [
    '## Requirements',
    '- As a user types “iph”, show the top 5–10 suggestions (“iphone 16”, “iphone cover”…) ranked by popularity, personalisation and freshness. Latency target ~50–100 ms end to end, so the server budget is a few ms.\n- Read-heavy: every keystroke is a request (debounce on the client to about one call per 100–200 ms).',
    '## Data structure',
    '- A **trie** (prefix tree) where each node is a prefix. Walking to the node for “iph” and collecting the most popular completions below it is slow if done at query time.\n- Optimisation: store the **precomputed top-k list at every node**. Lookup is then O(length of prefix). Memory grows, so cap prefix length and prune rare queries.\n- Simpler alternative at moderate scale: a key-value map prefix → top-k list in Redis, or a search engine’s completion suggester.',
    '## Building and updating',
    '- Log queries → Kafka → batch or streaming aggregation computes counts per query (with time decay so trending queries rise quickly).\n- Periodically (say every 15 minutes to daily) build new tries/maps and swap them in atomically; a separate fast path can inject trending items.\n- Filter offensive or unsafe suggestions before publishing.',
    '## Serving',
    '- Shard by prefix (e.g. first one or two characters, balanced by traffic) and replicate each shard. Cache very short prefixes (“a”, “i”) everywhere — they are the hottest.\n- Personalisation: merge global suggestions with the user’s own recent searches on the client or in a thin layer.\n- Multilingual India: support transliteration (“kurta” typed in Latin script for Hindi queries) and regional languages.'
  ],
  example: '1 crore (10M) searches/day, average 8 characters typed, debounced to ~4 requests per search → 4 crore requests/day ≈ 460/s average, ~3,000/s peak. Index 50 lakh distinct queries; with ~20 average prefixes each and top-10 lists of ids, the prefix map is roughly 5M × 20 × 10 × 8 bytes ≈ 8 GB before deduplication — fits in memory on a few replicated servers.',
  tags: ['case-study', 'search', 'trie'],
  related: ['sd-caching', 'sd-message-queues', 'roadmap-frontend-engineer'],
  sources: [
    { t: 'Trie — Wikipedia', u: 'https://en.wikipedia.org/wiki/Trie', k: 'wiki', unverified: true },
    { t: 'Autocomplete — Wikipedia', u: 'https://en.wikipedia.org/wiki/Autocomplete', k: 'wiki', unverified: true }
  ]
},
{
  id: 'sd-video-streaming',
  confidence: 'medium', checked: '2026-12',
  title: 'Case study: live cricket streaming',
  category: 'case-study',
  summary: 'Stream a live match to crores of concurrent viewers. Video is encoded into adaptive bitrate segments and pushed through CDNs; the backend must survive sudden spikes of logins and API calls when a wicket falls.',
  body: [
    'Indian streaming platforms have reported record peaks of several crore concurrent viewers during big cricket matches. Video bytes are the easy part to explain and the hard part to pay for: nearly all of it is served by CDNs. The surprising failure mode is often the **API backend** — login, entitlement, home page — which gets hammered when everyone opens the app at the toss or reconnects after an outage.',
    '## Video pipeline',
    '- Camera feed → **ingest** → **transcoding** into several renditions (e.g. 240p to 1080p, different bitrates) → **packaging** into short segments (2–6 s) with playlists: **HLS** (HTTP Live Streaming) or **MPEG-DASH**.\n- Players use **adaptive bitrate (ABR)**: they measure bandwidth and switch renditions segment by segment, so a viewer on a train drops to 360p instead of buffering.\n- Segments are plain HTTP files → perfect for **CDN** caching. Multiple CDNs plus ISP-embedded caches carry the load.',
    '## Latency vs scale',
    '- Standard HLS can lag live by tens of seconds; low-latency HLS/DASH and shorter segments cut this to a few seconds at higher cost. Spoilers from WhatsApp messages are a real product concern.',
    '## Backend for spikes',
    '- **Pre-scale** before the match from historical data and the match schedule; autoscaling is too slow for a jump of millions in minutes.\n- **Graceful degradation:** when overloaded, turn off non-essential features (personalised rows, recommendations, comments) and serve a static cached home page. Prioritise “play the stream” above everything.\n- Cache entitlement checks; use signed CDN URLs/tokens so the backend is not hit per segment.\n- Load test at 1.5–2× expected peak; practise game days.',
    '## Other pieces',
    '- DRM (digital rights management) for premium content, ad insertion (server-side ad stitching), concurrency limits per account, and real-time analytics of concurrency and buffering ratio by ISP and city.'
  ],
  example: '2 crore (20M) concurrent viewers at an average of 1.5 Mbps = 30 Tbps of egress — far beyond any single data centre, so it must be spread across multiple CDNs and ISP caches. With 4-second segments, each viewer requests one segment every 4 s → 50 lakh segment requests/s, nearly all CDN hits; the origin sees only a few requests per rendition per edge. If 30% of viewers reopen the app after a stream glitch, that is 60 lakh logins/home-page loads within a minute (~1 lakh/s) — the backend must have been pre-scaled for it.',
  tags: ['case-study', 'video', 'cdn', 'streaming'],
  related: ['sd-cdn', 'sd-scaling', 'sd-load-balancers'],
  sources: [
    { t: 'HTTP Live Streaming — Wikipedia', u: 'https://en.wikipedia.org/wiki/HTTP_Live_Streaming', k: 'wiki' },
    { t: 'Dynamic Adaptive Streaming over HTTP — Wikipedia', u: 'https://en.wikipedia.org/wiki/Dynamic_Adaptive_Streaming_over_HTTP', k: 'wiki', unverified: true },
    { t: 'RFC 8216: HTTP Live Streaming', u: 'https://www.rfc-editor.org/rfc/rfc8216', k: 'reference' }
  ]
},
{
  id: 'sd-distributed-cache',
  checked: '2026-12',
  title: 'Case study: distributed cache',
  category: 'case-study',
  summary: 'Build an in-memory key-value cache spread over many nodes: partition keys with consistent hashing, evict with LRU, replicate for availability, and handle hot keys and node failures.',
  viz: 'consistent-hashing',
  body: [
    '## Requirements',
    '- `get(key)`, `set(key, value, ttl)`, `delete(key)` with sub-millisecond latency; hundreds of GB to TBs of data; hundreds of thousands to millions of ops/s; survives node failures (a cache miss is acceptable, an outage is not).',
    '## Single node',
    '- A hash table for O(1) lookup plus a **doubly linked list** for **LRU** ordering — move an item to the front on access, evict from the tail when memory is full. (Redis uses an approximated LRU/LFU by sampling.)\n- Expiry: lazy (check TTL on read) plus a periodic sweeper.\n- Single-threaded event loop (Redis-style) avoids locks; or multi-threaded with striped locks (Memcached-style).',
    '## Partitioning',
    '- **Consistent hashing** with virtual nodes so adding a node moves only ~1/N of keys (try the visual). Redis Cluster uses a related idea: 16,384 **hash slots** assigned to nodes.\n- Routing: smart clients that know the slot map, or a proxy layer.',
    '## Replication and failure',
    '- Each partition has a primary and one or more replicas (asynchronous replication). On primary failure, a replica is promoted (via gossip/failure detection or a coordinator).\n- Accept that a failover may lose the last few writes — it is a cache; the database is the source of truth.',
    '## Hard problems',
    '- **Hot keys:** replicate hot keys to multiple nodes or add a tiny local cache in app servers.\n- **Big values:** split or compress; avoid multi-MB values blocking a single-threaded server.\n- **Stampedes** on popular expiring keys: request coalescing, early refresh, jittered TTLs.\n- **Cold start** after a mass restart: warm the cache gradually or throttle traffic to the database.'
  ],
  example: 'Data: 1.5 TB of hot data with 30% overhead ≈ 2 TB of RAM. With 64 GB usable per node, you need ~32 primaries; add 1 replica each → 64 nodes. Load: 2 million ops/s ÷ 32 primaries ≈ 62,500 ops/s per primary — comfortable for an in-memory store. Adding a 33rd primary moves ~1/33 ≈ 3% of keys.',
  tags: ['case-study', 'cache', 'redis', 'lru'],
  related: ['sd-caching', 'sd-consistent-hashing', 'sd-replication'],
  sources: [
    { t: 'Distributed cache — Wikipedia', u: 'https://en.wikipedia.org/wiki/Distributed_cache', k: 'wiki', unverified: true },
    { t: 'Redis documentation', u: 'https://redis.io/docs/latest/', k: 'docs' },
    { t: 'Memcached', u: 'https://memcached.org/', k: 'official', unverified: true }
  ]
}
);
