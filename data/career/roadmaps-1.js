/* data/career/roadmaps-1.js — collection: roadmaps (skills roadmaps for common tech roles in India) */
window.SITE.roadmaps.push(
{
  id: 'roadmap-backend-engineer',
  title: 'Backend engineer (Java/Spring or Go)',
  role: 'Builds the APIs, services and databases behind apps — the a very common entry role at Indian product companies and GCCs',
  summary: 'From one programming language and SQL to production-grade services: REST APIs, databases, caching, queues, testing, observability and enough system design to clear SDE-2 interviews.',
  stages: [
    { t: 'Foundations: one language, done properly', d: 'Pick **Java** (widely used in enterprise, fintech and GCCs) or **Go** (popular at newer startups and infra teams). Go deep in one before touching the second.', items: [
      { id: 'lang-basics', t: 'Core syntax, types, control flow, functions', d: 'Write small console programs until the syntax is boring.', r: [ { t: 'Learn Java — dev.java', u: 'https://dev.java/learn/', k: 'docs' }, { t: 'A Tour of Go', u: 'https://go.dev/tour/', k: 'docs' } ] },
      { id: 'oop-and-interfaces', t: 'Classes/structs, interfaces, composition', d: 'Java: classes, inheritance, interfaces, generics. Go: structs, methods, implicit interfaces.', r: [ { t: 'The Java Tutorials (Oracle)', u: 'https://docs.oracle.com/javase/tutorial/', k: 'docs' }, { t: 'Effective Go', u: 'https://go.dev/doc/effective_go', k: 'docs' } ] },
      { id: 'collections', t: 'Collections: lists, maps, sets and their costs', d: 'Know HashMap/ArrayList (Java) or slices/maps (Go) and their Big-O.', r: [ { t: 'Collections trail — The Java Tutorials', u: 'https://docs.oracle.com/javase/tutorial/collections/', k: 'docs' } ] },
      { id: 'errors-and-testing', t: 'Error handling and unit tests', d: 'Exceptions vs returned errors; write tests from day one with JUnit or Go’s testing package.', r: [ { t: 'JUnit 5 User Guide', u: 'https://junit.org/junit5/docs/current/user-guide/', k: 'docs' }, { t: 'Go testing package', u: 'https://pkg.go.dev/testing', k: 'docs' } ] },
      { id: 'git', t: 'Git: branches, commits, pull requests, rebasing', r: [ { t: 'Pro Git book (free)', u: 'https://git-scm.com/book/en/v2', k: 'book' } ] },
      { id: 'dsa-core', t: 'Data structures & algorithms for interviews', d: 'Arrays, hashing, two pointers, trees, graphs, heaps, basic DP — practise 150–250 problems over a few months.', r: [ { t: 'Big O notation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Big_O_notation', k: 'wiki' } ] }
    ] },
    { t: 'Web and HTTP fundamentals', d: 'A backend engineer is first a good HTTP citizen.', items: [
      { id: 'http-basics', t: 'HTTP methods, status codes, headers, cookies', r: [ { t: 'An overview of HTTP — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview', k: 'docs' }, { t: 'RFC 9110: HTTP Semantics', u: 'https://www.rfc-editor.org/rfc/rfc9110', k: 'reference' } ] },
      { id: 'rest-api-design', t: 'REST API design: resources, pagination, versioning, errors', r: [ { t: 'OpenAPI Specification', u: 'https://swagger.io/specification/', k: 'docs' } ] },
      { id: 'networking-basics', t: 'TCP, DNS, TLS — what happens when you call an API', r: [ { t: 'Cloudflare Learning Center', u: 'https://www.cloudflare.com/learning/', k: 'reference' } ] },
      { id: 'first-service', t: 'Build a CRUD service with Spring Boot or Go net/http', d: 'Example: a “library” API with books, members and loans.', r: [ { t: 'Spring Guides: Building a RESTful Web Service', u: 'https://spring.io/guides/gs/rest-service/', k: 'docs' }, { t: 'Go net/http package', u: 'https://pkg.go.dev/net/http', k: 'docs' } ] },
      { id: 'build-tools', t: 'Build tools and dependencies: Maven/Gradle or Go modules', r: [ { t: 'Maven: Getting Started', u: 'https://maven.apache.org/guides/getting-started/', k: 'docs' }, { t: 'Go Modules Reference', u: 'https://go.dev/ref/mod', k: 'docs' } ] }
    ] },
    { t: 'Data: SQL, NoSQL and caching', items: [
      { id: 'sql', t: 'SQL: joins, group by, subqueries, window functions', r: [ { t: 'PostgreSQL tutorial', u: 'https://www.postgresql.org/docs/current/tutorial.html', k: 'docs' }, { t: 'SQLBolt interactive lessons', u: 'https://sqlbolt.com/', k: 'course' } ] },
      { id: 'indexes-transactions', t: 'Indexes, transactions, isolation levels, locking', d: 'Why a query is slow; what READ COMMITTED vs SERIALIZABLE means.', r: [ { t: 'PostgreSQL: Indexes', u: 'https://www.postgresql.org/docs/current/indexes.html', k: 'docs' }, { t: 'PostgreSQL: Concurrency Control (MVCC)', u: 'https://www.postgresql.org/docs/current/mvcc.html', k: 'docs' } ] },
      { id: 'orm', t: 'ORM / data access: Spring Data JPA, or sqlc/database/sql in Go', d: 'Learn the N+1 query problem and how to spot it.', r: [ { t: 'Spring Data JPA', u: 'https://spring.io/projects/spring-data-jpa', k: 'docs' } ] },
      { id: 'redis-caching', t: 'Caching with Redis: cache-aside, TTLs, eviction', r: [ { t: 'Redis documentation', u: 'https://redis.io/docs/latest/', k: 'docs' } ] },
      { id: 'nosql', t: 'When NoSQL fits: key-value, document, wide-column', r: [ { t: 'NoSQL — Wikipedia', u: 'https://en.wikipedia.org/wiki/NoSQL', k: 'wiki' } ] }
    ] },
    { t: 'Production readiness', d: 'What separates a toy project from something you can run for real users.', items: [
      { id: 'auth', t: 'Authentication & authorisation: sessions, JWT, OAuth 2.0', r: [ { t: 'Spring Security', u: 'https://spring.io/projects/spring-security', k: 'docs' }, { t: 'OAuth 2.0 — oauth.net', u: 'https://oauth.net/2/', k: 'reference' } ] },
      { id: 'security-basics', t: 'OWASP Top 10 and API security', d: 'SQL injection, broken access control, secrets in code.', r: [ { t: 'OWASP Top Ten', u: 'https://owasp.org/www-project-top-ten/', k: 'reference' }, { t: 'OWASP API Security Project', u: 'https://owasp.org/www-project-api-security/', k: 'reference' } ] },
      { id: 'docker', t: 'Containerise your service with Docker', r: [ { t: 'Docker: Get started', u: 'https://docs.docker.com/get-started/', k: 'docs' } ] },
      { id: 'ci', t: 'CI pipeline: build, test, lint on every pull request', r: [ { t: 'GitHub Actions documentation', u: 'https://docs.github.com/en/actions', k: 'docs' } ] },
      { id: 'observability', t: 'Logs, metrics, traces; health checks', r: [ { t: 'OpenTelemetry docs', u: 'https://opentelemetry.io/docs/', k: 'docs' }, { t: 'Prometheus overview', u: 'https://prometheus.io/docs/introduction/overview/', k: 'docs' } ] },
      { id: 'twelve-factor', t: 'Config, environments and the Twelve-Factor App', r: [ { t: 'The Twelve-Factor App', u: 'https://12factor.net/', k: 'reference' } ] }
    ] },
    { t: 'Distributed systems and concurrency', items: [
      { id: 'concurrency', t: 'Concurrency: threads/executors (Java) or goroutines/channels (Go)', r: [ { t: 'Concurrency trail — The Java Tutorials', u: 'https://docs.oracle.com/javase/tutorial/essential/concurrency/', k: 'docs' }, { t: 'Go Concurrency Patterns: Pipelines', u: 'https://go.dev/blog/pipelines', k: 'blog' } ] },
      { id: 'messaging', t: 'Message queues and event streaming: Kafka, RabbitMQ', r: [ { t: 'Apache Kafka documentation', u: 'https://kafka.apache.org/documentation/', k: 'docs' }, { t: 'RabbitMQ tutorials', u: 'https://www.rabbitmq.com/tutorials', k: 'docs' } ] },
      { id: 'grpc', t: 'gRPC and Protocol Buffers for service-to-service calls', r: [ { t: 'Introduction to gRPC', u: 'https://grpc.io/docs/what-is-grpc/introduction/', k: 'docs' }, { t: 'Protocol Buffers', u: 'https://protobuf.dev/', k: 'docs' } ] },
      { id: 'resilience', t: 'Timeouts, retries with backoff, circuit breakers, idempotency', r: [ { t: 'Resilience4j', u: 'https://resilience4j.readme.io/', k: 'docs' } ] },
      { id: 'microservices', t: 'Monolith vs microservices trade-offs', r: [ { t: 'Microservices — Martin Fowler', u: 'https://martinfowler.com/articles/microservices.html', k: 'blog' } ] }
    ] },
    { t: 'System design and interview readiness', items: [
      { id: 'sd-primer', t: 'System design fundamentals: scaling, caching, sharding, CAP', d: 'Work through this site’s system-design primer, then the open-source primer below.', r: [ { t: 'The System Design Primer (GitHub)', u: 'https://github.com/donnemartin/system-design-primer', k: 'reference' } ] },
      { id: 'sd-cases', t: 'Practise 8–10 case studies out loud (URL shortener, feed, chat, payments)', r: [ { t: 'The System Design Primer (GitHub)', u: 'https://github.com/donnemartin/system-design-primer', k: 'reference' } ] },
      { id: 'capstone', t: 'Capstone: a deployed service with auth, DB, cache, queue, CI and dashboards', d: 'Put the link and a short design doc in your resume.', r: [ { t: 'Docker: Get started', u: 'https://docs.docker.com/get-started/', k: 'docs' } ] },
      { id: 'mock-interviews', t: 'Mock interviews: coding, LLD (low-level design) and HLD rounds', d: 'LLD = class design for a parking lot, splitwise, etc.; HLD = distributed system design.', r: [ { t: 'The System Design Primer (GitHub)', u: 'https://github.com/donnemartin/system-design-primer', k: 'reference' } ] }
    ] }
  ],
  tags: ['backend', 'java', 'go', 'spring'],
  related: ['sd-interview-framework', 'sd-caching', 'sd-message-queues', 'checklist-coding-round'],
  sources: [
    { t: 'Learn Java — dev.java (Oracle)', u: 'https://dev.java/learn/', k: 'docs', unverified: true },
    { t: 'Go documentation', u: 'https://go.dev/doc/', k: 'docs' },
    { t: 'Spring Boot project page', u: 'https://spring.io/projects/spring-boot', k: 'docs', unverified: true }
  ],
  confidence: 'medium',
  checked: '2026-12'
},
{
  id: 'roadmap-frontend-engineer',
  title: 'Frontend engineer',
  role: 'Builds the part of web apps users see and touch: UI, interactivity, accessibility and performance',
  summary: 'HTML, CSS and JavaScript first, then TypeScript and React, then the skills that make you senior: performance, accessibility, testing and architecture.',
  stages: [
    { t: 'The web platform', d: 'Frameworks change every few years; the platform does not. Do not skip this.', items: [
      { id: 'html', t: 'Semantic HTML: headings, landmarks, forms, tables', r: [ { t: 'HTML — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/HTML', k: 'docs' } ] },
      { id: 'css-layout', t: 'CSS: box model, flexbox, grid, responsive design', r: [ { t: 'CSS — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/CSS', k: 'docs' }, { t: 'Learn CSS — web.dev', u: 'https://web.dev/learn/css', k: 'course' } ] },
      { id: 'javascript', t: 'JavaScript: types, scope, closures, this, prototypes', r: [ { t: 'JavaScript Guide — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide', k: 'docs' }, { t: 'The Modern JavaScript Tutorial', u: 'https://javascript.info/', k: 'course' } ] },
      { id: 'async-js', t: 'Async JavaScript: promises, async/await, the event loop, fetch', r: [ { t: 'Fetch API — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API', k: 'docs' } ] },
      { id: 'dom', t: 'The DOM and browser events', r: [ { t: 'Document Object Model — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model', k: 'docs' } ] },
      { id: 'git-npm', t: 'Git, npm and the command line', r: [ { t: 'Pro Git book (free)', u: 'https://git-scm.com/book/en/v2', k: 'book' }, { t: 'npm Docs', u: 'https://docs.npmjs.com/', k: 'docs' } ] }
    ] },
    { t: 'TypeScript and a framework', items: [
      { id: 'typescript', t: 'TypeScript: types, interfaces, generics, narrowing', r: [ { t: 'TypeScript Handbook', u: 'https://www.typescriptlang.org/docs/handbook/intro.html', k: 'docs' } ] },
      { id: 'react', t: 'React: components, props, state, hooks, effects', d: 'React is among the most requested frameworks in job listings; Angular is also common in services firms and enterprises.', r: [ { t: 'Learn React — react.dev', u: 'https://react.dev/learn', k: 'docs' } ] },
      { id: 'state-data', t: 'State and server data: context, Redux Toolkit or TanStack Query', r: [ { t: 'Redux docs', u: 'https://redux.js.org/', k: 'docs' }, { t: 'TanStack Query', u: 'https://tanstack.com/query/latest', k: 'docs' } ] },
      { id: 'routing-forms', t: 'Routing, forms and validation', r: [ { t: 'Web forms — MDN', u: 'https://developer.mozilla.org/en-US/docs/Learn/Forms', k: 'docs' } ] },
      { id: 'tooling', t: 'Build tooling: Vite, bundling, linting, formatting', r: [ { t: 'Vite guide', u: 'https://vite.dev/guide/', k: 'docs' } ] }
    ] },
    { t: 'Quality: accessibility, performance, security', items: [
      { id: 'a11y', t: 'Accessibility: keyboard, screen readers, contrast, ARIA (sparingly)', r: [ { t: 'Accessibility — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility', k: 'docs' }, { t: 'WCAG overview — W3C WAI', u: 'https://www.w3.org/WAI/standards-guidelines/wcag/', k: 'official' } ] },
      { id: 'web-vitals', t: 'Performance: Core Web Vitals (LCP, INP, CLS), images, code splitting', d: 'Test on a mid-range Android phone over 4G — that is typical of many Indian users.', r: [ { t: 'Web Vitals — web.dev', u: 'https://web.dev/articles/vitals', k: 'docs' }, { t: 'Lighthouse overview', u: 'https://developer.chrome.com/docs/lighthouse/overview', k: 'docs' } ] },
      { id: 'http-caching-cors', t: 'HTTP caching and CORS', r: [ { t: 'HTTP caching — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching', k: 'docs' }, { t: 'CORS — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS', k: 'docs' } ] },
      { id: 'fe-security', t: 'Frontend security: XSS, CSRF, Content Security Policy', r: [ { t: 'Web security — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/Security', k: 'docs' }, { t: 'Cross Site Scripting — OWASP', u: 'https://owasp.org/www-community/attacks/xss/', k: 'reference' } ] },
      { id: 'devtools', t: 'Debugging with browser DevTools', r: [ { t: 'Chrome DevTools', u: 'https://developer.chrome.com/docs/devtools', k: 'docs' } ] }
    ] },
    { t: 'Testing', items: [
      { id: 'unit-tests', t: 'Unit and component tests: Vitest/Jest + Testing Library', r: [ { t: 'Vitest guide', u: 'https://vitest.dev/guide/', k: 'docs' }, { t: 'Testing Library docs', u: 'https://testing-library.com/docs/', k: 'docs' } ] },
      { id: 'e2e-tests', t: 'End-to-end tests with Playwright', r: [ { t: 'Playwright: Getting started', u: 'https://playwright.dev/docs/intro', k: 'docs' } ] },
      { id: 'visual-a11y-tests', t: 'Automated accessibility checks in CI', r: [ { t: 'Evaluating web accessibility — W3C WAI', u: 'https://www.w3.org/WAI/test-evaluate/', k: 'official' } ] },
      { id: 'ci-fe', t: 'CI: lint, type-check, test and preview deploys per pull request', r: [ { t: 'GitHub Actions documentation', u: 'https://docs.github.com/en/actions', k: 'docs' } ] }
    ] },
    { t: 'Senior frontend', items: [
      { id: 'ssr', t: 'Rendering strategies: CSR, SSR, SSG, streaming (Next.js)', r: [ { t: 'Next.js Learn', u: 'https://nextjs.org/learn', k: 'course' } ] },
      { id: 'pwa', t: 'Progressive Web Apps and offline support', r: [ { t: 'Progressive web apps — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps', k: 'docs' } ] },
      { id: 'design-systems', t: 'Design systems and component libraries', d: 'Tokens, variants, documentation, versioning.', r: [ { t: 'Design system — Wikipedia', u: 'https://en.wikipedia.org/wiki/Design_system', k: 'wiki' } ] },
      { id: 'fe-system-design', t: 'Frontend system design: news feed, autocomplete, infinite scroll, image carousel', d: 'Often asked in senior frontend interview loops at product companies.', r: [ { t: 'Rendering on the Web — web.dev', u: 'https://web.dev/articles/rendering-on-the-web', k: 'docs' } ] },
      { id: 'portfolio', t: 'Portfolio: 2–3 polished, deployed, accessible projects with readable code', r: [ { t: 'GitHub Pages documentation', u: 'https://docs.github.com/en/pages', k: 'docs' } ] }
    ] }
  ],
  tags: ['frontend', 'react', 'javascript', 'typescript'],
  related: ['sd-search-autocomplete', 'sd-cdn', 'checklist-coding-round'],
  sources: [
    { t: 'MDN Web Docs', u: 'https://developer.mozilla.org/en-US/', k: 'docs' },
    { t: 'Learn — web.dev', u: 'https://web.dev/learn', k: 'course', unverified: true },
    { t: 'react.dev', u: 'https://react.dev/', k: 'docs', unverified: true }
  ],
  confidence: 'medium',
  checked: '2026-12'
},
{
  id: 'roadmap-full-stack',
  title: 'Full-stack engineer',
  role: 'Ships features end to end — UI, API, database and deployment — common at startups and small product teams',
  summary: 'A “T-shaped” path: solid in one stack end to end (for example TypeScript + React + Node + PostgreSQL), comfortable deploying and running it, and able to go deep on either side when needed.',
  stages: [
    { t: 'One stack, end to end', items: [
      { id: 'web-basics', t: 'HTML, CSS, JavaScript and HTTP basics', r: [ { t: 'MDN Web Docs', u: 'https://developer.mozilla.org/en-US/', k: 'docs' } ] },
      { id: 'ts', t: 'TypeScript on both client and server', r: [ { t: 'TypeScript Handbook', u: 'https://www.typescriptlang.org/docs/handbook/intro.html', k: 'docs' } ] },
      { id: 'react', t: 'React for the UI', r: [ { t: 'Learn React — react.dev', u: 'https://react.dev/learn', k: 'docs' } ] },
      { id: 'node', t: 'Node.js and an HTTP framework (Express, Fastify or NestJS)', r: [ { t: 'Learn Node.js', u: 'https://nodejs.org/en/learn', k: 'docs' }, { t: 'Express', u: 'https://expressjs.com/', k: 'docs' } ] },
      { id: 'postgres', t: 'PostgreSQL: schema design, migrations, indexes', r: [ { t: 'PostgreSQL tutorial', u: 'https://www.postgresql.org/docs/current/tutorial.html', k: 'docs' } ] }
    ] },
    { t: 'APIs and auth', items: [
      { id: 'rest', t: 'REST APIs with an OpenAPI contract', r: [ { t: 'OpenAPI Initiative', u: 'https://www.openapis.org/', k: 'official' } ] },
      { id: 'graphql', t: 'GraphQL basics and when it helps', r: [ { t: 'Learn GraphQL', u: 'https://graphql.org/learn/', k: 'docs' } ] },
      { id: 'auth-sessions', t: 'Sessions, cookies, JWT and OAuth login (Google sign-in)', r: [ { t: 'RFC 7519: JSON Web Token', u: 'https://www.rfc-editor.org/rfc/rfc7519', k: 'reference' }, { t: 'OAuth 2.0 — oauth.net', u: 'https://oauth.net/2/', k: 'reference' } ] },
      { id: 'payments', t: 'Integrate a payment gateway in test mode (UPI, cards)', d: 'Learn webhooks, signatures and idempotent order creation.', r: [ { t: 'Razorpay Docs', u: 'https://razorpay.com/docs/', k: 'docs' } ] },
      { id: 'file-uploads', t: 'File uploads to object storage with pre-signed URLs', r: [ { t: 'Amazon S3 documentation', u: 'https://docs.aws.amazon.com/s3/', k: 'docs' } ] }
    ] },
    { t: 'Ship it', items: [
      { id: 'docker', t: 'Docker and docker compose for local dev', r: [ { t: 'Docker: Get started', u: 'https://docs.docker.com/get-started/', k: 'docs' } ] },
      { id: 'deploy', t: 'Deploy to a PaaS or a small cloud VM with HTTPS', r: [ { t: 'How Let’s Encrypt works', u: 'https://letsencrypt.org/how-it-works/', k: 'docs' } ] },
      { id: 'ci-cd', t: 'CI/CD: tests and automatic deploys from main', r: [ { t: 'GitHub Actions documentation', u: 'https://docs.github.com/en/actions', k: 'docs' } ] },
      { id: 'monitoring', t: 'Error tracking, logs and uptime checks', r: [ { t: 'OpenTelemetry docs', u: 'https://opentelemetry.io/docs/', k: 'docs' } ] }
    ] },
    { t: 'Quality and scale', items: [
      { id: 'testing', t: 'Test pyramid: unit, API, a few end-to-end tests', r: [ { t: 'The Practical Test Pyramid — martinfowler.com', u: 'https://martinfowler.com/articles/practical-test-pyramid.html', k: 'blog' }, { t: 'Playwright', u: 'https://playwright.dev/docs/intro', k: 'docs' } ] },
      { id: 'caching', t: 'Caching: HTTP caching, CDN, Redis', r: [ { t: 'HTTP caching — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching', k: 'docs' }, { t: 'Redis documentation', u: 'https://redis.io/docs/latest/', k: 'docs' } ] },
      { id: 'background-jobs', t: 'Background jobs and queues (emails, reports, webhooks)', r: [ { t: 'Message queue — Wikipedia', u: 'https://en.wikipedia.org/wiki/Message_queue', k: 'wiki' } ] },
      { id: 'security', t: 'OWASP Top 10 for both client and server', r: [ { t: 'OWASP Top Ten', u: 'https://owasp.org/www-project-top-ten/', k: 'reference' } ] },
      { id: 'web-perf', t: 'Web performance and Core Web Vitals', r: [ { t: 'Web Vitals — web.dev', u: 'https://web.dev/articles/vitals', k: 'docs' } ] }
    ] },
    { t: 'Prove it', items: [
      { id: 'saas-project', t: 'Build a small SaaS: auth, payments in test mode, dashboard, admin, emails', r: [ { t: 'The Twelve-Factor App', u: 'https://12factor.net/', k: 'reference' } ] },
      { id: 'design-doc', t: 'Write a one-page design doc for it: data model, APIs, trade-offs', r: [ { t: 'Architectural Decision Records', u: 'https://adr.github.io/', k: 'reference' } ] },
      { id: 'sd-basics', t: 'System design basics for interviews', r: [ { t: 'The System Design Primer (GitHub)', u: 'https://github.com/donnemartin/system-design-primer', k: 'reference' } ] },
      { id: 'open-source', t: 'One meaningful open-source contribution (docs or a small fix counts)', r: [ { t: 'GitHub Docs: Contributing to open source', u: 'https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-open-source', k: 'docs' } ] }
    ] }
  ],
  tags: ['full-stack', 'react', 'node', 'postgresql'],
  related: ['roadmap-frontend-engineer', 'roadmap-backend-engineer', 'sd-api-design'],
  sources: [
    { t: 'MDN Web Docs', u: 'https://developer.mozilla.org/en-US/', k: 'docs' },
    { t: 'Node.js — Learn', u: 'https://nodejs.org/en/learn', k: 'docs' }
  ],
  checked: '2026-12'
},
{
  id: 'roadmap-data-engineer',
  title: 'Data engineer',
  role: 'Builds the pipelines, warehouses and lakes that move and model data for analytics and ML',
  summary: 'SQL and Python first, then data modelling, batch processing with Spark, orchestration with Airflow, streaming with Kafka, and a cloud data platform — plus data quality habits.',
  stages: [
    { t: 'SQL and Python', items: [
      { id: 'sql-deep', t: 'Advanced SQL: joins, CTEs, window functions, query plans', r: [ { t: 'PostgreSQL: Window Functions tutorial', u: 'https://www.postgresql.org/docs/current/tutorial-window.html', k: 'docs' }, { t: 'SQLBolt', u: 'https://sqlbolt.com/', k: 'course' } ] },
      { id: 'python', t: 'Python: data types, functions, modules, virtual environments', r: [ { t: 'The Python Tutorial', u: 'https://docs.python.org/3/tutorial/', k: 'docs' } ] },
      { id: 'pandas', t: 'pandas for wrangling; when to stop using it', r: [ { t: 'pandas: Getting started', u: 'https://pandas.pydata.org/docs/getting_started/index.html', k: 'docs' } ] },
      { id: 'linux-git', t: 'Linux shell, cron and Git', r: [ { t: 'LinuxCommand.org', u: 'https://linuxcommand.org/', k: 'course' }, { t: 'Pro Git book', u: 'https://git-scm.com/book/en/v2', k: 'book' } ] },
      { id: 'duckdb', t: 'Local analytics with DuckDB on CSV/Parquet files', r: [ { t: 'DuckDB documentation', u: 'https://duckdb.org/docs/', k: 'docs' } ] }
    ] },
    { t: 'Data modelling and warehouses', items: [
      { id: 'oltp-olap', t: 'OLTP vs OLAP; row vs columnar storage', r: [ { t: 'Online analytical processing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Online_analytical_processing', k: 'wiki' } ] },
      { id: 'dimensional', t: 'Dimensional modelling: facts, dimensions, star schema, SCDs', r: [ { t: 'Star schema — Wikipedia', u: 'https://en.wikipedia.org/wiki/Star_schema', k: 'wiki' } ] },
      { id: 'warehouse', t: 'A cloud warehouse: BigQuery, Snowflake or Redshift', r: [ { t: 'BigQuery documentation', u: 'https://cloud.google.com/bigquery/docs', k: 'docs' }, { t: 'Snowflake documentation', u: 'https://docs.snowflake.com/', k: 'docs' } ] },
      { id: 'dbt', t: 'Transformations as code with dbt (models, tests, docs)', r: [ { t: 'What is dbt?', u: 'https://docs.getdbt.com/docs/introduction', k: 'docs' } ] },
      { id: 'etl-elt', t: 'ETL vs ELT; incremental loads and backfills', r: [ { t: 'Extract, transform, load — Wikipedia', u: 'https://en.wikipedia.org/wiki/Extract,_transform,_load', k: 'wiki' } ] }
    ] },
    { t: 'Big data processing and lakes', items: [
      { id: 'spark', t: 'Apache Spark: DataFrames, partitions, shuffles, joins', r: [ { t: 'Spark Quick Start', u: 'https://spark.apache.org/docs/latest/quick-start.html', k: 'docs' }, { t: 'Spark SQL guide', u: 'https://spark.apache.org/docs/latest/sql-programming-guide.html', k: 'docs' } ] },
      { id: 'file-formats', t: 'File formats: Parquet, Avro, compression, partitioning', r: [ { t: 'Apache Parquet docs', u: 'https://parquet.apache.org/docs/', k: 'docs' } ] },
      { id: 'table-formats', t: 'Lakehouse table formats: Delta Lake, Apache Iceberg', r: [ { t: 'Apache Iceberg docs', u: 'https://iceberg.apache.org/docs/latest/', k: 'docs' }, { t: 'Delta Lake', u: 'https://delta.io/', k: 'official' } ] },
      { id: 'object-storage', t: 'Object storage (S3/GCS/ADLS) as the data lake', r: [ { t: 'Amazon S3 documentation', u: 'https://docs.aws.amazon.com/s3/', k: 'docs' } ] }
    ] },
    { t: 'Orchestration and streaming', items: [
      { id: 'airflow', t: 'Orchestration with Apache Airflow: DAGs, retries, SLAs', r: [ { t: 'Apache Airflow documentation', u: 'https://airflow.apache.org/docs/apache-airflow/stable/index.html', k: 'docs' } ] },
      { id: 'kafka', t: 'Event streaming with Kafka: topics, partitions, consumer groups', r: [ { t: 'Kafka quickstart', u: 'https://kafka.apache.org/quickstart', k: 'docs' } ] },
      { id: 'stream-processing', t: 'Stream processing: windows, watermarks, exactly-once (Flink or Spark Structured Streaming)', r: [ { t: 'Apache Flink documentation', u: 'https://nightlies.apache.org/flink/flink-docs-stable/', k: 'docs' } ] },
      { id: 'cdc', t: 'Change data capture from OLTP databases', r: [ { t: 'Change data capture — Wikipedia', u: 'https://en.wikipedia.org/wiki/Change_data_capture', k: 'wiki' } ] }
    ] },
    { t: 'Reliability, quality and governance', items: [
      { id: 'data-quality', t: 'Data quality tests: nulls, uniqueness, freshness, volume', r: [ { t: 'dbt: data tests', u: 'https://docs.getdbt.com/docs/build/data-tests', k: 'docs' } ] },
      { id: 'idempotent-pipelines', t: 'Idempotent, re-runnable pipelines and safe backfills', r: [ { t: 'Idempotence — Wikipedia', u: 'https://en.wikipedia.org/wiki/Idempotence', k: 'wiki' } ] },
      { id: 'pii', t: 'PII handling, masking and India’s DPDP Act basics', r: [ { t: 'Digital Personal Data Protection Act, 2023 — Wikipedia', u: 'https://en.wikipedia.org/wiki/Digital_Personal_Data_Protection_Act,_2023', k: 'wiki' } ] },
      { id: 'cost', t: 'Cost awareness: partition pruning, clustering, slot/credit usage', r: [ { t: 'BigQuery: partitioned tables', u: 'https://cloud.google.com/bigquery/docs/partitioned-tables', k: 'docs' } ] },
      { id: 'de-project', t: 'Capstone: ingest a public dataset (e.g. data.gov.in) → lake → warehouse → dashboard, orchestrated and tested', r: [ { t: 'Open Government Data Platform India', u: 'https://data.gov.in/', k: 'gov' } ] }
    ] }
  ],
  tags: ['data-engineering', 'sql', 'spark', 'airflow', 'kafka'],
  related: ['sd-message-queues', 'sd-sql-vs-nosql', 'sd-sharding'],
  sources: [
    { t: 'Apache Spark documentation', u: 'https://spark.apache.org/docs/latest/', k: 'docs' },
    { t: 'Data engineering — Wikipedia', u: 'https://en.wikipedia.org/wiki/Data_engineering', k: 'wiki', unverified: true }
  ],
  checked: '2026-12'
},
{
  id: 'roadmap-ml-engineer',
  title: 'Machine learning engineer',
  role: 'Turns models into reliable products: data, training, evaluation, serving and monitoring (including LLM-based features)',
  summary: 'Maths and Python, classical ML, deep learning, then the engineering that most courses skip — data pipelines, experiment tracking, serving, monitoring and LLM application patterns.',
  stages: [
    { t: 'Maths and programming', items: [
      { id: 'python', t: 'Python, NumPy and pandas', r: [ { t: 'The Python Tutorial', u: 'https://docs.python.org/3/tutorial/', k: 'docs' }, { t: 'NumPy: the absolute basics', u: 'https://numpy.org/doc/stable/user/absolute_beginners.html', k: 'docs' } ] },
      { id: 'linear-algebra', t: 'Linear algebra: vectors, matrices, dot products, eigenvectors', r: [ { t: 'MIT 18.06 Linear Algebra (OCW)', u: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/', k: 'course' } ] },
      { id: 'probability-stats', t: 'Probability and statistics: distributions, Bayes, hypothesis tests', r: [ { t: 'Statistics and probability — Khan Academy', u: 'https://www.khanacademy.org/math/statistics-probability', k: 'course' } ] },
      { id: 'calculus', t: 'Calculus for gradients and gradient descent', r: [ { t: 'Gradient descent — Wikipedia', u: 'https://en.wikipedia.org/wiki/Gradient_descent', k: 'wiki' } ] },
      { id: 'sql', t: 'SQL for pulling and checking training data', r: [ { t: 'SQLBolt', u: 'https://sqlbolt.com/', k: 'course' } ] }
    ] },
    { t: 'Classical machine learning', items: [
      { id: 'ml-crash', t: 'Core ideas: features, labels, loss, overfitting, train/validation/test', r: [ { t: 'Google Machine Learning Crash Course', u: 'https://developers.google.com/machine-learning/crash-course', k: 'course' } ] },
      { id: 'sklearn', t: 'scikit-learn: linear/logistic regression, trees, ensembles, pipelines', r: [ { t: 'scikit-learn User Guide', u: 'https://scikit-learn.org/stable/user_guide.html', k: 'docs' } ] },
      { id: 'metrics', t: 'Evaluation: precision/recall, ROC-AUC, RMSE, calibration, leakage', r: [ { t: 'Precision and recall — Wikipedia', u: 'https://en.wikipedia.org/wiki/Precision_and_recall', k: 'wiki' } ] },
      { id: 'feature-engineering', t: 'Feature engineering and handling imbalanced data', r: [ { t: 'Feature engineering — Wikipedia', u: 'https://en.wikipedia.org/wiki/Feature_engineering', k: 'wiki' } ] },
      { id: 'kaggle', t: 'Two end-to-end projects on real, messy data', r: [ { t: 'Kaggle', u: 'https://www.kaggle.com/', k: 'reference' } ] }
    ] },
    { t: 'Deep learning', items: [
      { id: 'nn-basics', t: 'Neural networks, backprop, optimisers, regularisation', r: [ { t: 'Deep Learning book (free online)', u: 'https://www.deeplearningbook.org/', k: 'book' } ] },
      { id: 'pytorch', t: 'PyTorch: tensors, autograd, training loops, DataLoaders', r: [ { t: 'PyTorch tutorials', u: 'https://pytorch.org/tutorials/', k: 'docs' } ] },
      { id: 'cnn-transformers', t: 'CNNs for vision; transformers and attention for text', r: [ { t: 'Practical Deep Learning — fast.ai', u: 'https://course.fast.ai/', k: 'course' }, { t: 'Hugging Face Learn', u: 'https://huggingface.co/learn', k: 'course' } ] },
      { id: 'fine-tuning', t: 'Transfer learning and fine-tuning pre-trained models', r: [ { t: 'Hugging Face Transformers docs', u: 'https://huggingface.co/docs/transformers/index', k: 'docs' } ] }
    ] },
    { t: 'MLOps: from notebook to production', items: [
      { id: 'experiment-tracking', t: 'Experiment tracking and model registry (MLflow)', r: [ { t: 'MLflow documentation', u: 'https://mlflow.org/docs/latest/index.html', k: 'docs' } ] },
      { id: 'data-versioning', t: 'Data and pipeline versioning (DVC or equivalent)', r: [ { t: 'DVC documentation', u: 'https://dvc.org/doc', k: 'docs' } ] },
      { id: 'serving', t: 'Serving: batch vs real-time, a FastAPI model endpoint, latency budgets', r: [ { t: 'FastAPI', u: 'https://fastapi.tiangolo.com/', k: 'docs' } ] },
      { id: 'containers-k8s', t: 'Containers and Kubernetes basics for ML workloads', r: [ { t: 'Docker: Get started', u: 'https://docs.docker.com/get-started/', k: 'docs' }, { t: 'Kubernetes basics', u: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/', k: 'docs' } ] },
      { id: 'monitoring', t: 'Monitoring: data drift, prediction drift, feedback loops', r: [ { t: 'Rules of Machine Learning — Google', u: 'https://developers.google.com/machine-learning/guides/rules-of-ml', k: 'docs' } ] },
      { id: 'mlops-course', t: 'A structured MLOps course', r: [ { t: 'Made With ML', u: 'https://madewithml.com/', k: 'course' } ] }
    ] },
    { t: 'LLM applications and specialisation', items: [
      { id: 'llm-basics', t: 'How LLMs work: tokens, context windows, sampling, fine-tuning vs prompting', r: [ { t: 'Large language model — Wikipedia', u: 'https://en.wikipedia.org/wiki/Large_language_model', k: 'wiki' } ] },
      { id: 'rag', t: 'Retrieval-augmented generation: embeddings, vector search, chunking, evaluation', r: [ { t: 'Retrieval-augmented generation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Retrieval-augmented_generation', k: 'wiki' } ] },
      { id: 'llm-serving', t: 'Efficient inference: batching, quantisation, KV cache, serving engines', r: [ { t: 'vLLM documentation', u: 'https://docs.vllm.ai/', k: 'docs' } ] },
      { id: 'evals-safety', t: 'Evaluation, guardrails, cost and privacy for LLM features', r: [ { t: 'OWASP Top 10 for LLM Applications', u: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/', k: 'reference' } ] },
      { id: 'ml-system-design', t: 'ML system design interviews: recommendations, search ranking, fraud detection', r: [ { t: 'Rules of Machine Learning — Google', u: 'https://developers.google.com/machine-learning/guides/rules-of-ml', k: 'docs' } ] }
    ] }
  ],
  tags: ['ml', 'mlops', 'python', 'llm'],
  related: ['roadmap-data-engineer', 'guide-free-upskilling'],
  sources: [
    { t: 'Google Machine Learning Crash Course', u: 'https://developers.google.com/machine-learning/crash-course', k: 'course' },
    { t: 'scikit-learn', u: 'https://scikit-learn.org/stable/', k: 'docs' },
    { t: 'PyTorch', u: 'https://pytorch.org/', k: 'official', unverified: true }
  ],
  checked: '2026-12'
},
{
  id: 'roadmap-devops-sre',
  title: 'DevOps / Site Reliability Engineer (SRE)',
  role: 'Automates how software is built, shipped and run, and keeps production reliable through monitoring, incident response and SLOs',
  summary: 'Linux and networking, scripting, containers and Kubernetes, CI/CD, infrastructure as code, observability and SRE practices such as SLOs, error budgets and blameless postmortems.',
  stages: [
    { t: 'Linux, networking and scripting', items: [
      { id: 'linux', t: 'Linux: processes, files, permissions, systemd, package managers', r: [ { t: 'LinuxCommand.org', u: 'https://linuxcommand.org/', k: 'course' } ] },
      { id: 'bash', t: 'Bash scripting; plus Python or Go for tooling', r: [ { t: 'GNU Bash manual', u: 'https://www.gnu.org/software/bash/manual/', k: 'docs' } ] },
      { id: 'networking', t: 'Networking: IP, subnets/CIDR, DNS, TCP, HTTP, TLS, load balancers', r: [ { t: 'Cloudflare Learning Center', u: 'https://www.cloudflare.com/learning/', k: 'reference' } ] },
      { id: 'web-servers', t: 'Reverse proxies and web servers (Nginx)', r: [ { t: 'nginx documentation', u: 'https://nginx.org/en/docs/', k: 'docs' } ] },
      { id: 'git', t: 'Git and branching strategies', r: [ { t: 'Pro Git book', u: 'https://git-scm.com/book/en/v2', k: 'book' } ] }
    ] },
    { t: 'Containers and orchestration', items: [
      { id: 'docker', t: 'Docker: images, layers, multi-stage builds, registries', r: [ { t: 'Docker: Get started', u: 'https://docs.docker.com/get-started/', k: 'docs' } ] },
      { id: 'k8s-basics', t: 'Kubernetes: pods, deployments, services, ingress, config, secrets', r: [ { t: 'Kubernetes basics tutorial', u: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/', k: 'docs' }, { t: 'Kubernetes concepts', u: 'https://kubernetes.io/docs/concepts/', k: 'docs' } ] },
      { id: 'helm', t: 'Packaging with Helm', r: [ { t: 'Helm docs', u: 'https://helm.sh/docs/', k: 'docs' } ] },
      { id: 'k8s-ops', t: 'Autoscaling, resource requests/limits, rolling updates, probes', r: [ { t: 'Kubernetes documentation', u: 'https://kubernetes.io/docs/home/', k: 'docs' } ] }
    ] },
    { t: 'CI/CD and infrastructure as code', items: [
      { id: 'ci', t: 'CI pipelines: GitHub Actions, GitLab CI or Jenkins', r: [ { t: 'GitHub Actions documentation', u: 'https://docs.github.com/en/actions', k: 'docs' }, { t: 'Jenkins User Documentation', u: 'https://www.jenkins.io/doc/', k: 'docs' } ] },
      { id: 'cd-strategies', t: 'Deployment strategies: rolling, blue-green, canary, feature flags', r: [ { t: 'Kubernetes: Deployments', u: 'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/', k: 'docs' } ] },
      { id: 'gitops', t: 'GitOps with Argo CD or Flux', r: [ { t: 'Argo CD documentation', u: 'https://argo-cd.readthedocs.io/en/stable/', k: 'docs' }, { t: 'OpenGitOps', u: 'https://opengitops.dev/', k: 'reference' } ] },
      { id: 'terraform', t: 'Terraform: providers, state, modules, plan/apply', r: [ { t: 'Terraform tutorials', u: 'https://developer.hashicorp.com/terraform/tutorials', k: 'course' } ] },
      { id: 'config-mgmt', t: 'Configuration management with Ansible', r: [ { t: 'Ansible documentation', u: 'https://docs.ansible.com/', k: 'docs' } ] }
    ] },
    { t: 'Observability', items: [
      { id: 'metrics', t: 'Metrics with Prometheus; the four golden signals', r: [ { t: 'Prometheus overview', u: 'https://prometheus.io/docs/introduction/overview/', k: 'docs' }, { t: 'Monitoring Distributed Systems — Google SRE book', u: 'https://sre.google/sre-book/monitoring-distributed-systems/', k: 'book' } ] },
      { id: 'dashboards', t: 'Dashboards and alerting with Grafana', r: [ { t: 'Grafana documentation', u: 'https://grafana.com/docs/grafana/latest/', k: 'docs' } ] },
      { id: 'logs-traces', t: 'Structured logs and distributed tracing (OpenTelemetry)', r: [ { t: 'OpenTelemetry docs', u: 'https://opentelemetry.io/docs/', k: 'docs' } ] },
      { id: 'alert-hygiene', t: 'Alert on symptoms, not causes; reduce noisy pages', r: [ { t: 'Monitoring Distributed Systems — Google SRE book', u: 'https://sre.google/sre-book/monitoring-distributed-systems/', k: 'book' } ] }
    ] },
    { t: 'SRE practice', items: [
      { id: 'slos', t: 'SLIs, SLOs and error budgets', r: [ { t: 'Service Level Objectives — Google SRE book', u: 'https://sre.google/sre-book/service-level-objectives/', k: 'book' } ] },
      { id: 'incidents', t: 'Incident response, on-call and blameless postmortems', r: [ { t: 'Postmortem Culture — Google SRE book', u: 'https://sre.google/sre-book/postmortem-culture/', k: 'book' } ] },
      { id: 'toil', t: 'Eliminating toil through automation', r: [ { t: 'Eliminating Toil — Google SRE book', u: 'https://sre.google/sre-book/eliminating-toil/', k: 'book' } ] },
      { id: 'capacity-chaos', t: 'Capacity planning, load testing and chaos experiments', r: [ { t: 'The Site Reliability Workbook', u: 'https://sre.google/workbook/table-of-contents/', k: 'book' } ] },
      { id: 'supply-chain', t: 'Security: least privilege, secrets management, image scanning, supply chain (SLSA)', r: [ { t: 'SLSA framework', u: 'https://slsa.dev/', k: 'reference' }, { t: 'Kubernetes security concepts', u: 'https://kubernetes.io/docs/concepts/security/', k: 'docs' } ] },
      { id: 'dora', t: 'Measure delivery with DORA metrics', r: [ { t: 'DORA', u: 'https://dora.dev/', k: 'reference' } ] }
    ] }
  ],
  tags: ['devops', 'sre', 'kubernetes', 'terraform'],
  related: ['sd-observability', 'roadmap-cloud-engineer', 'sd-load-balancers'],
  sources: [
    { t: 'Google SRE books', u: 'https://sre.google/books/', k: 'book' },
    { t: 'Kubernetes documentation', u: 'https://kubernetes.io/docs/home/', k: 'docs' }
  ],
  checked: '2026-12'
},
{
  id: 'roadmap-cloud-engineer',
  title: 'Cloud engineer (AWS / Azure / GCP)',
  role: 'Designs, builds and secures workloads on public cloud — networks, compute, storage, identity and cost',
  summary: 'Learn one cloud deeply (AWS is widely used; Azure is strong in enterprises and GCCs), with networking, IAM, infrastructure as code, security and FinOps. Certifications help get shortlisted but projects get you hired.',
  stages: [
    { t: 'Cloud fundamentals', items: [
      { id: 'cloud-concepts', t: 'IaaS/PaaS/SaaS, regions and availability zones, shared responsibility model', r: [ { t: 'What is cloud computing? — AWS', u: 'https://aws.amazon.com/what-is-cloud-computing/', k: 'official' } ] },
      { id: 'linux-networking', t: 'Linux and networking basics (CIDR, DNS, routing, NAT)', r: [ { t: 'LinuxCommand.org', u: 'https://linuxcommand.org/', k: 'course' }, { t: 'Cloudflare Learning Center', u: 'https://www.cloudflare.com/learning/', k: 'reference' } ] },
      { id: 'free-tier', t: 'Open a free-tier account with a billing alarm on day one', d: 'Set a budget alert (say ₹500) before creating anything.', r: [ { t: 'AWS Free Tier', u: 'https://aws.amazon.com/free/', k: 'official' } ] },
      { id: 'foundational-cert', t: 'Optional: a foundational certification (AWS Cloud Practitioner / AZ-900)', r: [ { t: 'AWS Certification', u: 'https://aws.amazon.com/certification/', k: 'official' }, { t: 'Microsoft Learn credentials', u: 'https://learn.microsoft.com/en-us/credentials/', k: 'official' } ] }
    ] },
    { t: 'Core services', items: [
      { id: 'iam', t: 'Identity and access management: users, roles, policies, least privilege', r: [ { t: 'What is IAM? — AWS docs', u: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html', k: 'docs' } ] },
      { id: 'vpc', t: 'Virtual networks: VPC, subnets, route tables, security groups, NAT', r: [ { t: 'What is Amazon VPC?', u: 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html', k: 'docs' } ] },
      { id: 'compute', t: 'Compute: VMs, autoscaling groups, containers, serverless functions', r: [ { t: 'Amazon EC2 documentation', u: 'https://docs.aws.amazon.com/ec2/', k: 'docs' }, { t: 'AWS Lambda documentation', u: 'https://docs.aws.amazon.com/lambda/', k: 'docs' } ] },
      { id: 'storage', t: 'Storage: object, block, file; lifecycle rules', r: [ { t: 'Amazon S3 documentation', u: 'https://docs.aws.amazon.com/s3/', k: 'docs' } ] },
      { id: 'databases', t: 'Managed databases: relational, key-value, caches', r: [ { t: 'AWS Documentation', u: 'https://docs.aws.amazon.com/', k: 'docs' } ] }
    ] },
    { t: 'Automation', items: [
      { id: 'iac', t: 'Infrastructure as code with Terraform (or CloudFormation/Bicep)', r: [ { t: 'Terraform tutorials', u: 'https://developer.hashicorp.com/terraform/tutorials', k: 'course' } ] },
      { id: 'cli-sdk', t: 'Cloud CLI and SDK scripting', r: [ { t: 'AWS Command Line Interface', u: 'https://aws.amazon.com/cli/', k: 'docs' } ] },
      { id: 'containers', t: 'Containers and managed Kubernetes (EKS/AKS/GKE)', r: [ { t: 'Kubernetes documentation', u: 'https://kubernetes.io/docs/home/', k: 'docs' } ] },
      { id: 'pipelines', t: 'CI/CD pipelines that deploy infrastructure and apps', r: [ { t: 'GitHub Actions documentation', u: 'https://docs.github.com/en/actions', k: 'docs' } ] }
    ] },
    { t: 'Architecture, security and cost', items: [
      { id: 'well-architected', t: 'Well-Architected pillars: reliability, security, cost, performance, operations, sustainability', r: [ { t: 'AWS Well-Architected Framework', u: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html', k: 'docs' }, { t: 'Azure Architecture Center', u: 'https://learn.microsoft.com/en-us/azure/architecture/', k: 'docs' } ] },
      { id: 'ha-dr', t: 'High availability and disaster recovery: multi-AZ, backups, RPO/RTO', r: [ { t: 'Disaster recovery — Wikipedia', u: 'https://en.wikipedia.org/wiki/Disaster_recovery', k: 'wiki' } ] },
      { id: 'cloud-security', t: 'Security: encryption, key management, logging, guardrails', r: [ { t: 'AWS Well-Architected Framework', u: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html', k: 'docs' } ] },
      { id: 'finops', t: 'FinOps: tagging, rightsizing, reserved/savings plans, spot', r: [ { t: 'What is FinOps? — FinOps Foundation', u: 'https://www.finops.org/introduction/what-is-finops/', k: 'reference' } ] },
      { id: 'india-regions', t: 'Data residency and Indian cloud regions (for example Mumbai and Hyderabad) for regulated workloads', d: 'RBI’s 2018 directive requires payment system data to be stored only in India (limited processing abroad is allowed) — check current guidance.', r: [ { t: 'Reserve Bank of India', u: 'https://www.rbi.org.in/', k: 'gov' } ] }
    ] },
    { t: 'Prove it', items: [
      { id: 'associate-cert', t: 'Associate-level certification (Solutions Architect / AZ-104 / ACE)', r: [ { t: 'Google Cloud certification', u: 'https://cloud.google.com/learn/certification', k: 'official' } ] },
      { id: 'project-3tier', t: 'Project: a three-tier app in Terraform with autoscaling, private subnets and monitoring', r: [ { t: 'Terraform tutorials', u: 'https://developer.hashicorp.com/terraform/tutorials', k: 'course' } ] },
      { id: 'project-serverless', t: 'Project: an event-driven serverless pipeline with alarms and cost estimate', r: [ { t: 'AWS Lambda documentation', u: 'https://docs.aws.amazon.com/lambda/', k: 'docs' } ] },
      { id: 'architecture-diagrams', t: 'Draw and explain architecture diagrams confidently in interviews', r: [ { t: 'Google Cloud Architecture Center', u: 'https://cloud.google.com/architecture', k: 'docs' } ] }
    ] }
  ],
  tags: ['cloud', 'aws', 'azure', 'gcp', 'terraform'],
  related: ['roadmap-devops-sre', 'sd-scaling', 'sd-replication'],
  sources: [
    { t: 'AWS Documentation', u: 'https://docs.aws.amazon.com/', k: 'docs', unverified: true },
    { t: 'Microsoft Learn training', u: 'https://learn.microsoft.com/en-us/training/', k: 'course' },
    { t: 'Google Cloud documentation', u: 'https://cloud.google.com/docs', k: 'docs', unverified: true }
  ],
  confidence: 'medium',
  checked: '2026-12'
},
{
  id: 'roadmap-android-engineer',
  title: 'Mobile engineer (Android)',
  role: 'Builds native Android apps — important in India, where Android has a very large share of smartphones',
  summary: 'Kotlin, Jetpack Compose, app architecture, networking and storage, testing and performance on low-end devices, then publishing on Google Play.',
  stages: [
    { t: 'Kotlin and the platform', items: [
      { id: 'kotlin', t: 'Kotlin: null safety, data classes, lambdas, extension functions', r: [ { t: 'Kotlin docs', u: 'https://kotlinlang.org/docs/home.html', k: 'docs' } ] },
      { id: 'android-studio', t: 'Android Studio, Gradle, emulator and debugging', r: [ { t: 'Android Studio', u: 'https://developer.android.com/studio', k: 'docs' } ] },
      { id: 'fundamentals', t: 'App fundamentals: activities, lifecycle, intents, permissions', r: [ { t: 'The activity lifecycle', u: 'https://developer.android.com/guide/components/activities/activity-lifecycle', k: 'docs' } ] },
      { id: 'basics-course', t: 'Android Basics with Compose (free official course)', r: [ { t: 'Android Basics with Compose', u: 'https://developer.android.com/courses/android-basics-compose/course', k: 'course' } ] }
    ] },
    { t: 'Modern UI', items: [
      { id: 'compose', t: 'Jetpack Compose: composables, state, recomposition, theming', r: [ { t: 'Jetpack Compose', u: 'https://developer.android.com/jetpack/compose', k: 'docs' } ] },
      { id: 'navigation', t: 'Navigation between screens', r: [ { t: 'Navigation — Android Developers', u: 'https://developer.android.com/guide/navigation', k: 'docs' } ] },
      { id: 'lists-images', t: 'Lazy lists, image loading, paging', r: [ { t: 'Lists and grids in Compose', u: 'https://developer.android.com/jetpack/compose/lists', k: 'docs' } ] },
      { id: 'a11y-i18n', t: 'Accessibility and localisation (Hindi and regional languages, RTL support)', r: [ { t: 'Localize your app', u: 'https://developer.android.com/guide/topics/resources/localization', k: 'docs' } ] },
      { id: 'views-legacy', t: 'Enough XML Views to maintain older codebases', r: [ { t: 'Android Developers', u: 'https://developer.android.com/', k: 'docs' } ] }
    ] },
    { t: 'Architecture and data', items: [
      { id: 'architecture', t: 'Recommended architecture: UI layer, ViewModel, repositories, unidirectional data flow', r: [ { t: 'Guide to app architecture', u: 'https://developer.android.com/topic/architecture', k: 'docs' } ] },
      { id: 'coroutines-flow', t: 'Coroutines and Flow for async work', r: [ { t: 'Kotlin coroutines on Android', u: 'https://developer.android.com/kotlin/coroutines', k: 'docs' } ] },
      { id: 'networking', t: 'Networking with Retrofit/OkHttp; JSON parsing; error states', r: [ { t: 'Retrofit', u: 'https://square.github.io/retrofit/', k: 'docs' } ] },
      { id: 'room', t: 'Local storage with Room and DataStore; offline-first sync', r: [ { t: 'Save data using Room', u: 'https://developer.android.com/training/data-storage/room', k: 'docs' } ] },
      { id: 'di', t: 'Dependency injection with Hilt', r: [ { t: 'Dependency injection with Hilt', u: 'https://developer.android.com/training/dependency-injection/hilt-android', k: 'docs' } ] },
      { id: 'background', t: 'Background work with WorkManager', r: [ { t: 'WorkManager', u: 'https://developer.android.com/topic/libraries/architecture/workmanager', k: 'docs' } ] }
    ] },
    { t: 'Quality and performance', items: [
      { id: 'testing', t: 'Unit, UI (Compose) and instrumented tests', r: [ { t: 'Test apps on Android', u: 'https://developer.android.com/training/testing', k: 'docs' } ] },
      { id: 'performance', t: 'Performance: startup time, jank, memory, app size on low-end phones', r: [ { t: 'App performance guide', u: 'https://developer.android.com/topic/performance', k: 'docs' } ] },
      { id: 'security', t: 'Security: storing tokens, network security config, obfuscation', r: [ { t: 'Security best practices', u: 'https://developer.android.com/topic/security/best-practices', k: 'docs' } ] },
      { id: 'crash-analytics', t: 'Crash reporting, analytics and push notifications (Firebase)', r: [ { t: 'Firebase documentation', u: 'https://firebase.google.com/docs', k: 'docs' } ] }
    ] },
    { t: 'Shipping', items: [
      { id: 'app-bundle', t: 'Release builds, signing and Android App Bundles', r: [ { t: 'About Android App Bundles', u: 'https://developer.android.com/guide/app-bundle', k: 'docs' } ] },
      { id: 'play-console', t: 'Publish on Google Play: listings, staged rollouts, policies', r: [ { t: 'Play Console Help', u: 'https://support.google.com/googleplay/android-developer/', k: 'docs' } ] },
      { id: 'ci-mobile', t: 'CI for mobile: build, test, distribute internal builds', r: [ { t: 'GitHub Actions documentation', u: 'https://docs.github.com/en/actions', k: 'docs' } ] },
      { id: 'portfolio-app', t: 'Portfolio: one published app with real users, or a polished open-source app', r: [ { t: 'Play Console Help', u: 'https://support.google.com/googleplay/android-developer/', k: 'docs' } ] },
      { id: 'mobile-sd', t: 'Mobile system design: offline sync, image caching, chat app client, pagination', r: [ { t: 'Guide to app architecture', u: 'https://developer.android.com/topic/architecture', k: 'docs' } ] }
    ] }
  ],
  tags: ['android', 'kotlin', 'mobile', 'compose'],
  related: ['sd-chat-app', 'sd-notification-service'],
  sources: [
    { t: 'Android Developers', u: 'https://developer.android.com/', k: 'docs' },
    { t: 'Android Developers: courses', u: 'https://developer.android.com/courses', k: 'course' }
  ],
  confidence: 'medium',
  checked: '2026-12'
},
{
  id: 'roadmap-qa-sdet',
  title: 'QA engineer / SDET',
  role: 'Software Development Engineer in Test — designs test strategy and builds automation so teams can ship fast without breaking things',
  summary: 'Testing fundamentals, one programming language, UI and API automation, CI integration, then performance, security and mobile testing. Modern SDET roles are developer roles — coding interviews included.',
  stages: [
    { t: 'Testing fundamentals', items: [
      { id: 'testing-basics', t: 'Levels and types: unit, integration, system, acceptance; functional vs non-functional', r: [ { t: 'Software testing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Software_testing', k: 'wiki' } ] },
      { id: 'test-design', t: 'Test design: equivalence classes, boundary values, decision tables, exploratory testing', r: [ { t: 'Boundary-value analysis — Wikipedia', u: 'https://en.wikipedia.org/wiki/Boundary-value_analysis', k: 'wiki' } ] },
      { id: 'bug-reports', t: 'Writing clear bug reports: steps, expected vs actual, evidence, severity vs priority', r: [ { t: 'Bug tracking system — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bug_tracking_system', k: 'wiki' } ] },
      { id: 'istqb', t: 'Optional: ISTQB Foundation syllabus as a vocabulary map', r: [ { t: 'ISTQB', u: 'https://istqb.org/', k: 'official' } ] },
      { id: 'test-pyramid', t: 'The test pyramid and where automation pays off', r: [ { t: 'Test Pyramid — martinfowler.com', u: 'https://martinfowler.com/bliki/TestPyramid.html', k: 'blog' } ] }
    ] },
    { t: 'Programming for testers', items: [
      { id: 'language', t: 'Java or Python (or TypeScript) to an intermediate level', r: [ { t: 'Learn Java — dev.java', u: 'https://dev.java/learn/', k: 'docs' }, { t: 'The Python Tutorial', u: 'https://docs.python.org/3/tutorial/', k: 'docs' } ] },
      { id: 'unit-frameworks', t: 'Test frameworks: JUnit 5 / TestNG / pytest', r: [ { t: 'JUnit 5 User Guide', u: 'https://junit.org/junit5/docs/current/user-guide/', k: 'docs' }, { t: 'TestNG', u: 'https://testng.org/', k: 'docs' } ] },
      { id: 'git-sql', t: 'Git, SQL for test data checks, basic Linux', r: [ { t: 'SQLBolt', u: 'https://sqlbolt.com/', k: 'course' } ] },
      { id: 'dsa-light', t: 'Core DSA — SDET interviews usually include a coding round', r: [ { t: 'Big O notation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Big_O_notation', k: 'wiki' } ] }
    ] },
    { t: 'Automation', items: [
      { id: 'ui-automation', t: 'UI automation: Playwright or Selenium WebDriver; locators, waits, page objects', r: [ { t: 'Playwright: Getting started', u: 'https://playwright.dev/docs/intro', k: 'docs' }, { t: 'Selenium documentation', u: 'https://www.selenium.dev/documentation/', k: 'docs' } ] },
      { id: 'api-testing', t: 'API testing: Postman, REST Assured, contract tests', r: [ { t: 'Postman Learning Center', u: 'https://learning.postman.com/', k: 'docs' }, { t: 'REST Assured', u: 'https://rest-assured.io/', k: 'docs' } ] },
      { id: 'bdd', t: 'BDD with Cucumber/Gherkin (when the team actually uses it)', r: [ { t: 'Cucumber documentation', u: 'https://cucumber.io/docs/', k: 'docs' } ] },
      { id: 'framework-design', t: 'Design a maintainable framework: config, test data, reporting, parallel runs', r: [ { t: 'Playwright: Page object models', u: 'https://playwright.dev/docs/pom', k: 'docs' } ] },
      { id: 'flaky-tests', t: 'Diagnose and fix flaky tests', r: [ { t: 'Playwright: Retries', u: 'https://playwright.dev/docs/test-retries', k: 'docs' } ] }
    ] },
    { t: 'CI and non-functional testing', items: [
      { id: 'ci', t: 'Run suites in CI on every pull request; test reports and artefacts', r: [ { t: 'GitHub Actions documentation', u: 'https://docs.github.com/en/actions', k: 'docs' }, { t: 'Jenkins User Documentation', u: 'https://www.jenkins.io/doc/', k: 'docs' } ] },
      { id: 'performance', t: 'Performance/load testing with JMeter or k6', r: [ { t: 'Apache JMeter', u: 'https://jmeter.apache.org/', k: 'docs' }, { t: 'Grafana k6 documentation', u: 'https://grafana.com/docs/k6/latest/', k: 'docs' } ] },
      { id: 'security-testing', t: 'Security testing basics: OWASP Top 10, ZAP scans', r: [ { t: 'OWASP Top Ten', u: 'https://owasp.org/www-project-top-ten/', k: 'reference' }, { t: 'ZAP', u: 'https://www.zaproxy.org/', k: 'docs' } ] },
      { id: 'a11y-testing', t: 'Accessibility testing', r: [ { t: 'Evaluating web accessibility — W3C WAI', u: 'https://www.w3.org/WAI/test-evaluate/', k: 'official' } ] }
    ] },
    { t: 'Mobile and senior SDET', items: [
      { id: 'mobile', t: 'Mobile automation with Appium or Espresso', r: [ { t: 'Appium documentation', u: 'https://appium.io/docs/en/latest/', k: 'docs' }, { t: 'Test apps on Android', u: 'https://developer.android.com/training/testing', k: 'docs' } ] },
      { id: 'test-strategy', t: 'Own a test strategy for a feature: risks, scope, environments, exit criteria', r: [ { t: 'Test strategy — Wikipedia', u: 'https://en.wikipedia.org/wiki/Test_strategy', k: 'wiki' } ] },
      { id: 'testing-in-prod', t: 'Shift-right: canaries, synthetic monitoring, feature flags', r: [ { t: 'Feature toggle — Wikipedia', u: 'https://en.wikipedia.org/wiki/Feature_toggle', k: 'wiki' } ] },
      { id: 'quality-metrics', t: 'Quality metrics that matter: escaped defects, change failure rate, test time', r: [ { t: 'DORA', u: 'https://dora.dev/', k: 'reference' } ] }
    ] }
  ],
  tags: ['qa', 'sdet', 'testing', 'automation'],
  related: ['checklist-coding-round', 'sd-observability'],
  sources: [
    { t: 'Software testing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Software_testing', k: 'wiki' },
    { t: 'Playwright documentation', u: 'https://playwright.dev/docs/intro', k: 'docs' }
  ],
  checked: '2026-12'
},
{
  id: 'roadmap-engineering-manager',
  title: 'Engineering manager track',
  role: 'Leads a team of engineers: people growth, delivery, hiring, process and technical direction',
  summary: 'The jump from senior engineer to manager is a change of job, not a promotion. This path covers the tech-lead bridge, people management, delivery, hiring and organisational skills.',
  stages: [
    { t: 'Before the switch: tech lead', d: 'Many Indian companies expect several years of experience and a tech-lead stint before an EM role; the exact bar varies by company.', items: [
      { id: 'decide', t: 'Decide honestly: manager track or senior/staff IC track?', d: 'Both can pay similarly at good companies. Managers trade coding time for people work.', r: [ { t: 'StaffEng', u: 'https://staffeng.com/', k: 'reference' } ] },
      { id: 'design-reviews', t: 'Lead design reviews and write decision records', r: [ { t: 'Architectural Decision Records', u: 'https://adr.github.io/', k: 'reference' } ] },
      { id: 'mentoring', t: 'Mentor 1–2 juniors with regular check-ins', r: [ { t: 'Mentorship — Wikipedia', u: 'https://en.wikipedia.org/wiki/Mentorship', k: 'wiki' } ] },
      { id: 'project-lead', t: 'Lead a multi-person project end to end: scope, plan, risks, launch', r: [ { t: 'Project management — Wikipedia', u: 'https://en.wikipedia.org/wiki/Project_management', k: 'wiki' } ] }
    ] },
    { t: 'People management', items: [
      { id: 'one-on-ones', t: 'Weekly or fortnightly 1:1s that are about the report, not status updates', r: [ { t: 'Psychological safety — Wikipedia', u: 'https://en.wikipedia.org/wiki/Psychological_safety', k: 'wiki' } ] },
      { id: 'feedback', t: 'Give specific, timely feedback — both positive and corrective', r: [ { t: 'Feedback — Wikipedia', u: 'https://en.wikipedia.org/wiki/Feedback', k: 'wiki' } ] },
      { id: 'situational', t: 'Adapt your style to each person’s skill and will', r: [ { t: 'Situational leadership theory — Wikipedia', u: 'https://en.wikipedia.org/wiki/Situational_leadership_theory', k: 'wiki' } ] },
      { id: 'psych-safety', t: 'Build psychological safety', r: [ { t: 'Psychological safety — Wikipedia', u: 'https://en.wikipedia.org/wiki/Psychological_safety', k: 'wiki' } ] },
      { id: 'performance', t: 'Performance reviews, growth plans and handling under-performance fairly', r: [ { t: 'Performance appraisal — Wikipedia', u: 'https://en.wikipedia.org/wiki/Performance_appraisal', k: 'wiki' } ] },
      { id: 'career-ladders', t: 'Use the career ladder to make promotions transparent', r: [ { t: 'Promotion (rank) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Promotion_(rank)', k: 'wiki' } ] }
    ] },
    { t: 'Delivery and process', items: [
      { id: 'agile', t: 'Agile and Scrum basics — and when to bend them', r: [ { t: 'The Scrum Guide', u: 'https://scrumguides.org/', k: 'reference' }, { t: 'Agile Manifesto', u: 'https://agilemanifesto.org/', k: 'reference' } ] },
      { id: 'estimation', t: 'Estimation, planning and managing scope', r: [ { t: 'Brooks’s law — Wikipedia', u: 'https://en.wikipedia.org/wiki/Brooks%27s_law', k: 'wiki' } ] },
      { id: 'okrs', t: 'Goals with OKRs; link team work to business outcomes', r: [ { t: 'Objectives and key results — Wikipedia', u: 'https://en.wikipedia.org/wiki/Objectives_and_key_results', k: 'wiki' } ] },
      { id: 'metrics', t: 'Delivery health with DORA metrics (not lines of code)', r: [ { t: 'DORA', u: 'https://dora.dev/', k: 'reference' } ] },
      { id: 'incidents', t: 'Run blameless postmortems', r: [ { t: 'Postmortem Culture — Google SRE book', u: 'https://sre.google/sre-book/postmortem-culture/', k: 'book' } ] },
      { id: 'tech-debt', t: 'Balance feature work with technical debt', r: [ { t: 'Technical debt — Wikipedia', u: 'https://en.wikipedia.org/wiki/Technical_debt', k: 'wiki' } ] }
    ] },
    { t: 'Hiring and team building', items: [
      { id: 'hiring', t: 'Write job descriptions and structured interview loops with rubrics', r: [ { t: 'Structured interview — Wikipedia', u: 'https://en.wikipedia.org/wiki/Structured_interview', k: 'wiki' } ] },
      { id: 'onboarding', t: 'Onboarding plans that get new joiners productive in weeks, not months', r: [ { t: 'Onboarding — Wikipedia', u: 'https://en.wikipedia.org/wiki/Onboarding', k: 'wiki' } ] },
      { id: 'team-design', t: 'Team design: team topologies, cognitive load, Conway’s law', r: [ { t: 'Team Topologies', u: 'https://teamtopologies.com/', k: 'reference' }, { t: 'Conway’s law — Wikipedia', u: 'https://en.wikipedia.org/wiki/Conway%27s_law', k: 'wiki' } ] },
      { id: 'team-stages', t: 'Understand how teams form and mature', r: [ { t: 'Tuckman’s stages of group development — Wikipedia', u: 'https://en.wikipedia.org/wiki/Tuckman%27s_stages_of_group_development', k: 'wiki' } ] }
    ] },
    { t: 'Organisational skills', items: [
      { id: 'stakeholders', t: 'Stakeholder management with product, design, business and leadership', r: [ { t: 'Stakeholder management — Wikipedia', u: 'https://en.wikipedia.org/wiki/Stakeholder_management', k: 'wiki' } ] },
      { id: 'communication', t: 'Written communication: status updates, proposals, escalation emails', r: [ { t: 'Technical writing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Technical_writing', k: 'wiki' } ] },
      { id: 'budget-headcount', t: 'Headcount planning, budgets and vendor/contractor management', r: [ { t: 'Workforce planning — Wikipedia', u: 'https://en.wikipedia.org/wiki/Workforce_planning', k: 'wiki' } ] },
      { id: 'india-hr-basics', t: 'India HR basics: notice periods, appraisal cycles, attrition, POSH compliance', r: [ { t: 'Sexual Harassment of Women at Workplace Act, 2013 — Wikipedia', u: 'https://en.wikipedia.org/wiki/Sexual_Harassment_of_Women_at_Workplace_(Prevention,_Prohibition_and_Redressal)_Act,_2013', k: 'wiki' } ] },
      { id: 'em-reading', t: 'Read widely: engineering leadership writing', r: [ { t: 'Irrational Exuberance — Will Larson', u: 'https://lethain.com/', k: 'blog' } ] }
    ] }
  ],
  tags: ['management', 'leadership', 'em'],
  related: ['checklist-first-90-days', 'checklist-behavioural-star'],
  sources: [
    { t: 'Engineering management — Wikipedia', u: 'https://en.wikipedia.org/wiki/Engineering_management', k: 'wiki', unverified: true },
    { t: 'Google SRE books', u: 'https://sre.google/books/', k: 'book' }
  ],
  confidence: 'medium',
  checked: '2026-12'
}
);
