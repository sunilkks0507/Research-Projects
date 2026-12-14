/* data/computing/learnmore-1.js — collection: learnmore (books and courses) */
window.SITE.learnmore.push(
{
  id: 'book-computer-networking-top-down',
  title: 'Computer Networking: A Top-Down Approach (Kurose & Ross)',
  url: 'https://gaia.cs.umass.edu/kurose_ross/index.php',
  kind: 'book',
  summary: 'The most widely used networking textbook: starts from applications like the web and email and works down through TCP, IP, routing and Wi-Fi. The authors’ site has free lecture slides, interactive exercises and Wireshark labs.',
  tags: ['networking', 'textbook'],
  checked: '2026-12'
},
{
  id: 'book-ostep',
  title: 'Operating Systems: Three Easy Pieces (Arpaci-Dusseau)',
  url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/',
  kind: 'book',
  summary: 'A friendly, free online textbook on operating systems built around three ideas — virtualisation, concurrency and persistence. Covers processes, scheduling, virtual memory, locks and file systems with clear examples.',
  tags: ['os', 'free', 'textbook'],
  checked: '2026-12'
},
{
  id: 'book-designing-data-intensive-applications',
  title: 'Designing Data-Intensive Applications (Martin Kleppmann)',
  url: 'https://dataintensive.net/',
  kind: 'book',
  summary: 'The go-to book on how modern databases and distributed systems really work: storage engines, replication, partitioning, transactions, consistency and stream processing. Essential for backend engineers and system-design interviews.',
  tags: ['databases', 'distributed', 'system-design'],
  checked: '2026-12'
},
{
  id: 'book-code-petzold',
  title: 'Code: The Hidden Language of Computer Hardware and Software (Charles Petzold)',
  url: 'https://en.wikipedia.org/wiki/Code:_The_Hidden_Language_of_Computer_Hardware_and_Software',
  kind: 'book',
  summary: 'Builds a computer from the ground up in plain language — from Morse code and light switches to logic gates, memory and a working CPU. One of the best books for understanding what bits and processors really are.',
  tags: ['hardware', 'beginner'],
  checked: '2026-12'
},
{
  id: 'book-where-wizards-stay-up-late',
  title: 'Where Wizards Stay Up Late (Katie Hafner and Matthew Lyon)',
  url: 'https://en.wikipedia.org/wiki/Where_Wizards_Stay_Up_Late',
  kind: 'book',
  summary: 'A readable history of how ARPANET was built in the late 1960s and 1970s — the people, the politics and the engineering that led to the internet.',
  tags: ['history', 'arpanet'],
  confidence: 'medium',
  unverified: true,
  checked: '2026-12'
},
{
  id: 'book-pro-git',
  title: 'Pro Git (Scott Chacon and Ben Straub)',
  url: 'https://git-scm.com/book/en/v2',
  kind: 'book',
  summary: 'The official, free Git book: from first commits and branching to remotes, rebasing and how Git stores data internally.',
  tags: ['git', 'free', 'tools'],
  checked: '2026-12'
},
{
  id: 'book-csapp',
  title: 'Computer Systems: A Programmer’s Perspective (Bryant and O’Hallaron)',
  url: 'https://csapp.cs.cmu.edu/',
  kind: 'book',
  summary: 'Carnegie Mellon’s classic text on how programs actually run: data representation, machine code, caches, linking, virtual memory, system calls and network programming. Its labs (such as the “bomb lab”) are famous.',
  tags: ['hardware', 'os', 'textbook'],
  checked: '2026-12'
},
{
  id: 'book-high-performance-browser-networking',
  title: 'High Performance Browser Networking (Ilya Grigorik)',
  url: 'https://hpbn.co/',
  kind: 'book',
  summary: 'Free online book explaining latency, TCP, UDP, TLS, HTTP/1.1, HTTP/2, WebSocket and mobile networks from the point of view of making web pages fast.',
  tags: ['networking', 'web', 'performance', 'free'],
  checked: '2026-12'
},
{
  id: 'book-crafting-interpreters',
  title: 'Crafting Interpreters (Robert Nystrom)',
  url: 'https://craftinginterpreters.com/',
  kind: 'book',
  summary: 'A free, beautifully illustrated book in which you build two complete interpreters for a small language — the most approachable way to learn how parsers, compilers and virtual machines work.',
  tags: ['programming', 'compilers', 'free'],
  checked: '2026-12'
},
{
  id: 'book-google-sre',
  title: 'Site Reliability Engineering (Google SRE books)',
  url: 'https://sre.google/books/',
  kind: 'book',
  summary: 'Google’s books on running large production systems — SLOs and error budgets, monitoring, on-call, incident response and postmortems — free to read online.',
  tags: ['cloud', 'operations', 'free'],
  checked: '2026-12'
},
{
  id: 'book-security-engineering',
  title: 'Security Engineering (Ross Anderson)',
  url: 'https://www.cl.cam.ac.uk/~rja14/book.html',
  kind: 'book',
  summary: 'A broad, readable classic on building dependable systems against real attackers — cryptography, access control, banking and payment security, psychology of fraud and much more. Chapters are free to read online from the author’s page.',
  tags: ['security', 'textbook'],
  checked: '2026-12'
},
{
  id: 'book-the-linux-command-line',
  title: 'The Linux Command Line (William Shotts)',
  url: 'https://linuxcommand.org/tlcl.php',
  kind: 'book',
  summary: 'A free beginner’s book on using the Linux shell — files, permissions, processes, pipes, text tools and shell scripting.',
  tags: ['linux', 'beginner', 'free'],
  checked: '2026-12'
},
{
  id: 'course-cs50',
  title: 'CS50: Introduction to Computer Science (Harvard)',
  url: 'https://cs50.harvard.edu/x/',
  kind: 'course',
  summary: 'Harvard’s famous free introductory course taught by David J. Malan: C, Python, SQL, data structures, memory and web basics, with excellent lecture videos and problem sets. A great first course.',
  tags: ['beginner', 'programming', 'free'],
  checked: '2026-12'
},
{
  id: 'course-mit-6033',
  title: 'MIT 6.033 Computer System Engineering (OpenCourseWare)',
  url: 'https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/',
  kind: 'course',
  summary: 'MIT’s course on designing large computer systems: modularity, operating systems, networking, reliability, transactions and security, with lectures and readings of classic papers.',
  tags: ['systems', 'networking', 'free'],
  checked: '2026-12'
},
{
  id: 'course-missing-semester',
  title: 'The Missing Semester of Your CS Education (MIT)',
  url: 'https://missing.csail.mit.edu/',
  kind: 'course',
  summary: 'Short free lectures on the practical tools courses usually skip: the shell, editors, Git, debugging, data wrangling, build tools and security basics.',
  tags: ['tools', 'beginner', 'free'],
  checked: '2026-12'
},
{
  id: 'course-nptel',
  title: 'NPTEL (IITs and IISc online courses)',
  url: 'https://nptel.ac.in/',
  kind: 'course',
  summary: 'India’s National Programme on Technology Enhanced Learning: free video courses from IIT and IISc faculty on operating systems, computer networks, databases, cloud computing and more, with optional paid certification exams.',
  tags: ['india', 'free', 'courses'],
  checked: '2026-12'
},
{
  id: 'course-swayam',
  title: 'SWAYAM (Government of India MOOC platform)',
  url: 'https://swayam.gov.in/',
  kind: 'course',
  summary: 'The Government of India’s free online course platform, hosting university and NPTEL courses including computer science and IT subjects; some can be counted for academic credit.',
  tags: ['india', 'free', 'courses'],
  checked: '2026-12'
},
{
  id: 'course-nand2tetris',
  title: 'Nand2Tetris: Build a Modern Computer from First Principles',
  url: 'https://www.nand2tetris.org/',
  kind: 'course',
  summary: 'A hands-on course in which you build a computer step by step — from NAND logic gates to a CPU, assembler, compiler and operating system — using free software tools.',
  tags: ['hardware', 'compilers', 'free'],
  checked: '2026-12'
},
{
  id: 'course-cmu-databases',
  title: 'CMU 15-445/645 Database Systems',
  url: 'https://15445.courses.cs.cmu.edu/',
  kind: 'course',
  summary: 'Carnegie Mellon’s database internals course: storage, buffer pools, B+ tree indexes, query execution, concurrency control and recovery. Lecture videos are freely available.',
  tags: ['databases', 'free'],
  checked: '2026-12'
},
{
  id: 'course-mit-distributed-systems',
  title: 'MIT 6.824 / 6.5840 Distributed Systems',
  url: 'https://pdos.csail.mit.edu/6.824/',
  kind: 'course',
  summary: 'MIT’s graduate course on distributed systems, with readings on MapReduce, Raft, Spanner and more, and labs where you implement Raft and a fault-tolerant key-value store.',
  tags: ['distributed', 'consensus'],
  checked: '2026-12'
}
);
