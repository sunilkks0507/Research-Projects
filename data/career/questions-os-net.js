/* data/career/questions-os-net.js — collection: questions (operating systems and computer networks) */
window.SITE.questions.push({
  id: 'q-os-process-vs-thread',
  title: 'What is the difference between a process and a thread?',
  topic: 'os',
  level: 'easy',
  confidence: 'medium',
  checked: '2026-12',
  answer: [
    'A **process** is a running program with its own **address space** (code, heap, stack, open files, environment). The OS isolates processes from each other, so one crashing usually does not take down another.',
    'A **thread** is a unit of execution *inside* a process. Threads of the same process share the heap, code and open files, but each has its own **stack**, registers and program counter.',
    '- Creating and switching threads is cheaper than processes (no new address space, fewer cache/TLB effects).\n- Threads communicate through shared memory — fast, but needs synchronisation (locks) to avoid race conditions. Processes communicate via IPC: pipes, sockets, shared memory segments, message queues.\n- A bug in one thread (e.g. memory corruption) can crash the whole process.',
    'Examples: Chrome runs each site in separate processes for isolation and security; a Java web server handles requests on threads from a pool; Python uses `multiprocessing` to sidestep the GIL.'
  ],
  followups: ['What is a context switch and why is it costly?', 'What do threads share and not share?', 'User-level vs kernel-level threads?'],
  tags: ['os', 'concurrency'],
  related: ['q-os-context-switch', 'q-os-race-condition', 'q-python-gil'],
  sources: [
    { t: 'Process (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Process_(computing)', k: 'wiki', unverified: true },
    { t: 'Thread (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Thread_(computing)', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-os-deadlock',
  title: 'What is a deadlock? State the four Coffman conditions and ways to handle deadlocks.',
  topic: 'os',
  level: 'medium',
  checked: '2026-12',
  answer: [
    'A **deadlock** is a state where a set of processes or threads each wait for a resource held by another in the set, so none can proceed.',
    '**Coffman conditions** — all four must hold at once:\n- **Mutual exclusion:** a resource can be held by only one at a time.\n- **Hold and wait:** a holder can request more resources while keeping what it has.\n- **No preemption:** resources cannot be forcibly taken away.\n- **Circular wait:** a cycle of processes each waiting for the next.',
    '**Strategies:**\n- **Prevention:** break a condition — e.g. impose a global lock order (breaks circular wait) or request all resources at once (breaks hold-and-wait).\n- **Avoidance:** grant requests only if the system stays in a safe state — the **Banker’s algorithm**.\n- **Detection and recovery:** build a wait-for graph, detect cycles, then abort or roll back a victim. Databases do this: they detect deadlocked transactions and kill one.\n- **Ignore it** (“ostrich algorithm”): most general-purpose OSes leave it to applications.'
  ],
  followups: ['Explain the Banker’s algorithm with an example.', 'Difference between deadlock, livelock and starvation?', 'How do databases resolve deadlocks?'],
  tags: ['os', 'deadlock'],
  related: ['q-java-deadlock', 'q-os-mutex-semaphore'],
  sources: [
    { t: 'Deadlock (computer science) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Deadlock_(computer_science)', k: 'wiki' },
    { t: 'Banker’s algorithm — Wikipedia', u: 'https://en.wikipedia.org/wiki/Banker%27s_algorithm', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-os-mutex-semaphore',
  title: 'Mutex vs semaphore — what is the difference? Explain the producer–consumer problem.',
  topic: 'os',
  level: 'medium',
  checked: '2026-12',
  answer: [
    '- A **mutex** (mutual-exclusion lock) lets exactly one thread into a critical section. It has an **owner**: the thread that locked it must unlock it.\n- A **semaphore** is a counter with two atomic operations, `wait` (P, decrement, block if zero) and `signal` (V, increment). A **counting semaphore** allows up to N holders — e.g. limit to 10 concurrent DB connections. A **binary semaphore** (0/1) looks like a mutex but has no ownership, so it is often used for **signalling** between threads.',
    '**Producer–consumer (bounded buffer):** producers add items to a fixed-size buffer, consumers remove them. Use three primitives: `empty` semaphore initialised to N (free slots), `full` initialised to 0 (filled slots), and a `mutex` protecting the buffer. Producer: `wait(empty); lock; add; unlock; signal(full)`. Consumer: `wait(full); lock; remove; unlock; signal(empty)`. Getting the order wrong (locking the mutex before waiting on the semaphore) can deadlock.',
    'In Java, `BlockingQueue` (e.g. `ArrayBlockingQueue`) implements exactly this; `Semaphore` lives in `java.util.concurrent`. Message brokers like Kafka are the distributed version of the same idea.'
  ],
  followups: ['What is a spinlock and when is it better than a mutex?', 'Explain the dining philosophers problem.', 'What is a monitor / condition variable?'],
  tags: ['os', 'synchronisation'],
  related: ['q-os-race-condition', 'q-os-deadlock'],
  sources: [
    { t: 'Semaphore (programming) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Semaphore_(programming)', k: 'wiki', unverified: true },
    { t: 'Producer–consumer problem — Wikipedia', u: 'https://en.wikipedia.org/wiki/Producer%E2%80%93consumer_problem', k: 'wiki' }
  ]
}, {
  id: 'q-os-race-condition',
  title: 'What is a race condition and a critical section? How do you prevent race conditions?',
  topic: 'os',
  level: 'easy',
  checked: '2026-12',
  answer: [
    'A **race condition** happens when the result depends on the unpredictable timing of threads accessing shared data. Classic example: two threads run `count = count + 1` 1,000 times each; the final value is often less than 2,000, because each increment is really read → add → write, and the steps interleave so updates are lost.',
    'A **critical section** is the piece of code that touches shared state and must not be executed by more than one thread at a time. A correct solution needs mutual exclusion, progress, and bounded waiting.',
    '**Prevention:**\n- Locks/mutexes or `synchronized` blocks around the critical section.\n- Atomic operations (compare-and-swap, `AtomicInteger`).\n- Avoid shared mutable state: immutable objects, thread confinement, message passing.\n- In databases: transactions, row locks, or atomic `UPDATE … SET x = x + 1`.',
    'Real-world race: two users booking the last seat at the same moment — both read “1 seat left” and both succeed unless the check-and-book is atomic.'
  ],
  followups: ['What is a check-then-act race?', 'What is Peterson’s solution?', 'How would you find a race condition in production?'],
  tags: ['os', 'concurrency'],
  related: ['q-os-mutex-semaphore', 'q-java-synchronized-volatile', 'q-db-locking'],
  sources: [
    { t: 'Race condition — Wikipedia', u: 'https://en.wikipedia.org/wiki/Race_condition', k: 'wiki', unverified: true },
    { t: 'Critical section — Wikipedia', u: 'https://en.wikipedia.org/wiki/Critical_section', k: 'wiki' }
  ]
}, {
  id: 'q-os-virtual-memory-paging',
  title: 'What is virtual memory? Explain paging, page tables, the TLB and page faults.',
  topic: 'os',
  level: 'medium',
  confidence: 'medium',
  checked: '2026-12',
  answer: [
    '**Virtual memory** gives each process the illusion of a large, private, contiguous address space. The OS and the CPU’s memory management unit (MMU) translate virtual addresses to physical RAM addresses. Benefits: isolation between processes, programs larger than RAM, and sharing of common pages (shared libraries).',
    '**Paging:** memory is divided into fixed-size **pages** (commonly 4 KB) in virtual space and **frames** in physical memory. A **page table** per process maps page numbers to frame numbers, with permission bits (read/write/execute). Modern 64-bit systems use multi-level page tables to save space.',
    '**TLB (Translation Lookaside Buffer):** a small, fast cache of recent translations inside the CPU. A TLB hit makes translation nearly free; a miss requires walking the page table. Huge pages (2 MB or 1 GB) reduce TLB misses for databases and JVMs with big heaps.',
    '**Page fault:** the page is not in RAM. The OS finds it (on disk in swap, or in a file for memory-mapped files), loads it into a free frame — evicting another page if needed — updates the page table and restarts the instruction. Too many faults cause **thrashing**.',
    '- Paging avoids external fragmentation; segmentation divides memory into variable-size logical segments and can suffer external fragmentation.'
  ],
  followups: ['What happens on a page fault, step by step?', 'Why are huge pages useful for databases?', 'Paging vs segmentation?'],
  tags: ['os', 'memory'],
  related: ['q-os-page-replacement', 'q-jvm-memory-areas'],
  sources: [
    { t: 'Virtual memory — Wikipedia', u: 'https://en.wikipedia.org/wiki/Virtual_memory', k: 'wiki', unverified: true },
    { t: 'Memory paging — Wikipedia', u: 'https://en.wikipedia.org/wiki/Memory_paging', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-os-page-replacement',
  title: 'Explain page replacement algorithms (FIFO, LRU, Optimal) and thrashing. What is Belady’s anomaly?',
  topic: 'os',
  level: 'medium',
  checked: '2026-12',
  answer: [
    'When RAM is full and a page fault occurs, the OS must choose a page to evict.',
    '- **FIFO:** evict the oldest loaded page. Simple, but may evict heavily used pages. Suffers **Belady’s anomaly** — adding more frames can *increase* page faults for some reference strings (e.g. 1,2,3,4,1,2,5,1,2,3,4,5 gives 9 faults with 3 frames and 10 with 4).\n- **Optimal (OPT/MIN):** evict the page that will not be used for the longest time in the future. Impossible in practice (needs the future) but the benchmark for others.\n- **LRU:** evict the page unused for the longest time. Good approximation of OPT; exact LRU is costly in hardware, so OSes use approximations such as the **Clock (second-chance)** algorithm with reference bits. LRU does not suffer Belady’s anomaly.',
    '**Thrashing:** the combined working sets of running processes exceed RAM, so the system spends most of its time swapping pages in and out and CPU utilisation collapses. Fixes: reduce the number of active processes, add RAM, use working-set or page-fault-frequency control.',
    'Interviewers often give a reference string and ask you to count faults for each algorithm — practise one by hand.'
  ],
  followups: ['Count page faults for a given reference string with 3 frames under LRU.', 'How does the Clock algorithm approximate LRU?'],
  tags: ['os', 'memory'],
  related: ['q-os-virtual-memory-paging', 'q-lru-cache'],
  sources: [
    { t: 'Page replacement algorithm — Wikipedia', u: 'https://en.wikipedia.org/wiki/Page_replacement_algorithm', k: 'wiki', unverified: true },
    { t: 'Thrashing (computer science) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Thrashing_(computer_science)', k: 'wiki' }
  ]
}, {
  id: 'q-os-cpu-scheduling',
  title: 'Explain CPU scheduling algorithms: FCFS, SJF, Round Robin and priority scheduling.',
  topic: 'os',
  level: 'easy',
  checked: '2026-12',
  answer: [
    'The scheduler decides which ready process runs next. Metrics: waiting time, turnaround time, response time, throughput and fairness.',
    '- **FCFS (First Come, First Served):** non-preemptive queue. Simple, but a long job delays all short ones (**convoy effect**).\n- **SJF (Shortest Job First):** minimises average waiting time; its preemptive form is **SRTF**. Needs burst-time estimates and can **starve** long jobs.\n- **Round Robin:** each process gets a **time quantum** (e.g. 10–100 ms), then goes to the back of the queue. Good response time for interactive systems; too small a quantum wastes time on context switches, too large becomes FCFS.\n- **Priority scheduling:** highest priority runs first; starvation is fixed with **aging** (gradually raising the priority of waiting processes).\n- **Multilevel feedback queues:** several queues with different quanta; processes move between them based on behaviour — favours interactive tasks.',
    'Linux has long used the **Completely Fair Scheduler (CFS)**, which tracks virtual runtime in a red–black tree; newer kernels (6.6 onwards) moved to the EEVDF scheduler, a refinement of the same fair-share idea.'
  ],
  followups: ['Compute average waiting time for given burst times under SJF and Round Robin.', 'What is starvation and how does aging fix it?'],
  tags: ['os', 'scheduling'],
  related: ['q-os-context-switch'],
  sources: [
    { t: 'Scheduling (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Scheduling_(computing)', k: 'wiki', unverified: true },
    { t: 'Completely Fair Scheduler — Wikipedia', u: 'https://en.wikipedia.org/wiki/Completely_Fair_Scheduler', k: 'wiki', unverified: true },
    { t: 'EEVDF Scheduler — Linux kernel documentation', u: 'https://docs.kernel.org/next/scheduler/sched-eevdf.html', k: 'docs' }
  ]
}, {
  id: 'q-os-context-switch',
  title: 'What is a context switch? What are user mode, kernel mode and system calls?',
  topic: 'os',
  level: 'medium',
  confidence: 'medium',
  checked: '2026-12',
  answer: [
    '**User mode vs kernel mode:** the CPU runs application code in a restricted **user mode** (cannot touch hardware or other processes’ memory) and OS code in privileged **kernel mode**. This protects the system from buggy or malicious programs.',
    'A **system call** is the controlled doorway from user mode into the kernel — `read`, `write`, `open`, `fork`, `mmap`, `socket`. The program executes a special instruction, the CPU switches to kernel mode, the kernel does the work and returns. Each call has overhead, which is why buffered I/O batches many small writes into fewer calls.',
    'A **context switch** is when the CPU stops running one thread/process and starts another: the kernel saves the current registers, program counter and stack pointer, picks the next task, and restores its state. Switching between processes also switches the address space (page tables), which can flush TLB entries and pollute caches — so it is more expensive than switching threads of the same process.',
    '- Triggers: timer interrupt (time slice over), blocking I/O, a higher-priority task becoming ready.\n- Too many threads → lots of switching overhead; this is one reason event-loop servers (Node.js, Nginx) and virtual threads exist.'
  ],
  followups: ['What happens step by step when a program calls read()?', 'Why is a process switch costlier than a thread switch?', 'What is an interrupt?'],
  tags: ['os'],
  related: ['q-os-process-vs-thread', 'q-os-cpu-scheduling', 'q-node-single-thread'],
  sources: [
    { t: 'Context switch — Wikipedia', u: 'https://en.wikipedia.org/wiki/Context_switch', k: 'wiki', unverified: true },
    { t: 'System call — Wikipedia', u: 'https://en.wikipedia.org/wiki/System_call', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-os-fork-zombie',
  title: 'What do fork() and exec() do? What are zombie and orphan processes?',
  topic: 'os',
  level: 'medium',
  checked: '2026-12',
  answer: [
    '`fork()` creates a child process that is a copy of the parent. It returns **0 in the child** and the **child’s PID in the parent** (−1 on failure). Modern kernels use **copy-on-write**, so memory pages are shared until one side writes to them. `exec()` replaces the current process’s program with a new one. A shell runs a command by forking, then calling exec in the child, while the parent waits.',
    '- **Zombie process:** a child that has exited but whose parent has not yet read its exit status with `wait()`. It holds only a process-table entry (shown as `Z`/defunct in `ps`). Many zombies can exhaust PIDs. Fix: the parent must `wait()`/handle `SIGCHLD`.\n- **Orphan process:** a child whose parent exited first. It is adopted by `init`/`systemd` (PID 1), which reaps it when it exits.',
    'Classic puzzle: how many times does “hello” print after `fork(); fork(); fork(); printf("hello");`? Answer: 2³ = **8** processes, so 8 times.',
    '- In Docker, your app often runs as PID 1 and must reap children itself — that is why minimal init processes such as `tini` (`docker run --init`) exist.'
  ],
  followups: ['How many processes are created by n fork() calls?', 'What is copy-on-write?', 'Why might a container accumulate zombie processes?'],
  tags: ['os', 'linux', 'processes'],
  related: ['q-os-process-vs-thread'],
  sources: [
    { t: 'fork(2) — Linux manual page', u: 'https://man7.org/linux/man-pages/man2/fork.2.html', k: 'docs' },
    { t: 'Zombie process — Wikipedia', u: 'https://en.wikipedia.org/wiki/Zombie_process', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-net-type-url',
  title: 'What happens when you type a URL like https://www.example.in into the browser and press Enter?',
  topic: 'networking',
  level: 'medium',
  confidence: 'medium',
  checked: '2026-12',
  answer: [
    'A favourite opening question — go layer by layer and let the interviewer pick where to dig.',
    '- **1. Parse the URL:** scheme (https), host, path. The browser may check HSTS (forcing HTTPS) and its caches.\n- **2. DNS lookup:** browser cache → OS cache/hosts file → the configured recursive resolver (ISP, 8.8.8.8, 1.1.1.1) → root servers → `.in` TLD servers → the domain’s authoritative servers → an IP address (A/AAAA record), cached per its TTL.\n- **3. Connect:** TCP three-way handshake (SYN, SYN-ACK, ACK) to port 443, then a **TLS handshake** to agree keys and verify the server’s certificate. With HTTP/3, QUIC over UDP combines transport and TLS setup.\n- **4. HTTP request:** `GET / HTTP/2` with headers (Host, cookies, Accept-Encoding).\n- **5. Server side:** often a CDN edge first; then a load balancer → web server/reverse proxy → application → cache/database → response with status, headers and HTML.\n- **6. Render:** the browser parses HTML into the DOM and CSS into the CSSOM, runs JavaScript, builds the render tree, computes layout, paints and composites. It fetches further resources (CSS, JS, images) in parallel, often over the same connection.',
    'Lower layers you can mention: ARP to find the gateway’s MAC address, routing hop by hop across networks, and NAT at your home router.'
  ],
  followups: ['Explain the TLS handshake in more detail.', 'How does a CDN decide which edge serves you?', 'What makes the page render faster?'],
  tags: ['networking', 'http', 'dns'],
  related: ['q-net-dns', 'q-net-tcp-handshake', 'q-net-https-tls', 'q-fe-critical-rendering-path'],
  sources: [
    { t: 'How browsers work — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/Performance/How_browsers_work', k: 'docs', unverified: true },
    { t: 'Domain Name System — Wikipedia', u: 'https://en.wikipedia.org/wiki/Domain_Name_System', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-net-tcp-vs-udp',
  title: 'TCP vs UDP — differences and when to use each.',
  topic: 'networking',
  level: 'easy',
  checked: '2026-12',
  answer: [
    '**TCP (Transmission Control Protocol)** is connection-oriented and reliable: handshake before data, ordered delivery, retransmission of lost segments, flow control (do not overwhelm the receiver) and congestion control (do not overwhelm the network). It is a byte stream. Used by HTTP/1.1 and HTTP/2, databases, SSH, email.',
    '**UDP (User Datagram Protocol)** is connectionless: it sends independent datagrams with no delivery, order or duplicate guarantees, and a tiny 8-byte header. Lower latency and no head-of-line blocking. Used by DNS queries, video calls and live streaming, online games, VoIP, and QUIC (HTTP/3), which builds its own reliability on top of UDP.',
    '- Rule of thumb: if late data is useless (a video frame, a game position), UDP; if every byte must arrive intact and in order (a payment, a file), TCP.\n- TCP header is 20–60 bytes; UDP’s is 8.\n- UDP supports broadcast and multicast; TCP is one-to-one.'
  ],
  followups: ['How does TCP guarantee ordering and reliability?', 'Why did HTTP/3 move to UDP?', 'What is head-of-line blocking?'],
  tags: ['networking', 'tcp', 'udp'],
  related: ['q-net-tcp-handshake', 'q-net-http-versions'],
  sources: [
    { t: 'RFC 9293: Transmission Control Protocol (TCP)', u: 'https://www.rfc-editor.org/rfc/rfc9293', k: 'reference' },
    { t: 'RFC 768: User Datagram Protocol', u: 'https://www.rfc-editor.org/rfc/rfc768', k: 'reference', unverified: true }
  ]
}, {
  id: 'q-net-tcp-handshake',
  title: 'Explain the TCP three-way handshake and connection termination. Why three steps and not two?',
  topic: 'networking',
  level: 'medium',
  checked: '2026-12',
  answer: [
    '**Opening:**\n- Client → server: **SYN** with its initial sequence number (ISN) x.\n- Server → client: **SYN-ACK** — its own ISN y and ACK = x + 1.\n- Client → server: **ACK** = y + 1. Data can now flow both ways.',
    '**Why three:** both sides must choose a starting sequence number and confirm that the other received it. With only two steps, the server could not know whether the client got its sequence number, and delayed duplicate SYNs from old connections could open half-valid connections.',
    '**Closing (four-way):** each direction closes separately — FIN, ACK from one side, then FIN, ACK from the other (sometimes combined into three segments). The side that closes first enters **TIME_WAIT** for 2×MSL (maximum segment lifetime) so stray packets from the old connection die out and the final ACK can be resent if lost.',
    '- **SYN flood** attacks send many SYNs without completing the handshake, filling the server’s backlog; **SYN cookies** defend against it.\n- Each new TCP + TLS connection costs round trips, which is why keep-alive, connection pooling and HTTP/2 multiplexing matter.'
  ],
  followups: ['What is TIME_WAIT and why can many TIME_WAIT sockets be a problem?', 'How do SYN cookies work?', 'What are flow control and congestion control?'],
  tags: ['networking', 'tcp'],
  related: ['q-net-tcp-vs-udp', 'q-net-https-tls'],
  sources: [
    { t: 'RFC 9293: Transmission Control Protocol (TCP)', u: 'https://www.rfc-editor.org/rfc/rfc9293', k: 'reference' },
    { t: 'Transmission Control Protocol — Wikipedia', u: 'https://en.wikipedia.org/wiki/Transmission_Control_Protocol', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-net-http-versions',
  title: 'What are the differences between HTTP/1.1, HTTP/2 and HTTP/3?',
  topic: 'networking',
  level: 'medium',
  checked: '2026-12',
  answer: [
    '- **HTTP/1.1:** text-based; persistent (keep-alive) connections, but one request at a time per connection, so browsers open about 6 connections per host. Pipelining existed but was rarely used due to head-of-line blocking.\n- **HTTP/2** (RFC 9113): binary framing; **multiplexes** many concurrent streams over one TCP connection; HPACK header compression. Its original stream-priority scheme was deprecated in RFC 9113 (replaced by RFC 9218 priorities). Server push was specified but is optional and browsers have largely dropped it. Problem: a single lost TCP packet stalls *all* streams (TCP-level head-of-line blocking).\n- **HTTP/3** (RFC 9114): runs over **QUIC** (RFC 9000), a transport on top of UDP with built-in TLS 1.3. Streams are independent at the transport level, so one lost packet only delays its own stream. Faster setup (1-RTT, optionally 0-RTT resumption) and **connection migration** — a phone switching from Wi-Fi to 4G/5G keeps the same connection.',
    'The semantics — methods, status codes, headers — are the same across versions (RFC 9110); only the wire format and transport change. So your REST API does not need code changes to benefit; it is a server/CDN configuration matter.',
    'HTTP/3 helps most on lossy mobile networks, which is very relevant for Indian users on patchy connections.'
  ],
  followups: ['What is head-of-line blocking at the HTTP and TCP levels?', 'Why is QUIC built on UDP instead of a new transport protocol?', 'What is 0-RTT and its security risk?'],
  tags: ['networking', 'http'],
  related: ['q-net-tcp-vs-udp', 'q-net-https-tls', 'q-net-http-methods-status'],
  sources: [
    { t: 'RFC 9113: HTTP/2', u: 'https://www.rfc-editor.org/rfc/rfc9113', k: 'reference' },
    { t: 'RFC 9114: HTTP/3', u: 'https://www.rfc-editor.org/rfc/rfc9114', k: 'reference', unverified: true }
  ]
}, {
  id: 'q-net-dns',
  title: 'How does DNS work? Explain record types and recursive vs iterative resolution.',
  topic: 'networking',
  level: 'medium',
  confidence: 'medium',
  checked: '2026-12',
  answer: [
    'The **Domain Name System** translates names such as `www.irctc.co.in` into IP addresses through a hierarchical, distributed, heavily cached database.',
    '**Resolution:** your device asks a **recursive resolver** (ISP, corporate, or public like 8.8.8.8 / 1.1.1.1). The resolver does the **iterative** work: ask a **root** server (“who handles .in?”) → the **TLD** servers for `.in` → the domain’s **authoritative** name servers, which return the answer. Every answer is cached for its **TTL**.',
    '**Common records:**\n- **A / AAAA:** name → IPv4 / IPv6 address.\n- **CNAME:** alias to another name (cannot sit at the zone apex).\n- **MX:** mail servers. **TXT:** verification, SPF/DKIM/DMARC email policies.\n- **NS:** the zone’s name servers. **SOA:** zone metadata. **PTR:** reverse lookup. **SRV:** service location.',
    '- DNS normally uses **UDP port 53**, falling back to TCP for large responses and zone transfers; DNS over HTTPS/TLS adds privacy.\n- Low TTLs allow fast failover but increase query load; DNS-based load balancing and GeoDNS route users to nearby servers.\n- “It’s always DNS” — stale caches after a migration are a classic outage cause.'
  ],
  followups: ['Why can’t you put a CNAME at the root of a domain?', 'How would you migrate a site to a new IP with minimal downtime?', 'What is DNS spoofing and how does DNSSEC help?'],
  tags: ['networking', 'dns'],
  related: ['q-net-type-url'],
  sources: [
    { t: 'RFC 1034: Domain Names — Concepts and Facilities', u: 'https://www.rfc-editor.org/rfc/rfc1034', k: 'reference', unverified: true },
    { t: 'Domain Name System — Wikipedia', u: 'https://en.wikipedia.org/wiki/Domain_Name_System', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-net-https-tls',
  title: 'How does HTTPS work? Explain the TLS handshake, certificates, and symmetric vs asymmetric encryption.',
  topic: 'networking',
  level: 'hard',
  checked: '2026-12',
  answer: [
    '**HTTPS** is HTTP over **TLS**, which provides confidentiality (encryption), integrity (tamper detection) and authentication (you are really talking to the bank, not an impostor).',
    '**TLS 1.3 handshake (simplified, one round trip):**\n- **ClientHello:** supported cipher suites, a random value, and a key share (ephemeral Diffie–Hellman public value), plus the server name (SNI).\n- **ServerHello:** chosen cipher and its own key share. Both sides now compute the same shared secret via (EC)DHE and derive session keys. The server then sends its **certificate** and a signature proving it holds the matching private key, and a Finished message.\n- The client verifies the certificate chain up to a trusted **Certificate Authority**, checks the hostname and validity dates, sends Finished, and encrypted application data flows.',
    '**Why both kinds of crypto:** asymmetric (public-key) cryptography is slow but solves authentication and key agreement; symmetric ciphers such as AES-GCM or ChaCha20-Poly1305 are fast and encrypt the actual data with the agreed session keys. Ephemeral key exchange gives **forward secrecy** — stealing the server’s private key later does not decrypt past traffic.',
    '- TLS 1.2 needed two round trips and allowed RSA key exchange (no forward secrecy); TLS 1.3 removed old, weak options.\n- Certificates are commonly issued free and automatically by Let’s Encrypt via the ACME protocol.'
  ],
  followups: ['What is a certificate chain and a root CA?', 'What is forward secrecy?', 'What is mutual TLS (mTLS) and where is it used?'],
  tags: ['networking', 'security', 'tls'],
  related: ['q-net-tcp-handshake', 'q-sec-encryption-hashing-encoding'],
  sources: [
    { t: 'RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3', u: 'https://www.rfc-editor.org/rfc/rfc8446', k: 'reference' },
    { t: 'Transport Layer Security — Wikipedia', u: 'https://en.wikipedia.org/wiki/Transport_Layer_Security', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-net-osi-model',
  title: 'Explain the OSI model and the TCP/IP model. Which protocols work at which layer?',
  topic: 'networking',
  level: 'easy',
  confidence: 'medium',
  checked: '2026-12',
  answer: [
    'The **OSI model** has seven conceptual layers (memory aid, top-down: “All People Seem To Need Data Processing”):\n- **7 Application:** HTTP, DNS, SMTP, FTP\n- **6 Presentation:** encoding, compression, encryption (TLS is often placed here or at 5)\n- **5 Session:** session setup and teardown\n- **4 Transport:** TCP, UDP — ports, reliability (unit: segment/datagram)\n- **3 Network:** IP, ICMP — addressing and routing (unit: packet); routers\n- **2 Data link:** Ethernet, Wi-Fi MAC, ARP — frames within a local network; switches\n- **1 Physical:** cables, radio, signals (bits)',
    'The **TCP/IP model** used in practice has four layers: Application (OSI 5–7), Transport, Internet, and Link (OSI 1–2).',
    'Why it matters in interviews: knowing **L4 vs L7** load balancers, where a firewall or WAF inspects traffic, and debugging layer by layer — physical link up? IP reachable (`ping`, `traceroute`)? port open (`telnet`/`nc`)? TLS valid (`openssl s_client`)? HTTP status (`curl -v`)?'
  ],
  followups: ['At which layer do a switch, a router and a load balancer operate?', 'What does ARP do?', 'How would you debug “site not loading” layer by layer?'],
  tags: ['networking'],
  related: ['q-net-load-balancer', 'q-net-tcp-vs-udp'],
  sources: [
    { t: 'OSI model — Wikipedia', u: 'https://en.wikipedia.org/wiki/OSI_model', k: 'wiki', unverified: true },
    { t: 'Internet protocol suite — Wikipedia', u: 'https://en.wikipedia.org/wiki/Internet_protocol_suite', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-net-http-methods-status',
  title: 'Explain HTTP methods, idempotency and common status codes. PUT vs PATCH vs POST?',
  topic: 'networking',
  level: 'easy',
  checked: '2026-12',
  answer: [
    '**Methods:** `GET` (read), `POST` (create or trigger processing), `PUT` (replace the whole resource at a known URL), `PATCH` (partial update), `DELETE` (remove), plus `HEAD` and `OPTIONS` (used in CORS preflight).',
    '- **Safe** methods do not change server state: GET, HEAD, OPTIONS.\n- **Idempotent** methods give the same end state if repeated: GET, PUT, DELETE (and the safe ones). **POST is not idempotent** — retrying “create order” may create two orders. PATCH is not guaranteed idempotent.\n- Payment APIs make POST safe to retry with an **Idempotency-Key** header: the server stores the result per key and returns the same result on retries.',
    '**Status codes:**\n- 2xx success: 200 OK, 201 Created, 204 No Content.\n- 3xx redirection: 301 permanent, 302/307 temporary, 304 Not Modified (cache).\n- 4xx client error: 400 Bad Request, 401 Unauthorized (not authenticated), 403 Forbidden (authenticated but not allowed), 404 Not Found, 409 Conflict, 422 Unprocessable Content, 429 Too Many Requests.\n- 5xx server error: 500, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout.'
  ],
  followups: ['401 vs 403?', 'How do you make a POST payment request safe to retry?', '502 vs 504 — what does each tell you while debugging?'],
  tags: ['networking', 'http', 'rest'],
  related: ['q-net-http-versions', 'q-sd-payment-system'],
  sources: [
    { t: 'RFC 9110: HTTP Semantics', u: 'https://www.rfc-editor.org/rfc/rfc9110', k: 'reference', unverified: true },
    { t: 'HTTP response status codes — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status', k: 'docs' }
  ]
}, {
  id: 'q-net-cookies-sessions-jwt',
  title: 'Cookies vs sessions vs JWT — how do you keep a user logged in?',
  topic: 'security',
  level: 'medium',
  confidence: 'medium',
  checked: '2026-12',
  answer: [
    'HTTP is stateless, so after login the server must recognise later requests.',
    '- **Server-side sessions:** the server stores session data (in memory, Redis or a DB) and gives the browser a random **session ID** in a cookie. Easy to revoke (delete the session); needs shared storage when you run many servers.\n- **JWT (JSON Web Token):** a signed token (`header.payload.signature`, base64url-encoded) containing claims such as user id and expiry. Any server with the key can verify it without a lookup — stateless and good for microservices and mobile apps. Downsides: hard to revoke before expiry (use short-lived access tokens plus refresh tokens, or a deny-list), and the payload is only **encoded, not encrypted** — never put secrets in it.\n- **Cookies** are just the transport: a header the browser stores and sends back automatically.',
    '**Secure cookie flags:** `HttpOnly` (JavaScript cannot read it — limits XSS token theft), `Secure` (HTTPS only), `SameSite=Lax/Strict` (CSRF defence), sensible `Max-Age`. Storing tokens in `localStorage` exposes them to any XSS.',
    'Practical answer: for a typical web app, an HttpOnly session cookie is simplest and safest; for APIs used by mobile apps and third parties, OAuth 2.0 access tokens (often JWTs) with short expiry and refresh tokens.'
  ],
  followups: ['How do you log out a user who holds a JWT?', 'Where should a SPA store tokens?', 'What is a refresh token?'],
  tags: ['security', 'authentication', 'http'],
  related: ['q-sec-xss-csrf', 'q-sec-oauth-oidc'],
  sources: [
    { t: 'RFC 7519: JSON Web Token (JWT)', u: 'https://www.rfc-editor.org/rfc/rfc7519', k: 'reference', unverified: true },
    { t: 'RFC 6265: HTTP State Management Mechanism (cookies)', u: 'https://www.rfc-editor.org/rfc/rfc6265', k: 'reference', unverified: true }
  ]
}, {
  id: 'q-net-websockets-polling',
  title: 'How do you push real-time updates to clients? Polling vs long polling vs WebSockets vs Server-Sent Events.',
  topic: 'networking',
  level: 'medium',
  confidence: 'medium',
  checked: '2026-12',
  answer: [
    '- **Short polling:** the client asks every few seconds. Simple, but wasteful and adds latency.\n- **Long polling:** the server holds the request open until there is data (or a timeout), then the client immediately re-asks. Near real-time over plain HTTP.\n- **Server-Sent Events (SSE):** one long-lived HTTP response streaming text events from server to client; automatic reconnection built into the browser’s `EventSource`. One-way only. Great for live scores, notifications, order-status and LLM token streaming.\n- **WebSockets** (RFC 6455): an HTTP request upgraded to a persistent, full-duplex connection. Both sides can send any time with low overhead — chat, multiplayer games, collaborative editing, trading terminals.',
    '**Scaling WebSockets:** connections are stateful, so you need sticky routing or a connection registry; a pub/sub layer (Redis, Kafka) to deliver a message to whichever server holds the recipient’s socket; heartbeats to detect dead connections; and graceful reconnection with resume from the last message ID.',
    'Mobile apps also use platform push services (FCM for Android, APNs for iOS) when the app is in the background.'
  ],
  followups: ['How would you send a message to a user connected to a different server?', 'How many WebSocket connections can one server hold?', 'When is SSE better than WebSockets?'],
  tags: ['networking', 'real-time'],
  related: ['q-sd-chat-app', 'q-sd-notification-system'],
  sources: [
    { t: 'RFC 6455: The WebSocket Protocol', u: 'https://www.rfc-editor.org/rfc/rfc6455', k: 'reference', unverified: true },
    { t: 'Server-sent events — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-net-load-balancer',
  title: 'What is a load balancer? L4 vs L7 load balancing and common algorithms.',
  topic: 'networking',
  level: 'medium',
  confidence: 'medium',
  checked: '2026-12',
  answer: [
    'A **load balancer** spreads incoming traffic across several servers, removing a single point of failure and allowing horizontal scaling. It runs **health checks** and stops sending traffic to unhealthy instances.',
    '- **Layer 4 (transport):** routes by IP and port without reading HTTP. Very fast, protocol-agnostic (works for databases, gRPC, games). Examples: AWS Network Load Balancer, Linux IPVS.\n- **Layer 7 (application):** reads HTTP — routes by path, host or header (`/api` → API servers, `/static` → CDN), terminates TLS, rewrites headers, adds rate limiting or auth. Examples: Nginx, HAProxy, Envoy, AWS Application Load Balancer.',
    '**Algorithms:** round robin, weighted round robin, least connections, least response time, IP hash or consistent hashing (same client → same server, useful for caches), and random-two-choices.',
    '- **Sticky sessions** keep a user on one server — convenient but hurts even distribution and failover; better to keep servers stateless with sessions in Redis.\n- The load balancer itself must be redundant (active-passive pairs, or managed cloud LBs). Global traffic uses DNS/GeoDNS or anycast to pick a region.'
  ],
  followups: ['How does a load balancer detect a dead server?', 'What is connection draining?', 'Reverse proxy vs load balancer vs API gateway?'],
  tags: ['networking', 'scalability'],
  related: ['q-net-osi-model', 'q-sd-scaling-basics'],
  sources: [
    { t: 'Load balancing (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Load_balancing_(computing)', k: 'wiki', unverified: true },
    { t: 'NGINX documentation: HTTP load balancing', u: 'https://nginx.org/en/docs/http/load_balancing.html', k: 'docs', unverified: true },
    { t: 'HTTP Load Balancing — NGINX documentation', u: 'https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/', k: 'docs' }
  ]
}, {
  id: 'q-net-cors',
  title: 'What is CORS and why does the browser block my API call from localhost:3000?',
  topic: 'networking',
  level: 'medium',
  checked: '2026-12',
  answer: [
    'Browsers enforce the **same-origin policy**: a page’s JavaScript may freely read responses only from the same **origin** (scheme + host + port). `http://localhost:3000` calling `http://localhost:8080` is cross-origin because the port differs.',
    '**CORS (Cross-Origin Resource Sharing)** lets a server opt in. The server responds with headers such as `Access-Control-Allow-Origin: https://app.example.in`. For “non-simple” requests (e.g. methods like PUT/DELETE, a JSON `Content-Type`, or custom headers such as `Authorization`), the browser first sends a **preflight** `OPTIONS` request asking which methods and headers are allowed; the real request goes only if the preflight succeeds.',
    '- Fix it on the **server** (e.g. Spring `@CrossOrigin` or a CORS filter, the `cors` middleware in Express), or proxy API calls through the dev server so they become same-origin.\n- `Access-Control-Allow-Origin: *` cannot be combined with credentials (cookies); you must echo a specific allowed origin and send `Access-Control-Allow-Credentials: true`.\n- CORS is a **browser** protection — curl and Postman ignore it — and it is not an authentication mechanism.'
  ],
  followups: ['What triggers a preflight request?', 'Why does Postman work when the browser fails?', 'How does CORS relate to CSRF?'],
  tags: ['networking', 'web', 'security'],
  related: ['q-sec-xss-csrf'],
  sources: [
    { t: 'Cross-Origin Resource Sharing (CORS) — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS', k: 'docs' },
    { t: 'Fetch Standard (CORS protocol)', u: 'https://fetch.spec.whatwg.org/', k: 'reference', unverified: true }
  ]
});
