/* data/computing/concepts-1.js — collection: concepts (hardware, operating systems, programming, cloud) */
window.SITE.concepts.push(
{
  id: 'bits-and-bytes',
  confidence: 'medium', checked: '2026-12',
  title: 'Bits and bytes: how computers store everything as numbers',
  category: 'hardware',
  summary: 'A bit is a single 0 or 1; eight bits make a byte. Every photo, song, message and program is ultimately a long pattern of bits that software agrees how to interpret.',
  body: [
    'Think of a row of light switches. Each switch is either off or on — there is no “half on”. A computer’s memory is billions of tiny switches like this, and each one is called a **bit** (short for *binary digit*). A bit can hold exactly one of two values, written 0 or 1.',
    'One switch can only say yes or no, but a row of them can count. With 2 bits you get 4 patterns (00, 01, 10, 11); with 8 bits you get 2⁸ = 256 patterns. A group of 8 bits is called a **byte**, and it is the basic unit almost every computer uses to address memory. In **binary** (base 2), each position is worth double the one to its right: 1, 2, 4, 8, 16, 32, 64, 128. So the byte 01000001 is 64 + 1 = 65.',
    'Bits have no meaning on their own; meaning comes from an agreed **encoding**. The number 65 can be the letter “A” in ASCII, a shade of grey in an image, or part of a machine instruction. Text today mostly uses **Unicode** encoded as **UTF-8**, where English letters take one byte and characters such as “क” or “₹” take three. Negative whole numbers are usually stored with **two’s complement**, where the top bit counts as a large negative value, and fractions use **floating point** (IEEE 754).',
    'Programmers often write bytes in **hexadecimal** (base 16, digits 0–9 and A–F) because one hex digit maps neatly onto four bits: 0x41 = 0100 0001 = 65. You will see hex in colour codes (#FF9933 is saffron), memory addresses and MAC addresses.',
    'Sizes are counted in bytes: a kilobyte is about a thousand bytes, a megabyte about a million, a gigabyte about a billion. Storage makers use powers of 1,000, while operating systems often use powers of 1,024 (strictly called KiB, MiB, GiB) — which is why a “1 TB” drive shows up as roughly 931 GB. Network speeds are quoted in **bits** per second, so a 100 Mbps connection moves at most about 12.5 megabytes per second.',
    'Why it matters: limits you meet in real systems — the 4-billion address limit of IPv4 (32 bits), the year-2038 problem for 32-bit timestamps, integer overflow bugs, and why a “1 GB” plan runs out — all come straight from how many bits a value is given.'
  ],
  formula: 'Number of patterns with n bits = 2ⁿ  ·  unsigned range = 0 … 2ⁿ − 1  ·  two’s-complement signed range = −2ⁿ⁻¹ … 2ⁿ⁻¹ − 1',
  example: 'An 8-bit unsigned byte holds 0–255; as a signed two’s-complement value it holds −128 to 127, and 11111111 means −1. A 1080p photo has about 20 lakh pixels; at 3 bytes per pixel (red, green, blue) that is roughly 6 MB before compression.',
  viz: 'binary-bits',
  tags: ['binary', 'encoding', 'beginner'],
  related: ['how-a-cpu-runs-code', 'ip-addresses-and-subnets'],
  sources: [
    { t: 'Bit — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bit', k: 'wiki', unverified: true },
    { t: 'Two’s complement — Wikipedia', u: 'https://en.wikipedia.org/wiki/Two%27s_complement', k: 'wiki', unverified: true }
  ]
},
{
  id: 'how-a-cpu-runs-code',
  confidence: 'medium', checked: '2026-12',
  title: 'How a CPU runs code: fetch, decode, execute',
  category: 'hardware',
  summary: 'A CPU repeatedly fetches the next instruction from memory, decodes what it means, executes it and moves on — billions of times a second. Everything a program does is built from these tiny steps.',
  body: [
    'Imagine a very fast but very literal cook following a recipe card by card: read the next card, understand it (“add 2 spoons of salt”), do it, then pick up the next card. A **CPU** (central processing unit) works the same way, except its cards are **machine instructions** such as “add these two numbers”, “copy this value from memory” or “if the result was zero, jump to step 40”.',
    'The basic loop is called the **instruction cycle**: *fetch* the instruction at the address held in a special register called the **program counter**, *decode* it to work out which operation and which data it needs, *execute* it in the **arithmetic logic unit (ALU)** or another unit, then update the program counter. **Registers** are a handful of tiny, ultra-fast storage slots inside the CPU where the values currently being worked on live.',
    'The set of instructions a CPU understands is its **instruction set architecture (ISA)**. Laptops and servers mostly use **x86-64** (Intel, AMD); phones, Apple’s M-series Macs and many cloud servers use **ARM**; **RISC-V** is an open ISA gaining ground. A program compiled for one ISA will not run directly on another.',
    'A **clock** ticks billions of times per second (a 3 GHz CPU ticks 3 billion times a second) to keep everything in step. Modern CPUs cheat the simple picture to go faster: **pipelining** overlaps the stages of many instructions like an assembly line, **superscalar** designs run several instructions per tick, **branch prediction** guesses which way an “if” will go, and **out-of-order execution** runs later instructions early when their data is ready. A chip also has several **cores**, each a full CPU that can run its own stream of instructions.',
    'Why it matters: understanding the loop explains why memory speed often matters more than clock speed (the CPU stalls waiting for data), why a mispredicted branch costs time, and why security flaws like *Spectre* and *Meltdown* (2018) could leak data through speculative execution.'
  ],
  example: 'The Python line `total = price * qty` might become a few instructions: load `price` into register R1, load `qty` into R2, multiply R1 by R2 into R3, store R3 to the memory location for `total`. At 3 GHz the CPU can perform billions of such steps every second.',
  tags: ['cpu', 'architecture', 'beginner'],
  related: ['bits-and-bytes', 'memory-hierarchy-and-caching', 'compilers-and-interpreters', 'processes-and-threads'],
  sources: [
    { t: 'Central processing unit — Wikipedia', u: 'https://en.wikipedia.org/wiki/Central_processing_unit', k: 'wiki', unverified: true },
    { t: 'Instruction cycle — Wikipedia', u: 'https://en.wikipedia.org/wiki/Instruction_cycle', k: 'wiki', unverified: true }
  ]
},
{
  id: 'memory-hierarchy-and-caching',
  confidence: 'medium', checked: '2026-12',
  title: 'The memory hierarchy and CPU caches',
  category: 'hardware',
  summary: 'Computers use layers of storage — registers, caches, RAM, SSD/disk — from tiny-and-fast to huge-and-slow. Caches keep recently used data close to the CPU so it rarely has to wait.',
  body: [
    'Think of studying for an exam. The few facts you are using right now are in your head (fast, tiny). A notebook on your desk holds more and is quick to glance at. The bookshelf across the room holds much more but takes a walk. The library across town holds everything but takes an hour. Computers organise storage in exactly this kind of **memory hierarchy**.',
    'From fastest to slowest: **registers** inside the CPU; **L1, L2 and L3 caches** (small, fast memory on the chip); **main memory (RAM)**; **SSDs**; spinning **hard disks**; and finally network or archive storage. Rough orders of magnitude: an L1 cache hit takes about a nanosecond, a RAM access about 100 nanoseconds, an SSD read tens to hundreds of microseconds, and a hard-disk seek several milliseconds — a gap of a million times between the top and bottom.',
    'Caches work because programs show **locality**. *Temporal locality*: data used now is likely to be used again soon (a loop counter). *Spatial locality*: data near what you just used is likely to be needed next (the next element of an array). So caches copy memory in chunks called **cache lines** (commonly 64 bytes) and keep recently used lines close. When the CPU finds data in the cache it is a **hit**; otherwise a **miss**, and it must fetch from the slower level below.',
    'Caches are small, so something must be thrown out when a new line arrives; hardware uses approximations of **least recently used (LRU)** replacement. With several cores each holding their own caches, a **cache coherence** protocol keeps them from disagreeing about the value of a shared variable.',
    'Why it matters: two programs doing the same arithmetic can differ ten-fold in speed purely because one walks memory in order (cache-friendly) and the other jumps around. The same idea — keep hot data close — reappears everywhere: browser caches, CDNs, Redis in front of a database. RAM is also **volatile** (it forgets on power-off) while SSDs and disks are **persistent**, which is why you must “save”.'
  ],
  example: 'Summing a 2-D array row by row (the order it is laid out in memory) uses every byte of each 64-byte cache line it loads. Summing column by column touches one value per line and can be several times slower on large arrays, even though it does the same additions.',
  tags: ['cache', 'memory', 'performance'],
  related: ['how-a-cpu-runs-code', 'virtual-memory', 'caching-and-lru', 'cdns'],
  sources: [
    { t: 'Memory hierarchy — Wikipedia', u: 'https://en.wikipedia.org/wiki/Memory_hierarchy', k: 'wiki', unverified: true },
    { t: 'CPU cache — Wikipedia', u: 'https://en.wikipedia.org/wiki/CPU_cache', k: 'wiki', unverified: true }
  ]
},
{
  id: 'processes-and-threads',
  confidence: 'medium', checked: '2026-12',
  title: 'Processes and threads',
  category: 'os',
  summary: 'A process is a running program with its own private memory; a thread is one line of execution inside a process. Processes isolate programs from each other, threads let one program do several things at once.',
  body: [
    'Picture a restaurant kitchen. Each **process** is a separate kitchen with its own ingredients and equipment — a fire in one does not spread to another. Inside a kitchen, several cooks (**threads**) work at the same time, sharing the same fridge and counters. Sharing makes them efficient, but they can also bump into each other.',
    'A **process** is a program in execution. The operating system gives it a private **address space** (its own view of memory), open files, a current directory, security identity and at least one thread. Your browser, music player and terminal are separate processes; if one crashes, the others keep running. On Linux you can list them with `ps` or `top`; on Windows, Task Manager.',
    'A **thread** is the unit the CPU actually runs: a program counter, a set of registers and a **stack** for local variables. Threads in the same process share its memory, so they can cooperate cheaply — one thread downloads a file while another keeps the user interface responsive. Many modern browsers run each tab or site in its own process for safety, with several threads inside each.',
    'Creating and switching between processes costs more than threads because the OS must swap memory mappings. Switching from one thread or process to another is called a **context switch**: the OS saves the registers of the one leaving and restores those of the one arriving. On Unix-like systems a new process is usually made with `fork()` (copy the current process) followed by `exec()` (replace it with a new program).',
    'Why it matters: processes give **isolation** and **fault tolerance**; threads give **concurrency** with shared state, which brings the risk of **race conditions** and the need for locks. Many servers mix both — for example, several worker processes, each running a pool of threads or an event loop.'
  ],
  example: 'A web server like Nginx typically runs one master process and a few worker processes (often one per CPU core). Each worker handles thousands of connections using an event loop, so a single crashing worker does not take the whole site down.',
  tags: ['os', 'concurrency', 'beginner'],
  related: ['cpu-scheduling', 'virtual-memory', 'concurrency-and-locks', 'system-calls'],
  sources: [
    { t: 'Process (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Process_(computing)', k: 'wiki', unverified: true },
    { t: 'Thread (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Thread_(computing)', k: 'wiki', unverified: true },
    { t: 'Operating Systems: Three Easy Pieces (free book)', u: 'https://pages.cs.wisc.edu/~remzi/OSTEP/', k: 'book' }
  ]
},
{
  id: 'cpu-scheduling',
  checked: '2026-12',
  title: 'CPU scheduling: who runs next?',
  category: 'os',
  summary: 'With far more runnable threads than CPU cores, the operating system’s scheduler decides which one runs, for how long, and on which core — trading off fairness, responsiveness and throughput.',
  body: [
    'Think of a single doctor with a waiting room full of patients. Should she see whoever came first? The quickest cases first? Give everyone five minutes in turn? Each rule is fair in a different way and makes someone wait longer. An operating system’s **scheduler** faces the same choice for the CPU, many times a second.',
    'Classic algorithms: **First-Come, First-Served (FCFS)** runs jobs in arrival order — simple, but one long job makes everyone behind it wait (the *convoy effect*). **Shortest Job First (SJF)** runs the shortest job next, which minimises average waiting time but needs to know job lengths and can *starve* long jobs. **Round Robin (RR)** gives each job a fixed **time slice** (quantum), then moves it to the back of the queue — good for responsiveness. **Priority scheduling** runs the most important work first, often with *aging* so low-priority work eventually gets a turn.',
    'Real schedulers are **preemptive**: a timer interrupt lets the OS take the CPU away from a running thread when its slice ends or something more urgent arrives. Interactive programs (typing, video calls) mostly wait for input and need quick response; batch jobs (compiling, data processing) want long uninterrupted runs. Linux used the **Completely Fair Scheduler (CFS)** for many years, which tracks how much CPU time each task has had and runs the one that has had least; recent kernels moved to a successor called **EEVDF**.',
    'Key measures are **waiting time** (time spent ready but not running), **turnaround time** (arrival to completion), **response time** (arrival to first run) and **throughput** (jobs finished per second). A tiny quantum feels responsive but wastes time on context switches; a huge one behaves like FCFS.',
    'Why it matters: scheduling explains why a busy laptop still feels responsive, why a runaway process can make a server sluggish, and why cloud platforms limit CPU “shares” for containers. The same ideas reappear in load balancers, job queues and even bank queues.'
  ],
  formula: 'Waiting time = turnaround time − burst time  ·  Turnaround time = completion time − arrival time',
  example: 'Three jobs arrive together with burst times 24, 3 and 3 ms. FCFS in that order gives waiting times 0, 24, 27 → average 17 ms. SJF runs 3, 3, 24 → waiting 0, 3, 6 → average 3 ms. Round Robin with a 4 ms quantum gives an average of about 5.7 ms but starts every job quickly.',
  viz: 'cpu-scheduling',
  tags: ['os', 'scheduling', 'algorithms'],
  related: ['processes-and-threads', 'load-balancing', 'big-o-notation'],
  sources: [
    { t: 'Scheduling (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Scheduling_(computing)', k: 'wiki', unverified: true },
    { t: 'Operating Systems: Three Easy Pieces (free book)', u: 'https://pages.cs.wisc.edu/~remzi/OSTEP/', k: 'book' }
  ]
},
{
  id: 'virtual-memory',
  confidence: 'medium', checked: '2026-12',
  title: 'Virtual memory and paging',
  category: 'os',
  summary: 'Every process sees its own private, tidy range of memory addresses; the OS and hardware quietly translate these virtual addresses to real RAM locations, page by page, and can spill rarely used pages to disk.',
  body: [
    'Imagine a hotel where every guest is told their room is “Room 1”. Behind the scenes, the front desk keeps a table mapping each guest’s “Room 1” to an actual room on some floor. Guests never see each other’s rooms and the hotel can reshuffle them freely. That table-driven illusion is **virtual memory**.',
    'Each process uses **virtual addresses**. Memory is split into fixed-size **pages** (commonly 4 KB). The OS keeps a **page table** per process that maps virtual pages to physical **frames** in RAM. A hardware unit in the CPU, the **memory management unit (MMU)**, translates every address on the fly, and a small cache of recent translations called the **TLB** (translation lookaside buffer) keeps this fast.',
    'Benefits: **isolation** (one process cannot read another’s memory, since it has no mapping to it); **simplicity** (every program can be laid out as if it had the machine to itself); **sharing** (two processes can map the same physical page, e.g. a shared library); and **overcommit** — the total virtual memory in use can exceed physical RAM.',
    'When a process touches a page that is not currently in RAM, the CPU raises a **page fault**. The OS finds a free frame (evicting some other page if needed, often writing it to a **swap** file or partition), loads the data and resumes the program. Done occasionally this is invisible; done constantly it is called **thrashing** and the machine slows to a crawl because disk is thousands of times slower than RAM.',
    'Why it matters: virtual memory is why a buggy program gets a “segmentation fault” instead of corrupting others, why phones can keep many apps “open”, and why adding RAM can make an old laptop dramatically faster. Features like memory-mapped files and copy-on-write `fork()` are built on it.'
  ],
  example: 'Two programs can both use virtual address 0x400000 for their code. The MMU maps program A’s page to physical frame 812 and program B’s to frame 3051, so they never collide. If RAM fills up, the OS may move a page of an idle browser tab to swap, and you notice a pause when you switch back to it.',
  tags: ['os', 'memory', 'paging'],
  related: ['memory-hierarchy-and-caching', 'processes-and-threads', 'virtualisation'],
  sources: [
    { t: 'Virtual memory — Wikipedia', u: 'https://en.wikipedia.org/wiki/Virtual_memory', k: 'wiki', unverified: true },
    { t: 'Page table — Wikipedia', u: 'https://en.wikipedia.org/wiki/Page_table', k: 'wiki', unverified: true }
  ]
},
{
  id: 'file-systems',
  confidence: 'medium', checked: '2026-12',
  title: 'File systems: how files live on a disk',
  category: 'os',
  summary: 'A file system turns a disk’s raw numbered blocks into named files and folders, keeping track of which blocks belong to which file, who may access it and when it changed.',
  body: [
    'A disk is like a giant warehouse of identical numbered boxes (**blocks**, often 4 KB each). Without a catalogue you would never find anything. A **file system** is that catalogue plus the rules for using it: it maps the name `Documents/resume.pdf` to the exact boxes that hold its bytes.',
    'Most file systems keep a record of **metadata** for each file — size, owner, permissions, timestamps and the list of blocks holding the data. In Unix-style systems this record is an **inode**, and a **directory** is just a special file listing names and the inode numbers they point to. That is why a file can have two names (a *hard link*) and why renaming within a disk is instant: only the directory entry changes.',
    'Common file systems: **ext4**, **XFS** and **Btrfs** on Linux; **NTFS** on Windows; **APFS** on Apple devices; **FAT32** and **exFAT** on USB drives and memory cards (chosen because almost every device can read them). They differ in maximum file size, crash safety, snapshots, compression and encryption support.',
    'Writes are risky: if power fails halfway, the catalogue and the data can disagree. **Journaling** file systems first write a note of the intended change to a journal, then apply it, so recovery after a crash just replays or discards the journal. **Copy-on-write** file systems (Btrfs, ZFS, APFS) never overwrite data in place, which also makes cheap **snapshots** possible.',
    'Why it matters: file systems explain why “deleted” files can sometimes be recovered (only the catalogue entry was removed), why you should eject a USB drive before pulling it out (data may still be in memory caches), and why “disk full” can happen with free space left (out of inodes). Databases add their own layer on top to get stronger guarantees.'
  ],
  example: 'On Linux, `ls -i` shows inode numbers and `df -h` shows free space per file system. Copying a 5 GB file to a FAT32 pen drive fails because FAT32 limits single files to 4 GB; formatting the drive as exFAT fixes it.',
  tags: ['os', 'storage'],
  related: ['system-calls', 'transactions-and-acid', 'encryption-at-rest-and-in-transit'],
  sources: [
    { t: 'File system — Wikipedia', u: 'https://en.wikipedia.org/wiki/File_system', k: 'wiki', unverified: true },
    { t: 'Inode — Wikipedia', u: 'https://en.wikipedia.org/wiki/Inode', k: 'wiki', unverified: true }
  ]
},
{
  id: 'system-calls',
  confidence: 'medium', checked: '2026-12',
  title: 'System calls: how programs ask the OS for help',
  category: 'os',
  summary: 'Ordinary programs are not allowed to touch hardware directly. To open a file, send network data or start a process, they make a system call — a controlled request that switches the CPU into the operating system’s privileged mode.',
  body: [
    'In a bank, customers cannot walk into the vault. They fill in a slip at the counter, and a teller with the right keys does the work and hands back the result. A **system call** is that counter slip: the only approved way for a program to ask the **kernel** (the core of the operating system) to do something privileged.',
    'CPUs have at least two privilege levels: **user mode**, where normal programs run with restricted powers, and **kernel mode**, where the OS can access all memory and hardware. A system call uses a special instruction (such as `syscall` on x86-64) that jumps into a fixed kernel entry point, the kernel checks the arguments and permissions, does the work and returns to user mode with a result or error code.',
    'Typical system calls on Linux include `open`, `read`, `write` and `close` for files; `socket`, `connect`, `send` and `recv` for networking; `fork`, `execve` and `exit` for processes; and `mmap` for memory. Programmers rarely call them directly; language libraries (the C standard library, Python’s `open()`, Java’s streams) wrap them. Windows exposes similar services through its own API layer.',
    'Crossing into the kernel costs time — far more than an ordinary function call — so efficient programs **batch** work (read 64 KB at a time, not 1 byte) and use mechanisms like `epoll`, `io_uring` or buffered I/O to reduce the number of calls.',
    'Why it matters: the system-call boundary is a key **security** line. Sandboxes, containers and mobile app permissions largely work by filtering which system calls a program may make. Tools like `strace` (Linux) let you watch every system call a program makes — a great way to learn what software is really doing.'
  ],
  example: 'Running `strace cat notes.txt` on Linux shows `cat` calling `openat` to open the file, `read` to get its bytes, `write` to send them to your terminal (file descriptor 1) and `close` at the end.',
  tags: ['os', 'kernel'],
  related: ['processes-and-threads', 'file-systems', 'containers-and-kubernetes'],
  sources: [
    { t: 'System call — Wikipedia', u: 'https://en.wikipedia.org/wiki/System_call', k: 'wiki', unverified: true },
    { t: 'syscalls(2) — Linux manual page', u: 'https://man7.org/linux/man-pages/man2/syscalls.2.html', k: 'docs', unverified: true }
  ]
},
{
  id: 'concurrency-and-locks',
  confidence: 'medium', checked: '2026-12',
  title: 'Concurrency, race conditions and locks',
  category: 'os',
  summary: 'When several threads share data, the order in which their steps interleave can change the result. Locks and other synchronisation tools make critical steps happen one at a time — at the risk of slowdowns and deadlocks.',
  body: [
    'Two people share a joint bank account with ₹1,000. Both check the balance at the same moment on different ATMs, both see ₹1,000, both withdraw ₹800. If each ATM simply writes back “balance = ₹200”, the bank has paid out ₹1,600 from ₹1,000. That is a **race condition**: the outcome depends on the unlucky timing of steps that should not overlap.',
    'In code, even `count = count + 1` is really three steps — read, add, write — and two threads can interleave them so that one update is lost. The stretch of code that must not be run by two threads at once is a **critical section**. A **lock** (or **mutex**, for “mutual exclusion”) protects it: a thread must acquire the lock before entering and release it after; anyone else trying to enter waits.',
    'Other tools: **semaphores** (a counter allowing up to N holders, e.g. 10 database connections), **read–write locks** (many readers or one writer), **condition variables** (wait until some condition becomes true) and **atomic** instructions like compare-and-swap that update a single value safely without a full lock.',
    'Locks bring their own problems. A **deadlock** happens when thread A holds lock 1 and waits for lock 2 while thread B holds lock 2 and waits for lock 1 — both wait forever. Common cures are to always take locks in the same global order, use timeouts, or design to need only one lock. Too much locking causes **contention**, where threads spend more time waiting than working.',
    'Why it matters: concurrency bugs are among the hardest to find because they appear only under certain timing, often in production. Databases (transactions), distributed systems (consensus) and languages (Go channels, Rust’s ownership rules, async/await) all offer higher-level ways to coordinate so that programmers handle fewer raw locks.'
  ],
  example: 'Two threads each add 1 to a shared counter one million times. Without a lock, the final value is often well below 2,000,000 because increments are lost. Wrapping the increment in a mutex (or using an atomic increment) always gives exactly 2,000,000 — but runs slower.',
  tags: ['concurrency', 'threads', 'deadlock'],
  related: ['processes-and-threads', 'transactions-and-acid', 'isolation-levels'],
  sources: [
    { t: 'Race condition — Wikipedia', u: 'https://en.wikipedia.org/wiki/Race_condition', k: 'wiki', unverified: true },
    { t: 'Lock (computer science) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Lock_(computer_science)', k: 'wiki', unverified: true }
  ]
},
{
  id: 'compilers-and-interpreters',
  confidence: 'medium', checked: '2026-12',
  title: 'Compilers and interpreters',
  category: 'programming',
  summary: 'Humans write code in readable languages; CPUs only run machine instructions. A compiler translates the whole program ahead of time, an interpreter executes it step by step, and many modern languages mix the two.',
  body: [
    'Suppose you have a book in Hindi and a reader who only knows Tamil. You can translate the whole book once and hand over the translation (a **compiler**), or sit beside the reader and translate each sentence aloud as they go (an **interpreter**). The first takes effort up front but reads fast afterwards; the second starts instantly but is slower overall.',
    'A **compiler** reads source code and produces another program, usually machine code for a specific CPU. It works in stages: **lexing** (split text into tokens), **parsing** (build a syntax tree that follows the grammar), **semantic analysis** (check types and names), **optimisation** (simplify and speed up), and **code generation**. C, C++, Rust and Go are typically compiled to native executables.',
    'An **interpreter** runs the program directly, statement by statement, often after turning it into a simpler internal form. Classic Python (CPython) compiles source to **bytecode** and then interprets that bytecode in a loop. Shell scripts and early BASIC were interpreted line by line.',
    'Many languages blend both. Java and C# compile to bytecode that runs on a **virtual machine** (the JVM or .NET CLR), which uses a **just-in-time (JIT) compiler** to turn frequently run parts into fast machine code while the program runs. JavaScript engines in browsers (such as V8) do the same. **WebAssembly** is a compact bytecode that lets languages like C and Rust run in the browser.',
    'Why it matters: the choice affects speed, start-up time, portability and how errors are found. Compiled, statically typed languages catch many mistakes before the program runs; interpreted ones make quick experiments easy. Compiler ideas also power tools you use daily — code formatters, linters, SQL query planners and template engines.'
  ],
  example: 'Running `gcc hello.c -o hello` compiles C into a native file you can run as `./hello` on the same kind of machine. Running `python hello.py` starts the Python interpreter, which compiles the file to bytecode (cached as a `.pyc`) and interprets it every time.',
  tags: ['programming', 'languages'],
  related: ['how-a-cpu-runs-code', 'big-o-notation', 'apis-and-rest'],
  sources: [
    { t: 'Compiler — Wikipedia', u: 'https://en.wikipedia.org/wiki/Compiler', k: 'wiki', unverified: true },
    { t: 'Interpreter (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Interpreter_(computing)', k: 'wiki', unverified: true }
  ]
},
{
  id: 'version-control-git',
  checked: '2026-12',
  title: 'Version control with Git',
  category: 'programming',
  summary: 'Version control records every change to a set of files so you can see history, undo mistakes and work in parallel. Git, created in 2005, is the dominant tool; each copy holds the full history.',
  body: [
    'Without version control, teams email files named `report_final_v3_REALLY_final.docx`. **Version control** replaces this with a single history: every saved snapshot (a **commit**) records what changed, who changed it, when and why, and you can return to any snapshot at any time.',
    '**Git** was written by Linus Torvalds in 2005 to manage the Linux kernel’s source code. It is **distributed**: every clone of a repository contains the complete history, so you can commit, browse and branch offline and share changes later. Services such as **GitHub**, **GitLab** and **Bitbucket** host shared copies and add pull requests, code review and automation.',
    'Core ideas: a **repository** holds the project and its history; a **commit** is a snapshot identified by a hash of its contents (so history cannot be silently altered); a **branch** is a movable pointer to a line of commits, letting you develop a feature in isolation; **merge** combines branches, and a **merge conflict** occurs when two branches changed the same lines differently and a human must choose. The **staging area** lets you pick exactly which changes go into the next commit.',
    'Everyday workflow: `git clone` a repository, create a branch, edit files, `git add` and `git commit` them, `git push` to the shared server, open a **pull request** for review, and merge into the main branch once tests pass. `git log`, `git diff` and `git blame` answer “what changed, and why?”.',
    'Why it matters: version control is the backbone of collaboration, code review, continuous integration and deployment. It also works for documents, configuration and data files. Good habits — small commits with clear messages — make history a useful record rather than noise.'
  ],
  example: 'A developer fixing a login bug runs `git switch -c fix-login`, edits two files, then `git commit -am "Fix crash when password is empty"` and `git push`. A teammate reviews the pull request; once merged, the fix is part of `main` and anyone can see exactly which lines changed.',
  tags: ['git', 'tools', 'collaboration'],
  related: ['compilers-and-interpreters', 'microservices'],
  sources: [
    { t: 'Pro Git book (official, free)', u: 'https://git-scm.com/book/en/v2', k: 'book' },
    { t: 'Git — Wikipedia', u: 'https://en.wikipedia.org/wiki/Git', k: 'wiki' }
  ]
},
{
  id: 'big-o-notation',
  confidence: 'medium', checked: '2026-12',
  title: 'Big-O: how running time grows',
  category: 'programming',
  summary: 'Big-O notation describes how the work an algorithm does grows as its input grows — ignoring constant factors — so you can tell which approaches will still be fast at a million or a billion items.',
  body: [
    'Finding a name in a phone book by reading every page is fine for a 10-page booklet and hopeless for a city directory. Opening the book in the middle and halving the search each time stays fast however thick the book gets. **Big-O notation** is the shorthand for this difference: it describes how work grows with input size *n*.',
    'Common classes, from best to worst: **O(1)** constant — the same work regardless of size (look up an array element by index, a hash table lookup on average). **O(log n)** — halve the problem each step (binary search, B-tree lookup). **O(n)** linear — touch each item once (find the maximum). **O(n log n)** — efficient sorting (merge sort, quicksort on average). **O(n²)** quadratic — compare every pair (simple nested loops, bubble sort). **O(2ⁿ)** exponential — try every subset; hopeless beyond small *n*.',
    'Big-O deliberately ignores constants and smaller terms: 3n² + 100n + 7 is O(n²), because for large *n* the n² term dominates. Strictly, Big-O is an *upper bound*; people also use Ω (lower bound) and Θ (tight bound), and distinguish **worst-case**, **average-case** and **amortised** cost (e.g. appending to a dynamic array is O(1) amortised even though an occasional resize is O(n)).',
    'The same notation describes **space** (memory) as well as time. Often you can trade one for the other — for example, a hash table uses extra memory to turn an O(n) search into O(1) on average.',
    'Why it matters: at small sizes everything is fast, so bad choices hide in testing and explode in production. Knowing that an index turns an O(n) table scan into O(log n), or that a nested loop over 1 lakh users means 10 billion comparisons, is what separates code that scales from code that falls over. Big-O is also a staple of technical interviews.'
  ],
  formula: 'Rough steps for n = 1,000,000: O(log n) ≈ 20 · O(n) = 10⁶ · O(n log n) ≈ 2 × 10⁷ · O(n²) = 10¹²',
  example: 'Checking whether any two of 1 lakh (100,000) transactions have the same ID by comparing every pair takes about 5 billion comparisons (O(n²)). Putting IDs into a hash set as you go takes about 1 lakh operations (O(n)) — the difference between minutes and milliseconds.',
  tags: ['algorithms', 'complexity', 'interview'],
  related: ['hashing-and-hash-tables', 'indexes-and-b-trees', 'cpu-scheduling'],
  sources: [
    { t: 'Big O notation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Big_O_notation', k: 'wiki', unverified: true },
    { t: 'Time complexity — Wikipedia', u: 'https://en.wikipedia.org/wiki/Time_complexity', k: 'wiki', unverified: true }
  ]
},
{
  id: 'hashing-and-hash-tables',
  checked: '2026-12',
  title: 'Hashing and hash tables',
  category: 'programming',
  summary: 'A hash function turns a key (like a username) into a number; a hash table uses that number to jump straight to the right slot, giving near-instant lookups on average.',
  body: [
    'A library could shelve books in the order they arrive and search every shelf for a title. Or it could use a rule — “the first letter of the title decides the shelf” — and go straight to shelf “M” for *Malgudi Days*. A **hash function** is that rule, made much better at spreading things out, and a **hash table** is the set of shelves (called **buckets**).',
    'To store a key–value pair, the table computes `hash(key)`, reduces it to a bucket number (for example `hash(key) mod number_of_buckets`) and puts the pair there. To look it up, it repeats the same calculation and checks only that bucket. A good hash function is fast, deterministic (same key, same hash) and spreads keys evenly so buckets stay short.',
    'Two different keys can land in the same bucket — a **collision**. With *chaining*, each bucket holds a small list of entries; with *open addressing*, the table probes for the next free slot. The **load factor** (entries ÷ buckets) measures crowding; when it passes a threshold (often around 0.75), the table **resizes** — usually doubling the buckets and re-inserting everything — to keep lookups fast.',
    'With a decent hash and resizing, insert, lookup and delete take **O(1)** time on average, though a bad hash (or an attacker choosing keys that collide) can degrade them to O(n). Hash tables are everywhere: Python `dict` and `set`, Java `HashMap`, JavaScript objects and `Map`, database hash joins, caches and compilers’ symbol tables.',
    'Do not confuse this with **cryptographic hashing** (SHA-256 and friends), which is designed to be impossible to reverse or forge, and is used for passwords and signatures. Hash-table hashes only need to be fast and well-spread.'
  ],
  formula: 'bucket = hash(key) mod m  ·  load factor α = n ÷ m (n entries, m buckets)',
  example: 'A toy hash that adds the letter values (a=1 … z=26) gives “cat” = 3+1+20 = 24. With 8 buckets, 24 mod 8 = bucket 0. But “act” and “tac” also sum to 24 — a collision — which is why real hash functions mix the order of characters too.',
  viz: 'hashing',
  tags: ['data-structures', 'algorithms'],
  related: ['big-o-notation', 'consistent-hashing', 'cryptographic-hashing-and-passwords', 'caching-and-lru'],
  sources: [
    { t: 'Hash table — Wikipedia', u: 'https://en.wikipedia.org/wiki/Hash_table', k: 'wiki' },
    { t: 'Hash function — Wikipedia', u: 'https://en.wikipedia.org/wiki/Hash_function', k: 'wiki', unverified: true }
  ]
},
{
  id: 'caching-and-lru',
  confidence: 'medium', checked: '2026-12',
  title: 'Caching and LRU eviction',
  category: 'distributed',
  summary: 'A cache keeps copies of frequently used data somewhere faster and closer. Because caches are small, they need an eviction rule; Least Recently Used (LRU) throws out whatever has gone unused the longest.',
  body: [
    'A chai stall keeps the most-asked-for snacks on the front counter and the rest in the storeroom. Serving from the counter is instant; a trip to the storeroom takes time. The counter is a **cache**: a small, fast store holding copies of things likely to be needed soon.',
    'Caching appears at every layer: CPU caches in front of RAM, the operating system’s page cache in front of disk, your browser’s cache, **CDNs** in front of websites, and in-memory stores like **Redis** or **Memcached** in front of databases. A request found in the cache is a **hit**; otherwise it is a **miss** and must go to the slower source. The **hit ratio** largely decides how much a cache helps.',
    'When the cache is full, something must go. **LRU (Least Recently Used)** evicts the item that has not been touched for the longest time, betting that recent use predicts future use. A classic implementation combines a hash map (for O(1) lookup) with a doubly linked list (to move an item to the front on each use and drop from the back). Alternatives include **LFU** (least frequently used), **FIFO**, random eviction and **TTL** (expire after a set time).',
    'The hard part is **invalidation**: when the original data changes, stale copies must be updated or removed. Strategies include **cache-aside** (the app reads the cache, falls back to the database and fills the cache), **write-through** (writes go to cache and database together) and **write-back** (write to cache now, database later). Each trades freshness, speed and complexity.',
    'Why it matters: a well-placed cache can cut response times from hundreds of milliseconds to a few, and spare a database from crushing load. But caches add a second copy of the truth, so bugs often show up as users seeing old prices or outdated profiles. As the saying goes, cache invalidation is one of the two hard problems in computer science.'
  ],
  example: 'An LRU cache with capacity 3 is accessed A, B, C, A, D. After A, B, C it is full (most recent first: C, B, A). Accessing A is a hit and moves A to the front (A, C, B). D is a miss; the least recently used item, B, is evicted, leaving D, A, C.',
  viz: 'lru-cache',
  tags: ['cache', 'performance', 'system-design'],
  related: ['memory-hierarchy-and-caching', 'hashing-and-hash-tables', 'cdns', 'load-balancing'],
  sources: [
    { t: 'Cache replacement policies — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cache_replacement_policies', k: 'wiki', unverified: true },
    { t: 'Cache (computing) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cache_(computing)', k: 'wiki', unverified: true }
  ]
},
{
  id: 'apis-and-rest',
  checked: '2026-12',
  title: 'APIs and REST',
  category: 'web',
  summary: 'An API is a contract that lets one piece of software ask another for data or actions. REST is a popular style for web APIs that uses URLs for things and HTTP methods like GET and POST for actions.',
  body: [
    'A restaurant menu is an interface: it lists what you can order and what you will get, without showing you the kitchen. An **API** (application programming interface) is the same for software — a published list of requests a program accepts and the responses it returns, so others can use it without knowing how it works inside.',
    'APIs exist at many levels: a library’s functions, an operating system’s system calls, and — most commonly meant today — **web APIs** that programs call over HTTP. When a food-delivery app shows a map, it calls a maps API; when it takes payment, it calls a payment gateway’s API; India’s UPI apps talk to bank systems through defined APIs.',
    '**REST** (Representational State Transfer), described by Roy Fielding in his 2000 doctoral thesis, is a style for web APIs. Things are **resources** with URLs (`/users/42`, `/orders/42/items`); standard **HTTP methods** act on them — `GET` to read, `POST` to create, `PUT`/`PATCH` to update, `DELETE` to remove; responses carry **status codes** (200 OK, 201 Created, 404 Not Found, 500 Server Error) and data usually as **JSON**. Requests are **stateless**: each carries everything the server needs, often including an access token.',
    'Alternatives include **GraphQL** (the client asks for exactly the fields it wants in one query), **gRPC** (fast binary calls between services, using Protocol Buffers) and **webhooks** (the server calls *you* when something happens). Good APIs are versioned, documented (often with an **OpenAPI** specification), authenticated, and **rate-limited** to protect the service.',
    'Why it matters: APIs are how modern software is assembled — mobile apps, microservices, cloud services and integrations are all API calls. Designing them well (clear names, consistent errors, backwards compatibility) matters because once others depend on an API, changing it breaks them.'
  ],
  example: '`GET https://api.example.in/v1/orders/1001` with an `Authorization: Bearer …` header might return `200 OK` and `{"id":1001,"status":"shipped","total":1499}`. Sending `DELETE` to the same URL would cancel the order; asking for `/orders/9999` would return `404 Not Found`.',
  tags: ['api', 'rest', 'http'],
  related: ['http-and-https', 'microservices', 'authentication-vs-authorisation', 'how-the-web-works'],
  sources: [
    { t: 'API — Wikipedia', u: 'https://en.wikipedia.org/wiki/API', k: 'wiki', unverified: true },
    { t: 'REST — Wikipedia', u: 'https://en.wikipedia.org/wiki/REST', k: 'wiki', unverified: true },
    { t: 'HTTP — MDN Web Docs', u: 'https://developer.mozilla.org/en-US/docs/Web/HTTP', k: 'docs', unverified: true },
    { t: 'Architectural Styles and the Design of Network-based Software Architectures — Fielding (2000)', u: 'https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm', k: 'book' }
  ]
},
{
  id: 'virtualisation',
  confidence: 'medium', checked: '2026-12',
  title: 'Virtualisation and virtual machines',
  category: 'cloud',
  summary: 'Virtualisation lets one physical computer pretend to be many separate computers. A hypervisor carves up CPU, memory and disk into virtual machines, each running its own operating system.',
  body: [
    'A large house can be split into several flats, each with its own lock, kitchen and electricity meter, even though they share one building and one foundation. **Virtualisation** does this to a computer: a single physical **host** runs several **virtual machines (VMs)**, each believing it has its own hardware.',
    'The software that makes this possible is a **hypervisor**. *Type 1* (bare-metal) hypervisors run directly on hardware — examples include VMware ESXi, Microsoft Hyper-V, Xen and Linux **KVM**. *Type 2* hypervisors run as an application on a normal OS, like VirtualBox or VMware Workstation, and are popular on laptops. Modern CPUs include hardware support (Intel VT-x, AMD-V) so guest operating systems run at close to native speed.',
    'Each VM gets virtual CPUs, a slice of RAM, virtual disks (often just large files on the host) and virtual network cards. Because a VM is mostly a set of files plus configuration, it can be **snapshotted**, cloned, and even **live-migrated** from one physical server to another while it keeps running.',
    'Benefits: better use of hardware (many lightly used servers consolidated onto one machine), **isolation** (a crash or compromise in one VM does not affect others), and the ability to run different operating systems side by side. Costs: each VM carries a full OS, so it uses more memory and boots slower than a container.',
    'Why it matters: virtualisation is the foundation of public cloud. When you rent an “instance” on AWS, Azure or Google Cloud, you are almost always getting a VM on a shared physical server. Containers, which share the host’s kernel instead of virtualising hardware, are a lighter-weight cousin often run *inside* VMs.'
  ],
  example: 'A company with 20 old servers each running at 5% CPU can move them onto two powerful hosts as 20 VMs, saving power and space. A developer on Windows can run Ubuntu in VirtualBox to test a Linux-only tool without reinstalling anything.',
  tags: ['cloud', 'vm', 'hypervisor'],
  related: ['containers-and-kubernetes', 'cloud-service-models', 'virtual-memory'],
  sources: [
    { t: 'Virtualization — Wikipedia', u: 'https://en.wikipedia.org/wiki/Virtualization', k: 'wiki', unverified: true },
    { t: 'Hypervisor — Wikipedia', u: 'https://en.wikipedia.org/wiki/Hypervisor', k: 'wiki', unverified: true }
  ]
},
{
  id: 'containers-and-kubernetes',
  checked: '2026-12',
  title: 'Containers and Kubernetes',
  category: 'cloud',
  summary: 'A container packages an app with everything it needs and runs it isolated on a shared operating system kernel. Kubernetes is the widely used system for running and healing many containers across many machines.',
  body: [
    'Before shipping containers, goods were loaded loose — sacks, barrels and crates — and every port handled them differently. The standard steel box changed everything: anything inside, and every ship, train and crane handles it the same way. Software **containers** do this for applications: package the code, runtime, libraries and settings into one standard **image** that runs the same on a laptop, a test server or the cloud.',
    'Unlike a VM, a container does not include a whole operating system. It shares the host’s **kernel** and uses Linux features — **namespaces** (each container gets its own view of processes, network and files) and **cgroups** (limits on CPU and memory) — to stay isolated. That makes containers start in seconds or less and lets one server run dozens or hundreds of them. The trade-off is weaker isolation than a VM.',
    '**Docker**, released in 2013, made containers easy: a `Dockerfile` describes how to build an image, images are stored in **registries** (like Docker Hub), and `docker run` starts one. The image format and runtime were later standardised by the Open Container Initiative (OCI).',
    'Running a few containers by hand is easy; running thousands across a fleet is not. **Kubernetes** (often “K8s”), open-sourced by Google in 2014 and now run under the Cloud Native Computing Foundation, is an **orchestrator**. You declare the desired state — “run 5 copies of this image, expose them on port 80” — and Kubernetes schedules **pods** (one or more containers) onto **nodes**, restarts failed ones, rolls out new versions gradually, and routes traffic through **services**.',
    'Why it matters: containers ended much of the “works on my machine” problem and made microservices practical. Kubernetes is powerful but complex; many teams use managed versions (EKS, AKS, GKE) or simpler platforms. Knowing the basics is now expected of most backend and DevOps engineers.'
  ],
  example: 'A Python web app’s `Dockerfile` starts `FROM python:3.12-slim`, copies the code, installs requirements and sets `CMD ["gunicorn", "app:app"]`. In Kubernetes, a Deployment asks for 3 replicas; if a node dies, Kubernetes notices within moments and starts replacement pods elsewhere.',
  tags: ['docker', 'kubernetes', 'devops'],
  related: ['virtualisation', 'microservices', 'cloud-service-models', 'serverless', 'system-calls'],
  sources: [
    { t: 'Kubernetes documentation — Overview', u: 'https://kubernetes.io/docs/concepts/overview/', k: 'docs', unverified: true },
    { t: 'Docker documentation', u: 'https://docs.docker.com/', k: 'docs', unverified: true },
    { t: 'Kubernetes — Wikipedia', u: 'https://en.wikipedia.org/wiki/Kubernetes', k: 'wiki', unverified: true },
    { t: '10 Years of Kubernetes — Kubernetes blog', u: 'https://kubernetes.io/blog/2024/06/06/10-Years-of-Kubernetes/', k: 'blog' }
  ]
},
{
  id: 'cloud-service-models',
  checked: '2026-12',
  title: 'Cloud computing: IaaS, PaaS and SaaS',
  category: 'cloud',
  summary: 'Cloud computing means renting computing power, storage and software over the internet, paying for what you use. The service models — IaaS, PaaS and SaaS — differ in how much the provider manages for you.',
  body: [
    'Think of pizza. You can make it at home (own everything), buy a ready base and toppings (some help), order delivery (just eat it) or dine out (no effort at all). Cloud **service models** are the same spectrum: how much of the stack you run yourself versus how much the provider runs for you.',
    '**IaaS (Infrastructure as a Service)**: you rent virtual machines, storage and networks — e.g. AWS EC2, Azure Virtual Machines, Google Compute Engine. You manage the operating system, patches and software. **PaaS (Platform as a Service)**: you hand over your code and the platform runs it, handling servers and scaling — e.g. Heroku, Google App Engine, Azure App Service, managed databases. **SaaS (Software as a Service)**: you just use the finished application in a browser — Gmail, Microsoft 365, Zoho, Salesforce.',
    'The US standards body NIST’s widely cited definition (2011) lists five essential traits: **on-demand self-service**, **broad network access**, **resource pooling** (many customers share the hardware), **rapid elasticity** (scale up or down quickly) and **measured service** (pay per use). It also names deployment models: **public**, **private**, **community** and **hybrid** clouds.',
    'Responsibility is shared. Under the **shared responsibility model**, the provider secures the data centres, hardware and the underlying platform; the customer is responsible for their data, access settings and (in IaaS) the OS and apps. Many breaches come from customer mistakes such as a storage bucket accidentally left public.',
    'Why it matters: the cloud lets a two-person startup in Bengaluru use the same infrastructure as a large bank, paying by the hour instead of buying servers. The trade-offs are cost surprises at scale, dependence on one provider (**lock-in**), and data-location rules — Indian regulators, for example, require certain payment data to be stored in India.'
  ],
  example: 'A startup runs its website on a PaaS, stores user uploads in object storage (IaaS-style), and uses SaaS tools for email and accounting. During a festive-season sale it scales from 4 to 40 servers for a weekend, paying only for those hours.',
  tags: ['cloud', 'iaas', 'paas', 'saas'],
  related: ['virtualisation', 'serverless', 'containers-and-kubernetes', 'encryption-at-rest-and-in-transit'],
  sources: [
    { t: 'NIST SP 800-145: The NIST Definition of Cloud Computing', u: 'https://csrc.nist.gov/pubs/sp/800/145/final', k: 'gov' },
    { t: 'Cloud computing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cloud_computing', k: 'wiki', unverified: true }
  ]
},
{
  id: 'serverless',
  checked: '2026-12',
  title: 'Serverless computing',
  category: 'cloud',
  summary: 'In serverless computing you upload small functions and the provider runs them only when triggered, scaling automatically and billing per call — the servers still exist, you just never manage them.',
  body: [
    'Owning a car means paying for it even when it sits parked. Hailing an auto-rickshaw means paying only for the ride. **Serverless** computing is the auto-rickshaw model: instead of renting a server that runs all day, you pay only when your code actually runs.',
    'The best-known form is **Functions as a Service (FaaS)**: AWS Lambda (launched 2014), Azure Functions, Google Cloud Functions and Cloudflare Workers. You write a function, say what **triggers** it — an HTTP request, a file upload, a message in a queue, a timer — and the platform starts copies as needed, from zero to thousands, then shuts them down. Billing is typically by number of invocations and execution time, often in milliseconds.',
    'Serverless also describes managed services where you never see machines: object storage, serverless databases, queues and API gateways. The common thread is that capacity planning, patching and scaling are the provider’s job.',
    'Trade-offs: **cold starts** — the first call after idle time can take from a fraction of a second to a few seconds while the platform loads your code; time limits on each run; harder local testing and debugging; and tighter coupling to one provider’s services. For steady, heavy traffic, dedicated servers or containers can be cheaper.',
    'Why it matters: serverless is ideal for spiky or occasional work — resizing images on upload, sending notifications, running nightly reports, handling webhooks — and lets small teams ship without operating servers. It pushes architecture towards small, event-driven pieces.'
  ],
  example: 'When a user uploads a profile photo to cloud storage, an event triggers a function that creates a 200×200 thumbnail. If 10 people upload in a day you pay for 10 short runs; if 1 lakh upload during a sale, the platform runs many copies in parallel with no extra setup.',
  tags: ['cloud', 'faas', 'event-driven'],
  related: ['cloud-service-models', 'containers-and-kubernetes', 'message-queues', 'microservices'],
  sources: [
    { t: 'Serverless computing — Wikipedia', u: 'https://en.wikipedia.org/wiki/Serverless_computing', k: 'wiki', unverified: true },
    { t: 'AWS Lambda (official page)', u: 'https://aws.amazon.com/lambda/', k: 'official', unverified: true },
    { t: 'AWS Lambda turns ten — AWS News Blog', u: 'https://aws.amazon.com/blogs/aws/aws-lambda-turns-ten-the-first-decade-of-serverless-innovation', k: 'official' }
  ]
},
{
  id: 'microservices',
  checked: '2026-12',
  title: 'Microservices vs the monolith',
  category: 'distributed',
  summary: 'A monolith is one big application deployed as a unit; microservices split the system into small services that each own one job and talk over the network. The split buys independence at the price of distributed-system complexity.',
  body: [
    'A small restaurant can have one cook doing everything. A large hotel has separate kitchens for bakery, tandoor and room service, each with its own staff and schedule, coordinating through order slips. The first is a **monolith**; the second is **microservices**.',
    'A **monolith** is a single codebase and deployable unit: user accounts, catalogue, payments and notifications all live together and call each other as ordinary functions. It is simple to build, test and debug, and is the right starting point for most products. Its problems appear with size: every change redeploys everything, one bug can take down the whole app, and many teams tread on each other’s code.',
    '**Microservices** split the system into small services, each responsible for one business capability, owned by one team, with its **own database**, and deployed independently. They communicate over the network using **APIs** (REST, gRPC) or **messages** through queues and event streams. Companies like Netflix and Amazon popularised the approach in the 2010s.',
    'The costs are real: network calls can fail or be slow, so you need timeouts, retries and **circuit breakers**; data is spread out, so keeping it consistent needs patterns like sagas and events; and you need **observability** — logs, metrics and distributed tracing — to understand a request that crosses ten services. Containers, Kubernetes and **service meshes** emerged largely to manage this complexity.',
    'Why it matters: microservices are an organisational tool as much as a technical one — they let many teams ship independently. But splitting too early creates a “distributed monolith” with all the pain and none of the benefit. A common path is to start with a well-structured monolith and extract services when a clear need appears.'
  ],
  example: 'In an e-commerce app, the Order service receives a purchase, calls the Payment service, then publishes an “OrderPlaced” event. The Inventory and Notification services each consume that event independently — so if notifications are down, orders still go through and the SMS is sent later.',
  tags: ['architecture', 'system-design'],
  related: ['apis-and-rest', 'message-queues', 'containers-and-kubernetes', 'load-balancing', 'serverless'],
  sources: [
    { t: 'Microservices — Wikipedia', u: 'https://en.wikipedia.org/wiki/Microservices', k: 'wiki', unverified: true },
    { t: 'Microservices — Martin Fowler and James Lewis', u: 'https://martinfowler.com/articles/microservices.html', k: 'blog' }
  ]
}
);
