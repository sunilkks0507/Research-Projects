/* data/career/questions-misc.js — collection: questions (OOP and design, security, testing, frontend, machine learning) */
window.SITE.questions.push({
  id: 'q-oop-four-pillars',
  title: 'Explain the four pillars of OOP — encapsulation, abstraction, inheritance and polymorphism — with examples.',
  topic: 'oop',
  level: 'easy',
  answer: [
    '- **Encapsulation:** bundle data with the methods that operate on it and hide internal state. A `BankAccount` keeps `balance` private and exposes `deposit()` and `withdraw()`, which enforce rules (no negative balance). Callers cannot set the balance directly.\n- **Abstraction:** expose *what* an object does, hide *how*. A `PaymentGateway` interface with `charge(amount)` hides whether it calls Razorpay, a UPI app or a card network.\n- **Inheritance:** a class reuses and extends another (“is-a”): `SavingsAccount extends BankAccount`. Powerful but creates tight coupling — prefer composition when the relationship is not a true is-a.\n- **Polymorphism:** one interface, many forms. *Runtime* (method overriding): a `List<Shape>` calls `area()` and each `Circle` or `Rectangle` runs its own version. *Compile-time* (method overloading): several `add()` methods with different parameters.',
    'Interviewers like follow-ups that test depth: encapsulation is not just getters and setters for every field — a setter for everything breaks encapsulation. Abstraction is about the design boundary; encapsulation is about protecting state.'
  ],
  followups: ['Abstraction vs encapsulation — what is the difference?', 'Is method overloading true polymorphism?', 'Why does Java not support multiple inheritance of classes?'],
  tags: ['oop'],
  related: ['q-oop-solid', 'q-oop-composition-over-inheritance', 'q-oop-overloading-overriding'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Object-oriented programming — Wikipedia', u: 'https://en.wikipedia.org/wiki/Object-oriented_programming', k: 'wiki', unverified: true },
    { t: 'Lesson: Object-Oriented Programming Concepts — The Java Tutorials', u: 'https://docs.oracle.com/javase/tutorial/java/concepts/index.html', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-oop-solid',
  title: 'Explain the SOLID principles with examples.',
  topic: 'oop',
  level: 'medium',
  answer: [
    '- **S — Single Responsibility:** a class should have one reason to change. An `InvoiceService` that calculates totals, generates PDFs and sends emails should be split into `InvoiceCalculator`, `InvoicePdfRenderer` and `EmailSender`.\n- **O — Open/Closed:** open for extension, closed for modification. Add a new payment method by writing a new `PaymentStrategy` class, not by adding another `else if` to a giant switch.\n- **L — Liskov Substitution:** subclasses must be usable wherever the parent is expected without breaking behaviour. The classic violation: `Square extends Rectangle` — setting the width also changes the height, surprising code written for rectangles.\n- **I — Interface Segregation:** many small, focused interfaces are better than one fat one. A `Printer` should not force a basic printer to implement `scan()` and `fax()`.\n- **D — Dependency Inversion:** high-level modules depend on abstractions, not concrete classes. `OrderService` depends on a `NotificationSender` interface; SMS or email implementations are injected — which is exactly what Spring DI enables.',
    'Mention that SOLID is a guide, not a law: applying it everywhere creates too many tiny classes. Use it where change is likely.'
  ],
  followups: ['Give a real example where you applied the Open/Closed principle.', 'Why does Square extending Rectangle violate LSP?', 'How does dependency injection relate to DIP?'],
  tags: ['oop', 'design-principles'],
  related: ['q-oop-four-pillars', 'q-oop-design-patterns', 'q-spring-dependency-injection'],
  checked: '2026-12',
  sources: [
    { t: 'SOLID — Wikipedia', u: 'https://en.wikipedia.org/wiki/SOLID', k: 'wiki', unverified: true },
    { t: 'Liskov substitution principle — Wikipedia', u: 'https://en.wikipedia.org/wiki/Liskov_substitution_principle', k: 'wiki' }
  ]
}, {
  id: 'q-oop-composition-over-inheritance',
  title: 'What does “favour composition over inheritance” mean? Give an example.',
  topic: 'oop',
  level: 'medium',
  answer: [
    '**Inheritance** (“is-a”) shares code by extending a class; **composition** (“has-a”) builds behaviour by holding references to other objects and delegating to them.',
    '**Why prefer composition:**\n- Inheritance couples the child to the parent’s internals — a change in the base class can break subclasses (the “fragile base class” problem).\n- Class hierarchies explode with combinations: `FlyingDuck`, `QuackingDuck`, `FlyingQuackingRubberDuck`…\n- Composition lets you swap behaviour at runtime and test parts in isolation.',
    '**Example:** instead of `ElectricCar extends Car` and `PetrolCar extends Car` with different engine logic duplicated in each, give `Car` an `Engine` field (an interface) with `ElectricEngine` and `PetrolEngine` implementations. A hybrid just gets a `HybridEngine` that combines both. This is the **Strategy pattern**.',
    'Inheritance is still right for genuine is-a relationships with stable base classes and when a framework expects it (e.g. extending an abstract template class).'
  ],
  followups: ['What is the fragile base class problem?', 'How does the Strategy pattern use composition?'],
  tags: ['oop', 'design'],
  related: ['q-oop-four-pillars', 'q-oop-design-patterns'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Composition over inheritance — Wikipedia', u: 'https://en.wikipedia.org/wiki/Composition_over_inheritance', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-oop-overloading-overriding',
  title: 'Method overloading vs method overriding — rules and differences.',
  topic: 'oop',
  level: 'easy',
  answer: [
    '- **Overloading:** same method name, **different parameter lists** (number, types or order) in the same class. Resolved at **compile time** (static binding). Return type alone cannot distinguish overloads. Example: `print(int)`, `print(String)`, `print(int, int)`.\n- **Overriding:** a subclass provides its own implementation of a parent method with the **same signature**. Resolved at **runtime** based on the actual object type (dynamic dispatch).',
    '**Java overriding rules:**\n- The return type must be the same or a subtype (covariant return).\n- Access cannot be more restrictive (a `public` method cannot become `protected`).\n- It cannot throw new or broader **checked** exceptions.\n- `static`, `private` and `final` methods are not overridden — a static method with the same signature in a subclass *hides* the parent’s method.\n- Use `@Override` so the compiler catches signature mistakes.',
    'Trick question: `Parent p = new Child(); p.staticMethod();` calls the **Parent** version, because static methods bind to the reference type at compile time.'
  ],
  followups: ['Can you override a static or private method?', 'What is covariant return type?', 'Can main() be overloaded?'],
  tags: ['oop', 'java'],
  related: ['q-oop-four-pillars', 'q-java-interface-vs-abstract'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Method overriding — Wikipedia', u: 'https://en.wikipedia.org/wiki/Method_overriding', k: 'wiki', unverified: true },
    { t: 'Overriding and Hiding Methods — The Java Tutorials', u: 'https://docs.oracle.com/javase/tutorial/java/IandI/override.html', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-oop-singleton',
  title: 'Implement a thread-safe Singleton. Why is it sometimes called an anti-pattern?',
  topic: 'oop',
  level: 'medium',
  answer: [
    'A **Singleton** guarantees one instance of a class with a global access point — e.g. a configuration registry.',
    '**Thread-safe options in Java:**\n- **Eager initialisation:** `private static final Config INSTANCE = new Config();` — simple and safe; created when the class loads.\n- **Holder idiom (lazy, no locks):** a private static nested class holds the instance; the JVM loads it only on first access, and class initialisation is thread-safe.\n- **Double-checked locking:** check `instance == null`, lock, check again, create. The field **must be `volatile`**, otherwise another thread could see a partially constructed object.\n- **Enum singleton:** `enum Config { INSTANCE; }` — recommended by *Effective Java*; handles serialisation and reflection attacks automatically.',
    '**Criticism:** it is global mutable state in disguise, hides dependencies, and makes unit testing hard (cannot easily substitute a fake). In modern applications, let the DI container manage a single instance (a Spring singleton-scoped bean) and inject it.',
    '- Ways to break a naive singleton: reflection (calling the private constructor), serialisation/deserialisation (add `readResolve`), cloning, and multiple class loaders.'
  ],
  followups: ['Why does double-checked locking need volatile?', 'How can reflection break a singleton?', 'How is a Spring singleton bean different from the GoF Singleton?'],
  tags: ['oop', 'design-patterns', 'concurrency'],
  related: ['q-java-synchronized-volatile', 'q-spring-bean-scopes', 'q-oop-design-patterns'],
  checked: '2026-12',
  sources: [
    { t: 'Singleton pattern — Wikipedia', u: 'https://en.wikipedia.org/wiki/Singleton_pattern', k: 'wiki', unverified: true },
    { t: 'Double-checked locking — Wikipedia', u: 'https://en.wikipedia.org/wiki/Double-checked_locking', k: 'wiki' }
  ]
}, {
  id: 'q-oop-design-patterns',
  title: 'Which design patterns have you used? Explain Factory, Strategy, Observer and Builder.',
  topic: 'oop',
  level: 'medium',
  answer: [
    'Patterns from the “Gang of Four” book (published 1994–95) are grouped as creational, structural and behavioural. Answer with patterns you have actually used, plus where they appear in common frameworks.',
    '- **Factory (creational):** creates objects without exposing the concrete class. `PaymentProcessorFactory.get("UPI")` returns a `UpiProcessor`. Seen in `Calendar.getInstance()` and Spring `@Bean` methods.\n- **Builder (creational):** builds complex objects step by step, avoiding long constructors with many optional parameters: `HttpRequest.newBuilder().uri(u).timeout(d).build()`; Lombok’s `@Builder`.\n- **Strategy (behavioural):** a family of interchangeable algorithms behind one interface, chosen at runtime — discount strategies, sorting with a `Comparator`, choosing a shipping-cost calculator.\n- **Observer (behavioural):** subscribers are notified when a subject changes — event listeners, Spring application events, pub/sub, RxJS.\n- Others worth knowing: **Adapter** (wrap a third-party SDK behind your interface), **Decorator** (Java I/O streams, adding logging or caching around a service), **Proxy** (Spring AOP and `@Transactional`), **Template Method** (Spring’s `JdbcTemplate` style).',
    'Use a pattern to solve a concrete problem, not to show off — over-engineering is a red flag in LLD rounds.'
  ],
  followups: ['Factory vs Abstract Factory?', 'How does Spring use the Proxy pattern?', 'Decorator vs inheritance?'],
  tags: ['oop', 'design-patterns', 'lld'],
  related: ['q-oop-solid', 'q-oop-singleton', 'q-lld-parking-lot'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Design Patterns (book) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Design_Patterns', k: 'wiki', unverified: true },
    { t: 'Strategy pattern — Wikipedia', u: 'https://en.wikipedia.org/wiki/Strategy_pattern', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-lld-parking-lot',
  title: 'Low-level design: design a parking lot system (classes, relationships and key methods).',
  topic: 'oop',
  level: 'hard',
  answer: [
    '**1. Clarify requirements:** multiple floors; spot types (two-wheeler, car, large/EV); entry and exit gates; issue a ticket on entry; compute the fee on exit (hourly, by vehicle type); show availability per floor; concurrent entries at several gates.',
    '**2. Core classes:**\n- `ParkingLot` (floors, gates; often a singleton or a managed bean), `ParkingFloor` (spots, availability by type), `ParkingSpot` (id, type, isFree, vehicle).\n- `Vehicle` (abstract) with `Bike`, `Car`, `Truck`, or a `VehicleType` enum.\n- `Ticket` (id, vehicle, spot, entry time), `Payment` (amount, mode, status).\n- `EntryGate` / `ExitGate`, and services: `SpotAllocationStrategy` (interface: nearest-first, by floor), `PricingStrategy` (interface: hourly, flat weekend rate).',
    '**3. Key flows:** `entryGate.issueTicket(vehicle)` → strategy finds a free compatible spot → **atomically** marks it occupied (synchronise per floor, or use a concurrent structure / DB row lock so two gates cannot assign the same spot) → creates a ticket. `exitGate.process(ticket)` → pricing strategy computes the fee → payment → free the spot.',
    '**4. Show design quality:** use interfaces for strategies (Open/Closed), enums for types, no God class, and mention extensions — reservations, EV charging, a display board as an observer of availability changes.',
    'Interviewers expect a class diagram plus code for one or two key methods; talk through concurrency explicitly.'
  ],
  followups: ['How do you prevent two gates assigning the same spot?', 'How would you add monthly passes?', 'Which design patterns did you use and why?'],
  tags: ['lld', 'oop', 'design'],
  related: ['q-oop-design-patterns', 'q-oop-solid'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Class diagram — Wikipedia', u: 'https://en.wikipedia.org/wiki/Class_diagram', k: 'wiki', unverified: true },
    { t: 'Strategy pattern — Wikipedia', u: 'https://en.wikipedia.org/wiki/Strategy_pattern', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-sec-owasp-top10',
  title: 'What is the OWASP Top 10? Name the main web application security risks.',
  topic: 'security',
  level: 'medium',
  answer: [
    'The **OWASP Top 10** is a widely used awareness list of the most critical web application security risks, published by the Open Worldwide Application Security Project and updated every few years. The 2021 edition is the one most interview material still refers to, so know it first:',
    '- **A01 Broken Access Control** — users reaching data or actions they should not (changing `/orders/123` to `/orders/124` and seeing someone else’s order — an IDOR).\n- **A02 Cryptographic Failures** — sensitive data unencrypted, weak algorithms.\n- **A03 Injection** — SQL, NoSQL, OS command injection; XSS is included here in 2021.\n- **A04 Insecure Design.**\n- **A05 Security Misconfiguration** — default passwords, verbose errors, open cloud buckets.\n- **A06 Vulnerable and Outdated Components** — e.g. the Log4Shell vulnerability in Log4j (2021).\n- **A07 Identification and Authentication Failures** — weak passwords, no rate limiting, broken sessions.\n- **A08 Software and Data Integrity Failures** — unsigned updates, insecure CI/CD, unsafe deserialisation.\n- **A09 Security Logging and Monitoring Failures.**\n- **A10 Server-Side Request Forgery (SSRF)** (folded into Broken Access Control in 2025).',
    'Mention defences in one line each: authorisation checks on every request (server-side), parameterised queries, output encoding, dependency scanning, secure defaults, MFA and rate limiting, centralised logging and alerting. A newer **2025 edition** has been published: Broken Access Control stays at #1 and now absorbs SSRF, Security Misconfiguration moves to #2, “Vulnerable and Outdated Components” becomes **A03 Software Supply Chain Failures**, and **A10 Mishandling of Exceptional Conditions** is new. Check the official OWASP page for the current list.'
  ],
  followups: ['What is an IDOR and how do you prevent it?', 'What is SSRF?', 'How do you keep third-party dependencies secure?'],
  tags: ['security', 'owasp', 'web'],
  related: ['q-sec-sql-injection', 'q-sec-xss-csrf', 'q-sec-password-hashing'],
  checked: '2026-12',
  sources: [
    { t: 'OWASP Top Ten project', u: 'https://owasp.org/www-project-top-ten/', k: 'official', unverified: true },
    { t: 'OWASP — Wikipedia', u: 'https://en.wikipedia.org/wiki/OWASP', k: 'wiki', unverified: true },
    { t: 'OWASP Top 10:2025 — Introduction', u: 'https://owasp.org/Top10/2025/0x00_2025-Introduction/', k: 'official' }
  ]
}, {
  id: 'q-sec-sql-injection',
  title: 'What is SQL injection and how do you prevent it?',
  topic: 'security',
  level: 'easy',
  answer: [
    '**SQL injection** happens when user input is concatenated into a SQL string, so the input changes the query’s structure. With `"SELECT * FROM users WHERE email = \'" + email + "\'"`, an attacker enters `\' OR \'1\'=\'1` and the query returns every user; worse inputs can read other tables or delete data.',
    '**Prevention:**\n- **Parameterised queries / prepared statements:** `SELECT * FROM users WHERE email = ?` with the value bound separately (JDBC `PreparedStatement`, JPA named parameters, Python DB-API placeholders). The database treats input purely as data. This is the primary defence.\n- ORMs help, but raw/native queries built with string concatenation are still vulnerable.\n- **Allow-lists** for parts that cannot be parameterised, such as column names in `ORDER BY`.\n- **Least privilege:** the app’s DB user should not be able to drop tables or read unrelated schemas.\n- Input validation and a WAF as extra layers, not replacements.',
    'The same idea applies to NoSQL injection, OS command injection and LDAP injection: never build commands by gluing strings with untrusted input.'
  ],
  followups: ['Why do prepared statements prevent injection?', 'How can ORDER BY be injected and how do you prevent it?', 'What is blind SQL injection?'],
  tags: ['security', 'sql', 'injection'],
  related: ['q-sec-owasp-top10', 'q-sec-xss-csrf'],
  checked: '2026-12',
  sources: [
    { t: 'SQL injection — Wikipedia', u: 'https://en.wikipedia.org/wiki/SQL_injection', k: 'wiki', unverified: true },
    { t: 'OWASP Cheat Sheet Series', u: 'https://cheatsheetseries.owasp.org/', k: 'reference' }
  ]
}, {
  id: 'q-sec-xss-csrf',
  title: 'What are XSS and CSRF attacks? How do you prevent each?',
  topic: 'security',
  level: 'medium',
  answer: [
    '**XSS (Cross-Site Scripting):** an attacker gets their JavaScript to run in other users’ browsers on your site — e.g. a product review containing `<script>` that steals session data. Types: **stored** (saved in DB), **reflected** (in a URL parameter) and **DOM-based** (client code writes untrusted data into the page).\n- Prevention: **context-aware output encoding** (frameworks such as React escape by default — avoid `dangerouslySetInnerHTML` / `innerHTML` with untrusted data), sanitise HTML you must allow (e.g. DOMPurify), a **Content Security Policy** header, and `HttpOnly` cookies so scripts cannot read session tokens.',
    '**CSRF (Cross-Site Request Forgery):** a malicious site makes the victim’s browser send a request to your site, and the browser automatically attaches the victim’s cookies — e.g. a hidden form that submits “transfer money”.\n- Prevention: **anti-CSRF tokens** in forms (the main defence; frameworks such as Spring Security provide them), the **SameSite** cookie attribute (`Lax` or `Strict`) as defence in depth, checking `Origin`/`Referer` headers, and never changing state with GET requests.',
    'Difference in one line: XSS abuses the user’s trust in a site (malicious script runs *inside* your site); CSRF abuses the site’s trust in the user’s browser (requests *from* another site carry the user’s credentials). APIs that use bearer tokens in headers, not cookies, are not exposed to classic CSRF.'
  ],
  followups: ['How does SameSite=Lax protect against CSRF?', 'What is a Content Security Policy?', 'Does React fully prevent XSS?'],
  tags: ['security', 'web', 'xss', 'csrf'],
  related: ['q-sec-owasp-top10', 'q-net-cookies-sessions-jwt', 'q-net-cors'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Cross-site scripting — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cross-site_scripting', k: 'wiki', unverified: true },
    { t: 'Cross-site request forgery — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cross-site_request_forgery', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-sec-password-hashing',
  title: 'How should passwords be stored? Why not MD5 or SHA-256? What is a salt?',
  topic: 'security',
  level: 'medium',
  answer: [
    'Never store passwords in plain text or with reversible encryption. Store a **one-way hash** produced by a **slow, salted password-hashing function**.',
    '- **Why not MD5/SHA-1/SHA-256 alone:** they are designed to be *fast*. GPUs can compute billions of such hashes per second, so leaked hashes of common passwords are cracked quickly. MD5 and SHA-1 also have known collision weaknesses.\n- **Salt:** a unique random value per user, stored next to the hash and mixed in before hashing. Identical passwords then produce different hashes, and precomputed **rainbow tables** become useless.\n- **Work factor:** password-hashing algorithms are deliberately slow and tunable, so each guess costs the attacker real time. OWASP prefers **Argon2id** (winner of the Password Hashing Competition) for new systems, with **scrypt** as an alternative, **bcrypt** mainly for legacy systems (work factor at least 10), and PBKDF2 with a high iteration count where FIPS compliance requires it. Libraries handle salting for you (e.g. Spring Security’s `BCryptPasswordEncoder`).\n- Optional **pepper:** a secret key kept outside the database (e.g. in a secrets manager or HSM).',
    'Also: compare hashes in constant time, rate-limit login attempts, support MFA, check new passwords against known-breached lists, and increase the work factor over time (rehash on the next login).'
  ],
  followups: ['What is the difference between a salt and a pepper?', 'Why is bcrypt slow on purpose?', 'How do you migrate users from MD5 hashes to bcrypt?'],
  tags: ['security', 'authentication', 'hashing'],
  related: ['q-sec-encryption-hashing-encoding', 'q-sec-owasp-top10'],
  checked: '2026-12',
  sources: [
    { t: 'Password Storage Cheat Sheet — OWASP', u: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html', k: 'reference' },
    { t: 'bcrypt — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bcrypt', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-sec-encryption-hashing-encoding',
  title: 'Encoding vs encryption vs hashing — what is the difference?',
  topic: 'security',
  level: 'easy',
  answer: [
    '- **Encoding** transforms data into another format for transport or storage — **no secret, no security**. Anyone can reverse it. Examples: Base64, URL encoding, UTF-8. (A JWT payload is only Base64url-encoded — readable by anyone.)\n- **Encryption** makes data unreadable without a **key** and is reversible by whoever holds the key. **Symmetric** (one shared key, fast — AES) for bulk data; **asymmetric** (public/private key pair — RSA, elliptic curves) for key exchange and digital signatures. Used for data in transit (TLS) and at rest (disk, database, S3).\n- **Hashing** is a **one-way** function producing a fixed-size digest (SHA-256). It cannot be reversed; the same input always gives the same output, and a tiny change in input changes the digest completely. Used for integrity checks (file checksums), digital signatures, deduplication and — with slow salted algorithms — password storage.',
    '**HMAC** combines hashing with a secret key to prove both integrity and authenticity — used to sign webhooks (e.g. payment gateway callbacks) and JWTs with HS256.',
    'Quick test: “Do I need the original data back?” Yes → encryption. No, only verify → hashing. Just need a safe format → encoding.'
  ],
  followups: ['How does a digital signature work?', 'How would you verify a webhook from a payment gateway?', 'Symmetric vs asymmetric encryption — when to use each?'],
  tags: ['security', 'cryptography'],
  related: ['q-sec-password-hashing', 'q-net-https-tls'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Cryptographic hash function — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cryptographic_hash_function', k: 'wiki', unverified: true },
    { t: 'HMAC — Wikipedia', u: 'https://en.wikipedia.org/wiki/HMAC', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-sec-oauth-oidc',
  title: 'Explain OAuth 2.0 and OpenID Connect. What happens when you click “Sign in with Google”?',
  topic: 'security',
  level: 'hard',
  answer: [
    '- **OAuth 2.0** is an **authorisation** framework: it lets an app access a user’s resources on another service (e.g. read Google Calendar) without seeing the user’s password, by obtaining an **access token** with limited **scopes**.\n- **OpenID Connect (OIDC)** is an identity layer on top of OAuth 2.0 for **authentication**: it adds an **ID token** (a JWT with claims like the user’s ID and email) so the app learns *who* logged in.',
    '**“Sign in with Google” (authorisation code flow with PKCE):**\n- The app redirects the browser to Google with `client_id`, `redirect_uri`, `scope=openid email profile`, a `state` value (against CSRF) and a PKCE `code_challenge`.\n- The user logs in to Google and consents.\n- Google redirects back to the app with a short-lived **authorisation code**.\n- The app’s backend exchanges the code (plus the PKCE `code_verifier` and, for confidential clients, the client secret) at Google’s token endpoint for an **ID token**, an **access token** and possibly a **refresh token**.\n- The app verifies the ID token’s signature, issuer, audience and expiry, then creates its own session.',
    '- The old **implicit flow** (tokens directly in the URL) is discouraged; use the code flow with **PKCE** for SPAs and mobile apps.\n- **Client credentials** flow is for service-to-service calls with no user.\n- Access tokens should be short-lived; refresh tokens must be stored securely and rotated.'
  ],
  followups: ['What problem does PKCE solve?', 'Access token vs ID token vs refresh token?', 'Authentication vs authorisation?'],
  tags: ['security', 'authentication', 'oauth'],
  related: ['q-net-cookies-sessions-jwt', 'q-sec-owasp-top10'],
  checked: '2026-12',
  sources: [
    { t: 'RFC 6749: The OAuth 2.0 Authorization Framework', u: 'https://www.rfc-editor.org/rfc/rfc6749', k: 'reference' },
    { t: 'RFC 7636: Proof Key for Code Exchange (PKCE)', u: 'https://www.rfc-editor.org/rfc/rfc7636', k: 'reference' },
    { t: 'RFC 9700: Best Current Practice for OAuth 2.0 Security', u: 'https://www.rfc-editor.org/rfc/rfc9700', k: 'reference' }
  ]
}, {
  id: 'q-test-pyramid',
  title: 'What is the testing pyramid? Explain unit, integration and end-to-end tests.',
  topic: 'testing',
  level: 'easy',
  answer: [
    'The **test pyramid** suggests many fast, cheap tests at the bottom and few slow, expensive ones at the top:',
    '- **Unit tests (base):** test one class or function in isolation, with dependencies replaced by fakes or mocks. Milliseconds each; run on every build. JUnit + Mockito, pytest, Jest.\n- **Integration tests (middle):** test components together with real infrastructure — the repository layer against a real database (often with **Testcontainers**), REST controllers with the Spring context, a Kafka consumer with a real broker.\n- **Contract tests:** verify that a service and its consumers agree on the API (Pact, Spring Cloud Contract) — valuable for microservices.\n- **End-to-end / UI tests (top):** drive the whole system like a user (Selenium, Playwright, Cypress, Appium). Most realistic but slow and flaky; cover only critical journeys such as login → add to cart → pay.',
    'The anti-pattern is the **“ice-cream cone”**: mostly manual and UI tests, few unit tests — slow feedback and fragile releases.',
    'Coverage is a useful signal, not a goal; 100% line coverage with weak assertions proves little. Mutation testing (PIT for Java) checks whether tests actually catch bugs.'
  ],
  followups: ['How do you test code that calls an external payment API?', 'What is Testcontainers?', 'What is a good code-coverage target?'],
  tags: ['testing', 'quality'],
  related: ['q-test-mocks-stubs', 'q-test-tdd', 'q-cicd-pipeline'],
  checked: '2026-12',
  sources: [
    { t: 'The Practical Test Pyramid — martinfowler.com', u: 'https://martinfowler.com/articles/practical-test-pyramid.html', k: 'blog' },
    { t: 'Software testing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Software_testing', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-test-mocks-stubs',
  title: 'Mock vs stub vs fake vs spy — what is the difference? When should you not mock?',
  topic: 'testing',
  level: 'medium',
  answer: [
    'All are **test doubles** — stand-ins for real dependencies:',
    '- **Dummy:** passed around but never used (fills a parameter).\n- **Stub:** returns canned answers: “`getRate()` returns 82.5”. Used to drive the code under test into a particular path. You check the *result* (state verification).\n- **Mock:** pre-programmed with expectations and verifies *interactions*: “`sendSms()` was called exactly once with this number” (behaviour verification). Mockito’s `verify()`.\n- **Fake:** a working but simplified implementation — an in-memory repository, an embedded database.\n- **Spy:** wraps a real object, recording calls; you can stub selected methods.',
    '**When not to mock:**\n- Do not mock types you do not own in detail (e.g. a complex SDK) — wrap them in your own adapter interface and mock that, or use an integration test.\n- Do not mock value objects or simple data classes.\n- Over-mocking ties tests to implementation details: refactoring breaks tests even though behaviour is unchanged. Prefer asserting outcomes over verifying every call.\n- For databases, a real instance in a container usually catches more bugs than mocking the repository.'
  ],
  followups: ['How do you mock a static method or the current time?', 'What does @MockBean do in Spring Boot tests?', 'State vs behaviour verification?'],
  tags: ['testing', 'mocking'],
  related: ['q-test-pyramid', 'q-test-tdd'],
  checked: '2026-12',
  sources: [
    { t: 'Mocks Aren’t Stubs — martinfowler.com', u: 'https://martinfowler.com/articles/mocksArentStubs.html', k: 'blog' },
    { t: 'Test double — Wikipedia', u: 'https://en.wikipedia.org/wiki/Test_double', k: 'wiki' }
  ]
}, {
  id: 'q-test-tdd',
  title: 'What is TDD (test-driven development)? What are its pros and cons?',
  topic: 'testing',
  level: 'easy',
  answer: [
    '**TDD** is a cycle of **Red → Green → Refactor**: write a small failing test for the next bit of behaviour (red), write the simplest code that makes it pass (green), then clean up the code while keeping tests green (refactor). Repeat in small steps.',
    '**Benefits:** forces you to think about requirements and API design from the caller’s point of view; produces a regression safety net as you go; encourages small, decoupled, testable units; makes refactoring less scary.',
    '**Costs and limits:** slower at first; hard for exploratory or UI-heavy work and for unclear requirements; tests that mirror implementation become a maintenance burden; TDD does not replace integration, performance or security testing.',
    '**Related:** **BDD** (behaviour-driven development) describes behaviour in a shared language — Given/When/Then scenarios, often with tools like Cucumber — to align developers, testers and product owners.',
    'Honest answers work best: say where you used TDD (e.g. for pricing or tax-calculation logic with many edge cases) and where you did not.'
  ],
  followups: ['Write the first three tests for a function that validates Indian PAN numbers.', 'TDD vs BDD?'],
  tags: ['testing', 'tdd'],
  related: ['q-test-pyramid', 'q-test-mocks-stubs'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Test-driven development — Wikipedia', u: 'https://en.wikipedia.org/wiki/Test-driven_development', k: 'wiki', unverified: true },
    { t: 'TestDrivenDevelopment — martinfowler.com', u: 'https://martinfowler.com/bliki/TestDrivenDevelopment.html', k: 'blog', unverified: true }
  ]
}, {
  id: 'q-test-flaky',
  title: 'What causes flaky tests and how do you fix them?',
  topic: 'testing',
  level: 'medium',
  answer: [
    'A **flaky test** passes and fails on the same code without changes. Flaky tests destroy trust in CI — people start re-running pipelines and ignoring real failures.',
    '**Common causes and fixes:**\n- **Timing and async:** fixed `sleep()` calls or not waiting for async work → wait for a condition with a timeout (Awaitility in Java, Playwright’s auto-waiting).\n- **Shared state and test order:** tests depend on data left by others, or static/global state → isolate data per test, reset state, randomise order to expose dependencies.\n- **Time and dates:** tests fail at midnight, month-end or in another time zone → inject a clock (`java.time.Clock`) and fix it in tests.\n- **Randomness:** seed random generators.\n- **External dependencies:** real network calls to third-party APIs → stub them (WireMock) or use contract tests.\n- **Resource leaks and parallelism:** port conflicts, unclosed connections → dynamic ports, proper cleanup.\n- **Environment differences:** locale, OS, CPU speed in CI.',
    '**Process:** track flakiness (CI tools report re-run rates), **quarantine** a flaky test with an owner and a ticket rather than ignoring it, and fix the root cause instead of adding automatic retries everywhere.'
  ],
  followups: ['How would you test code that depends on the current time?', 'Is retrying failed tests automatically a good idea?'],
  tags: ['testing', 'ci'],
  related: ['q-test-pyramid', 'q-cicd-pipeline'],
  checked: '2026-12',
  sources: [
    { t: 'Eradicating Non-Determinism in Tests — martinfowler.com', u: 'https://martinfowler.com/articles/nonDeterminism.html', k: 'blog' }
  ]
}, {
  id: 'q-fe-react-rendering',
  title: 'How does React rendering work? What is the virtual DOM, reconciliation, and why do keys matter?',
  topic: 'frontend',
  level: 'medium',
  answer: [
    'A React component is a function of props and state that returns a description of the UI. When state changes, React **re-renders** that component (and, by default, its children) to get a new description, then **commits** only the necessary changes to the real DOM. Rendering is just calling your function; committing touches the DOM.',
    '**Reconciliation:** React compares the new element tree with the previous one (the “virtual DOM” idea). Heuristics keep it fast (roughly linear): elements of a different type are replaced entirely; same-type elements are updated in place; list children are matched by **key**.',
    '**Keys:** give list items a stable, unique key (like a database id). With the array **index** as key, inserting or reordering items makes React reuse the wrong component instances — input values, focus and local state end up on the wrong rows.',
    '**Avoiding unnecessary re-renders:** keep state as local as possible; `React.memo` for pure components; `useMemo`/`useCallback` to keep props referentially stable when it matters; split large contexts; virtualise very long lists (react-window). Measure with the React DevTools Profiler before optimising. Newer tooling such as the React Compiler can apply memoisation automatically.'
  ],
  followups: ['Why is using the array index as key a problem?', 'When does a child re-render if its props did not change?', 'What does React.memo do?'],
  tags: ['frontend', 'react'],
  related: ['q-fe-react-hooks', 'q-fe-core-web-vitals'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Render and Commit — React documentation', u: 'https://react.dev/learn/render-and-commit', k: 'docs', unverified: true },
    { t: 'Rendering Lists (keys) — React documentation', u: 'https://react.dev/learn/rendering-lists', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-fe-react-hooks',
  title: 'Explain useState and useEffect. What are the rules of hooks and common useEffect mistakes?',
  topic: 'frontend',
  level: 'medium',
  answer: [
    '- **useState** stores state across renders: `const [count, setCount] = useState(0)`. Updates are scheduled, not immediate; use the functional form `setCount(c => c + 1)` when the new value depends on the old one.\n- **useEffect** synchronises the component with something **outside** React (network, subscriptions, timers, DOM APIs). It runs after render; the dependency array controls when it re-runs; returning a function provides cleanup (unsubscribe, clear timers, abort fetches).',
    '**Rules of hooks:** call hooks only at the top level of a component or custom hook — never inside conditions, loops or nested functions — because React identifies hooks by call order.',
    '**Common mistakes:**\n- Missing dependencies → **stale closures** reading old state (the ESLint `react-hooks/exhaustive-deps` rule catches these).\n- Objects or functions created during render used as dependencies → the effect runs every render.\n- Using an effect to compute derived data (`fullName` from first and last name) → just compute it during render.\n- Fetching in an effect without cleanup → race conditions when responses arrive out of order; use an `AbortController` or a library such as TanStack Query.\n- In development, Strict Mode deliberately runs effects twice to expose missing cleanup.',
    'Other hooks: `useRef` (mutable value or DOM reference without re-render), `useMemo`/`useCallback`, `useContext`, `useReducer` for complex state.'
  ],
  followups: ['Why does my effect run twice in development?', 'Build a custom useDebounce hook.', 'useMemo vs useCallback?'],
  tags: ['frontend', 'react', 'hooks'],
  related: ['q-fe-react-rendering', 'q-js-closures', 'q-js-debounce-throttle'],
  checked: '2026-12',
  sources: [
    { t: 'useEffect — React documentation', u: 'https://react.dev/reference/react/useEffect', k: 'docs' },
    { t: 'You Might Not Need an Effect — React documentation', u: 'https://react.dev/learn/you-might-not-need-an-effect', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-fe-core-web-vitals',
  title: 'What are Core Web Vitals (LCP, INP, CLS) and how do you improve them?',
  topic: 'frontend',
  level: 'medium',
  answer: [
    '**Core Web Vitals** are Google’s user-centred metrics for loading, responsiveness and visual stability, measured at the 75th percentile of real page loads:',
    '- **LCP (Largest Contentful Paint)** — when the main content (hero image or headline) appears. Good: ≤ 2.5 s. Improve with a fast server response and CDN, preloading the hero image, modern formats (WebP/AVIF) with proper sizes, not lazy-loading the LCP image, and removing render-blocking CSS/JS.\n- **INP (Interaction to Next Paint)** — how quickly the page visually responds to clicks, taps and key presses; it replaced FID as a Core Web Vital. Good: ≤ 200 ms. Improve by breaking up long JavaScript tasks, shipping less JS (code splitting), deferring third-party scripts, and avoiding heavy work in event handlers.\n- **CLS (Cumulative Layout Shift)** — unexpected movement of content. Good: ≤ 0.1. Improve by setting width/height or `aspect-ratio` on images, videos and ads, reserving space for banners, and using `font-display` carefully.',
    '**Measuring:** field data from real users (Chrome UX Report, PageSpeed Insights, the `web-vitals` JS library) and lab data (Lighthouse, Chrome DevTools Performance panel). Lab tools cannot measure INP directly; Total Blocking Time is the usual lab proxy.',
    'Indian context: test on mid-range Android phones and throttled 4G — that is what many users have, and it exposes JavaScript cost quickly.'
  ],
  followups: ['Why did INP replace FID?', 'How do you find what is causing layout shifts?', 'How would you make an image-heavy product listing page load faster?'],
  tags: ['frontend', 'performance', 'web-vitals'],
  related: ['q-fe-critical-rendering-path', 'q-fe-react-rendering'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Web Vitals — web.dev', u: 'https://web.dev/articles/vitals', k: 'docs', unverified: true },
    { t: 'Interaction to Next Paint (INP) — web.dev', u: 'https://web.dev/articles/inp', k: 'docs', unverified: true },
    { t: 'How the Core Web Vitals metrics thresholds were defined — web.dev', u: 'https://web.dev/articles/defining-core-web-vitals-thresholds', k: 'docs' }
  ]
}, {
  id: 'q-fe-critical-rendering-path',
  title: 'Explain the browser’s critical rendering path. What are reflow and repaint, and how do async and defer differ?',
  topic: 'frontend',
  level: 'medium',
  answer: [
    '**Critical rendering path:** HTML is parsed into the **DOM**; CSS into the **CSSOM**; together they form the **render tree** (visible elements with computed styles) → **layout** (compute sizes and positions) → **paint** (fill in pixels) → **composite** (combine layers on the GPU). CSS is render-blocking; synchronous scripts block HTML parsing.',
    '**Scripts:**\n- `<script>` (plain): parsing stops while the script downloads and executes.\n- `async`: downloads in parallel, executes as soon as ready — order not guaranteed. Good for independent scripts such as analytics.\n- `defer`: downloads in parallel, executes in order after HTML parsing finishes. Good for app scripts. ES modules are deferred by default.',
    '**Reflow (layout) vs repaint:** changing geometry (width, adding elements, font size) forces layout recalculation — expensive, may cascade to many elements. Changing only appearance (colour, visibility) causes a repaint. `transform` and `opacity` changes can often be handled at the compositing stage — best for animations.',
    '**Avoid layout thrashing:** do not interleave DOM reads (`offsetHeight`) and writes in a loop; batch reads, then writes, or use `requestAnimationFrame`.',
    'Optimisations: inline critical CSS, preload key resources, minify and compress (gzip/Brotli), lazy-load below-the-fold images, and use HTTP caching.'
  ],
  followups: ['async vs defer — which for a third-party chat widget?', 'What is layout thrashing?', 'Why animate transform instead of top/left?'],
  tags: ['frontend', 'performance', 'browser'],
  related: ['q-fe-core-web-vitals', 'q-net-type-url'],
  checked: '2026-12',
  sources: [
    { t: 'Critical rendering path — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/Performance/Critical_rendering_path', k: 'docs' },
    { t: 'The script element — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script', k: 'docs' }
  ]
}, {
  id: 'q-ml-bias-variance',
  title: 'Explain the bias–variance trade-off, overfitting and how to prevent it.',
  topic: 'ml',
  level: 'medium',
  answer: [
    '- **Bias:** error from overly simple assumptions — the model misses real patterns (**underfitting**). High error on both training and test data. Example: a straight line fitted to clearly curved data.\n- **Variance:** error from being too sensitive to the particular training data — the model memorises noise (**overfitting**). Very low training error, much higher test error.\n- Making a model more complex usually lowers bias and raises variance; the goal is the sweet spot with the lowest error on unseen data.',
    '**Detecting overfitting:** compare training vs validation metrics, or plot learning curves; use **k-fold cross-validation** for reliable estimates.',
    '**Fixes for overfitting:** more (or augmented) training data; simpler models or fewer features; **regularisation** — L2/Ridge (shrinks weights), L1/Lasso (can drive weights to zero, acting as feature selection); **early stopping**; **dropout** in neural networks; pruning or limiting tree depth; ensembles such as bagging (random forests reduce variance).',
    '**Fixes for underfitting:** a more expressive model, better features, less regularisation, training longer.'
  ],
  followups: ['L1 vs L2 regularisation?', 'How does a random forest reduce variance?', 'Why do we need a separate validation set besides the test set?'],
  tags: ['ml', 'fundamentals'],
  related: ['q-ml-precision-recall', 'q-ml-data-leakage'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Bias–variance tradeoff — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bias%E2%80%93variance_tradeoff', k: 'wiki', unverified: true },
    { t: 'Cross-validation — scikit-learn documentation', u: 'https://scikit-learn.org/stable/modules/cross_validation.html', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-ml-precision-recall',
  title: 'Explain accuracy, precision, recall and F1. Which metric would you use for fraud detection?',
  topic: 'ml',
  level: 'medium',
  answer: [
    'From the **confusion matrix** (TP, FP, TN, FN):\n- **Accuracy** = (TP + TN) / total.\n- **Precision** = TP / (TP + FP) — of the items flagged positive, how many really are.\n- **Recall** (sensitivity) = TP / (TP + FN) — of the real positives, how many we caught.\n- **F1** = harmonic mean of precision and recall — a single balanced number.',
    '**Fraud detection:** fraud may be well under 1% of transactions, so a model that predicts “not fraud” every time has over 99% accuracy and is useless — accuracy is misleading on **imbalanced** data. Focus on recall (catch fraud) while keeping precision acceptable (do not block too many genuine UPI or card payments). Use the **precision–recall curve** and PR-AUC rather than ROC-AUC, which can look optimistic on heavy imbalance, and choose the decision **threshold** from business costs: a missed fraud costs money, a false block costs customer trust and support load.',
    '- Precision matters most when false positives are costly (spam filter hiding important emails).\n- Recall matters most when misses are costly (cancer screening, fraud).\n- Handling imbalance: class weights, resampling (undersampling or SMOTE-style oversampling), anomaly-detection approaches.'
  ],
  followups: ['ROC-AUC vs PR-AUC — when to use which?', 'How do you choose a classification threshold?', 'How do you handle class imbalance?'],
  tags: ['ml', 'metrics'],
  related: ['q-ml-bias-variance', 'q-ml-data-leakage'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Precision and recall — Wikipedia', u: 'https://en.wikipedia.org/wiki/Precision_and_recall', k: 'wiki', unverified: true },
    { t: 'Metrics and scoring — scikit-learn documentation', u: 'https://scikit-learn.org/stable/modules/model_evaluation.html', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-ml-supervised-unsupervised',
  title: 'Supervised vs unsupervised vs reinforcement learning — explain with examples.',
  topic: 'ml',
  level: 'easy',
  answer: [
    '- **Supervised learning:** learn from labelled examples (input → known output). **Classification** predicts categories (spam or not, loan default yes/no); **regression** predicts numbers (house price in lakhs, delivery time in minutes). Algorithms: linear/logistic regression, decision trees, random forests, gradient boosting (XGBoost, LightGBM), neural networks.\n- **Unsupervised learning:** find structure in unlabelled data. **Clustering** (k-means, DBSCAN — customer segmentation), **dimensionality reduction** (PCA, t-SNE — visualisation, compression), **anomaly detection** (unusual transactions), association rules (“frequently bought together”).\n- **Reinforcement learning:** an agent learns by acting in an environment and receiving rewards — game playing, robotics, some recommendation and pricing systems, and fine-tuning language models from human feedback (RLHF).\n- **Self-supervised learning:** labels come from the data itself (predict the next word, a masked word or an image patch) — how large language models are pre-trained.',
    'Typical interview follow-up: pick a business problem and say which type fits, what the label is, which features you would use and how you would evaluate it.'
  ],
  followups: ['How does k-means work and how do you choose k?', 'Logistic regression is called regression — why is it used for classification?', 'Which model would you try first for tabular data?'],
  tags: ['ml', 'fundamentals'],
  related: ['q-ml-bias-variance', 'q-ml-precision-recall'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Machine learning — Wikipedia', u: 'https://en.wikipedia.org/wiki/Machine_learning', k: 'wiki', unverified: true },
    { t: 'scikit-learn user guide', u: 'https://scikit-learn.org/stable/user_guide.html', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-ml-data-leakage',
  title: 'What is data leakage? How do you split data correctly for training and evaluation?',
  topic: 'ml',
  level: 'hard',
  answer: [
    '**Data leakage** happens when information that would not be available at prediction time sneaks into training, so offline metrics look excellent but the model fails in production.',
    '**Common forms:**\n- **Target leakage:** a feature derived from the outcome — e.g. using “chargeback_filed” to predict fraud, or “days_overdue” to predict loan default at application time.\n- **Train–test contamination:** fitting scalers, encoders or feature selection on the *whole* dataset before splitting. Fit preprocessing on the training fold only — scikit-learn **Pipelines** do this correctly inside cross-validation.\n- **Temporal leakage:** random splits on time-series data let the model see the future. Use time-based splits (train on Jan–Sep, validate on Oct, test on Nov).\n- **Group leakage:** the same customer or patient appears in both train and test; use group-aware splits (`GroupKFold`).\n- Duplicates across splits.',
    '**Correct workflow:** split into train / validation / test (or use cross-validation on train plus a held-out test set); tune only on validation; touch the test set once at the end. After deployment, monitor for **data drift** and compare live performance with offline estimates.',
    'Red flag in interviews and practice: a suspiciously high metric (e.g. 0.99 AUC on a hard problem) should trigger a leakage investigation, not celebration.'
  ],
  followups: ['How would you split data for a model predicting next month’s sales?', 'Why must a scaler be fitted only on training data?', 'What is data drift and how do you monitor it?'],
  tags: ['ml', 'evaluation'],
  related: ['q-ml-bias-variance', 'q-ml-precision-recall'],
  checked: '2026-12',
  sources: [
    { t: 'Leakage (machine learning) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Leakage_(machine_learning)', k: 'wiki', unverified: true },
    { t: 'Common pitfalls and recommended practices — scikit-learn documentation', u: 'https://scikit-learn.org/stable/common_pitfalls.html', k: 'docs' }
  ]
});
