/* data/career/questions-java.js — collection: questions (Java core, collections, JVM, concurrency, streams, Spring) */
window.SITE.questions.push({
  id: 'q-java-hashmap-internals',
  title: 'How does HashMap work internally in Java?',
  topic: 'java',
  level: 'medium',
  answer: [
    'A `HashMap` is an array of **buckets** (the table). To `put(key, value)`, Java calls `key.hashCode()`, mixes the high bits into the low bits (`h ^ (h >>> 16)`) to spread values, and picks a bucket with `(n - 1) & hash` — this is why the table size n is always a power of two.',
    '**Collisions:** if the bucket already has entries, Java walks them comparing hash and then `equals()`. A match replaces the value; otherwise a new node is appended. Since Java 8, when one bucket’s chain grows beyond 8 entries (and the table has at least 64 buckets), it is converted into a **red–black tree**, so worst-case lookup in that bucket becomes O(log n) instead of O(n).',
    '**Resizing:** default capacity is 16 and default **load factor** 0.75. When size exceeds capacity × load factor (12 for the default), the table doubles and entries are redistributed — each entry either stays at index i or moves to i + oldCapacity, so no full rehash is needed.',
    '- One `null` key is allowed (stored in bucket 0); `Hashtable` and `ConcurrentHashMap` do not allow null keys.\n- `HashMap` is not thread-safe; concurrent writes can lose updates.\n- Average get/put is O(1); iteration order is not guaranteed — use `LinkedHashMap` for insertion order or `TreeMap` for sorted keys.'
  ],
  followups: ['What happens if you use a mutable object as a key and change it after insertion?', 'Why is the capacity a power of two?', 'Why is the treeify threshold 8?'],
  tags: ['collections', 'hashmap'],
  related: ['q-java-equals-hashcode', 'q-java-hashmap-vs-concurrenthashmap', 'q-lru-cache'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'HashMap (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashMap.html', unverified: true, k: 'docs' },
    { t: 'Hash table — Wikipedia', u: 'https://en.wikipedia.org/wiki/Hash_table', unverified: true, k: 'wiki' }
  ]
}, {
  id: 'q-java-equals-hashcode',
  title: 'What is the contract between equals() and hashCode()? What breaks if you override only one?',
  topic: 'java',
  level: 'easy',
  answer: [
    '**The contract** (from `java.lang.Object`):\n- If `a.equals(b)` is true, then `a.hashCode() == b.hashCode()` must be true.\n- Equal hash codes do **not** imply equality (collisions are allowed).\n- `hashCode()` must stay the same for an object as long as the fields used in `equals` do not change.\n- `equals` must be reflexive, symmetric, transitive, consistent, and `x.equals(null)` is false.',
    '**If you override only equals:** two “equal” `Employee` objects get different default hash codes, land in different buckets, and a `HashSet` happily stores both — or `map.get(new Employee(42))` returns null even though an equal key exists.',
    '**If you override only hashCode:** equal-looking objects share a bucket but `equals` still compares references, so they are still treated as different keys.',
    '- Use the same fields in both methods; `Objects.hash(id, email)` and `Objects.equals` make it easy. Java `record` types generate both correctly.\n- Avoid mutable fields in the hash of objects used as map keys.'
  ],
  followups: ['Why should hashCode use the same fields as equals?', 'What is the difference between == and equals() for Strings?', 'How do records implement equals and hashCode?'],
  tags: ['core-java', 'collections'],
  related: ['q-java-hashmap-internals', 'q-java-string-immutable'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Object (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-java-hashmap-vs-concurrenthashmap',
  title: 'HashMap vs Hashtable vs ConcurrentHashMap vs Collections.synchronizedMap — which would you use?',
  topic: 'java',
  level: 'medium',
  answer: [
    '- **HashMap:** not thread-safe, allows one null key and null values; fastest for single-threaded use.\n- **Hashtable:** legacy class; every method is `synchronized` on the whole table, so only one thread works at a time; no nulls. Avoid in new code.\n- **Collections.synchronizedMap(map):** wraps any map with a single lock — similar contention to Hashtable; you must still lock manually while iterating.\n- **ConcurrentHashMap:** designed for concurrency. Reads are generally lock-free; since Java 8, writes use CAS (compare-and-swap) for empty bins and lock only the first node of a single bin, so threads writing to different bins do not block each other. Java 7 used lock “segments” instead. No null keys or values (null would be ambiguous: absent or mapped to null?).',
    '`ConcurrentHashMap` iterators are **weakly consistent** — they never throw `ConcurrentModificationException` and may or may not show updates made during iteration.',
    'Use atomic compound operations such as `computeIfAbsent`, `merge` and `putIfAbsent` rather than “check then put”, which is a race even on a concurrent map. Example: `counts.merge(word, 1, Integer::sum)`.'
  ],
  followups: ['Why are null keys not allowed in ConcurrentHashMap?', 'Is `if (!map.containsKey(k)) map.put(k, v)` safe on a ConcurrentHashMap?', 'What does size() return under concurrent updates?'],
  tags: ['collections', 'concurrency'],
  related: ['q-java-hashmap-internals', 'q-java-synchronized-volatile', 'q-java-fail-fast-iterator'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'ConcurrentHashMap (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-java-arraylist-vs-linkedlist',
  title: 'ArrayList vs LinkedList — when would you use each?',
  topic: 'java',
  level: 'easy',
  answer: [
    '**ArrayList** is backed by a resizable array. `get(i)` is O(1); `add` at the end is amortised O(1) (it grows by about 1.5× when full); inserting or removing in the middle is O(n) because elements shift.',
    '**LinkedList** is a doubly linked list. `get(i)` is O(n) because it walks from the nearer end; adding/removing at the ends is O(1); adding in the middle is O(1) *only if you already hold an iterator at that position* — finding the position is still O(n). Each node also costs extra memory for two pointers and an object header.',
    'In practice **ArrayList wins almost always**: contiguous memory is cache-friendly and modern CPUs copy arrays very fast. For queue/stack use cases, prefer `ArrayDeque` over `LinkedList`.',
    '- Tip: if you know the size, construct with `new ArrayList<>(expectedSize)` to avoid repeated resizing.\n- Neither is thread-safe; `CopyOnWriteArrayList` suits read-heavy concurrent lists.'
  ],
  followups: ['How does ArrayList grow internally?', 'Why is ArrayDeque preferred over Stack and LinkedList?', 'When is CopyOnWriteArrayList a good choice?'],
  tags: ['collections'],
  related: ['q-java-fail-fast-iterator', 'q-big-o-basics'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'ArrayList (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/ArrayList.html', unverified: true, k: 'docs' },
    { t: 'LinkedList (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/LinkedList.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-java-fail-fast-iterator',
  title: 'What are fail-fast and fail-safe iterators? Why do you get ConcurrentModificationException?',
  topic: 'java',
  level: 'medium',
  answer: [
    '**Fail-fast iterators** (ArrayList, HashMap, etc.) remember the collection’s internal `modCount`. If the collection is structurally modified (add/remove) by anything other than the iterator itself, the next `next()` call throws `ConcurrentModificationException`. This often happens in a **single thread**, e.g. removing items inside a for-each loop.',
    '**Fixes:** use `iterator.remove()`, use `list.removeIf(x -> x.isExpired())`, or collect items to remove and remove them after the loop.',
    '**Fail-safe / weakly consistent iterators** (`CopyOnWriteArrayList`, `ConcurrentHashMap`) do not throw. CopyOnWriteArrayList iterates over a snapshot of the array taken when the iterator was created; ConcurrentHashMap iterators reflect some, all or none of the concurrent changes.',
    '- Fail-fast behaviour is “best effort” and not guaranteed — never rely on the exception for correctness.'
  ],
  followups: ['Why does removing the second-last element in a for-each loop sometimes not throw?', 'What is the cost of CopyOnWriteArrayList writes?'],
  tags: ['collections'],
  related: ['q-java-arraylist-vs-linkedlist', 'q-java-hashmap-vs-concurrenthashmap'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'ConcurrentModificationException (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/ConcurrentModificationException.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-java-comparable-comparator',
  title: 'Comparable vs Comparator — what is the difference?',
  topic: 'java',
  level: 'easy',
  answer: [
    '**Comparable** defines a class’s *natural ordering* through `compareTo(T other)`, implemented inside the class itself (String, Integer and LocalDate are Comparable). One ordering per class.',
    '**Comparator** is a separate object with `compare(a, b)`, so you can define many orderings without touching the class — useful for third-party classes or different sort screens.',
    'Modern Java style: `employees.sort(Comparator.comparing(Employee::getDept).thenComparing(Employee::getSalary, Comparator.reverseOrder()));`',
    '- Return negative / zero / positive. Do not write `return a.age - b.age;` — subtraction can overflow for large or negative ints; use `Integer.compare(a.age, b.age)`.\n- Keep `compareTo` consistent with `equals`; otherwise sorted collections like `TreeSet` may treat unequal objects as duplicates.'
  ],
  followups: ['Why can subtraction-based comparators fail?', 'What happens if compareTo is inconsistent with equals in a TreeSet?'],
  tags: ['collections', 'core-java'],
  related: ['q-stable-sort', 'q-java-equals-hashcode'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Comparator (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Comparator.html', unverified: true, k: 'docs' },
    { t: 'Comparable (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Comparable.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-java-string-immutable',
  title: 'Why is String immutable in Java? Explain the string pool and String vs StringBuilder vs StringBuffer.',
  topic: 'java',
  level: 'easy',
  answer: [
    'A `String` object’s characters can never change; methods like `toUpperCase()` return a new String.',
    '**Why immutable:**\n- **String pool:** string literals are interned and shared, so `"hello"` written in ten places is one object. Sharing is only safe if nobody can modify it.\n- **Security:** class names, file paths, URLs and DB credentials passed as Strings cannot be changed after validation.\n- **Thread safety:** immutable objects can be shared across threads without locks.\n- **Hash caching:** the hash code is computed once and cached, which makes Strings fast HashMap keys.',
    '`String s1 = "a"; String s2 = "a";` — `s1 == s2` is true (same pooled object). `new String("a")` creates a new heap object, so `==` is false while `equals` is true. Always compare content with `equals`.',
    '- **StringBuilder:** mutable, not synchronised, fastest for building strings in loops.\n- **StringBuffer:** mutable and synchronised — older and slower; rarely needed.\n- Concatenating with `+` inside a loop creates many temporary objects; use StringBuilder.'
  ],
  followups: ['How many objects does `new String("abc")` create?', 'What does intern() do?', 'Since which version is the string pool in the heap rather than PermGen?'],
  tags: ['core-java', 'strings'],
  related: ['q-java-equals-hashcode', 'q-jvm-memory-areas'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'String (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-java-final-finally-finalize',
  title: 'What is the difference between final, finally and finalize?',
  topic: 'java',
  level: 'easy',
  answer: [
    '- **final** (keyword): a final variable cannot be reassigned; a final method cannot be overridden; a final class cannot be extended (e.g. `String`). Note: a `final List` reference cannot point elsewhere, but the list’s contents can still change.\n- **finally** (block): runs after `try`/`catch` whether or not an exception was thrown — used for cleanup. It does not run if the JVM exits (`System.exit`) or the process is killed.\n- **finalize()** (method): was called by the garbage collector before reclaiming an object. It is unpredictable, slow and can resurrect objects; it was deprecated in Java 9 and **deprecated for removal in Java 18** (JEP 421).',
    'Modern cleanup: use **try-with-resources** for anything implementing `AutoCloseable` (files, DB connections, streams), and `java.lang.ref.Cleaner` if you truly need GC-linked cleanup.',
    '- Trick question: if both `try` and `finally` have `return` statements, the `finally` return wins and silently swallows any exception — avoid returning from finally.'
  ],
  followups: ['Does finally run if there is a return in the try block?', 'What is try-with-resources and what are suppressed exceptions?'],
  tags: ['core-java'],
  related: ['q-java-checked-unchecked'],
  checked: '2026-12',
  sources: [
    { t: 'The try-with-resources Statement — The Java Tutorials', u: 'https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html', k: 'docs' },
    { t: 'Object (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-java-checked-unchecked',
  title: 'Checked vs unchecked exceptions — and how do you design exception handling in a service?',
  topic: 'java',
  level: 'easy',
  answer: [
    '**Hierarchy:** `Throwable` → `Error` (serious JVM problems such as `OutOfMemoryError`; do not catch) and `Exception`. `RuntimeException` and its subclasses are **unchecked**; all other Exceptions are **checked**.',
    '- **Checked** (e.g. `IOException`, `SQLException`): the compiler forces you to catch or declare them. Meant for recoverable conditions outside the program’s control.\n- **Unchecked** (e.g. `NullPointerException`, `IllegalArgumentException`): usually programming errors or invalid input; not enforced by the compiler.',
    '**Good practices:**\n- Do not swallow exceptions (`catch (Exception e) {}`); log with context or rethrow.\n- Wrap low-level exceptions into domain exceptions, keeping the cause: `throw new PaymentFailedException("UPI timeout", e);`\n- In Spring REST services, map exceptions to HTTP responses centrally with `@ControllerAdvice` / `@ExceptionHandler`.\n- Catch the most specific type first; use try-with-resources for cleanup.',
    'Many modern frameworks (Spring included) prefer unchecked exceptions to avoid long `throws` clauses — be ready to give an opinion either way.'
  ],
  followups: ['Can you catch an Error? Should you?', 'What is exception chaining?', 'How do you return a consistent error JSON from a Spring Boot API?'],
  tags: ['core-java', 'exceptions'],
  related: ['q-java-final-finally-finalize'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Lesson: Exceptions — The Java Tutorials', u: 'https://docs.oracle.com/javase/tutorial/essential/exceptions/index.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-jvm-memory-areas',
  title: 'Explain the JVM memory model: heap, stack, metaspace and the rest.',
  topic: 'java',
  level: 'medium',
  answer: [
    'The JVM specification defines several **run-time data areas**:\n- **Heap:** shared by all threads; holds all objects and arrays. Managed by the garbage collector; in most collectors it is split into a young generation (Eden + survivor spaces) and an old generation.\n- **Java stack (per thread):** one frame per method call with local variables, operand stack and return info. Primitives and object *references* in locals live here; the objects themselves live on the heap. Too-deep recursion → `StackOverflowError`.\n- **Method area:** class metadata, method code and the runtime constant pool. In HotSpot since Java 8 this is **Metaspace** in native memory (it replaced PermGen), sized by `-XX:MaxMetaspaceSize`.\n- **PC register (per thread)** and **native method stacks** for JNI code.',
    '**Common errors:** `OutOfMemoryError: Java heap space` (too many live objects or a leak), `OutOfMemoryError: Metaspace` (class-loader leaks, e.g. repeated redeploys), `StackOverflowError` (unbounded recursion).',
    '- Heap size flags: `-Xms` (initial) and `-Xmx` (maximum); thread stack size `-Xss`.\n- In containers, modern JVMs read the container memory limit; `-XX:MaxRAMPercentage` is a common way to size the heap.'
  ],
  followups: ['Where are static variables stored?', 'Why was PermGen replaced by Metaspace?', 'How would you investigate an OutOfMemoryError in production?'],
  tags: ['jvm', 'memory'],
  related: ['q-java-garbage-collection', 'q-java-memory-leak'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'The Java Virtual Machine Specification, Chapter 2 (SE 17)', u: 'https://docs.oracle.com/javase/specs/jvms/se17/html/jvms-2.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-java-garbage-collection',
  title: 'How does garbage collection work in Java? Compare G1, ZGC and the parallel collector.',
  topic: 'java',
  level: 'hard',
  answer: [
    'The garbage collector (GC) frees memory of objects that are no longer **reachable** from GC roots (thread stacks, static fields, JNI references). Reference cycles are not a problem — unreachable cycles are collected.',
    '**Generational idea:** most objects die young. New objects go to the young generation (Eden); a **minor GC** copies survivors to survivor spaces and eventually promotes long-lived ones to the old generation. Old-generation collection is more expensive. Most phases need some **stop-the-world** pauses.',
    '- **Serial:** single thread; small heaps and tiny containers.\n- **Parallel:** many threads, maximises throughput; pauses can be long. Good for batch jobs.\n- **G1 (Garbage-First):** default since Java 9. Splits the heap into equal regions and collects the regions with the most garbage first, aiming at a pause-time goal (`-XX:MaxGCPauseMillis`, 200 ms by default).\n- **ZGC / Shenandoah:** mostly concurrent collectors with very short pauses (around a millisecond or less) even on very large heaps; ZGC became production-ready in Java 15 and gained a generational mode later.',
    'Tuning approach: first measure with GC logs (`-Xlog:gc*`), check allocation rate and pause times, fix leaks and excess allocation in code, then pick a collector and size the heap. Calling `System.gc()` is only a hint and is rarely a good idea.'
  ],
  followups: ['What are GC roots?', 'What is a stop-the-world pause?', 'Strong, soft, weak and phantom references — when would you use each?'],
  tags: ['jvm', 'gc'],
  related: ['q-jvm-memory-areas', 'q-java-memory-leak'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'HotSpot Virtual Machine Garbage Collection Tuning Guide (Java SE 17)', u: 'https://docs.oracle.com/en/java/javase/17/gctuning/', unverified: true, k: 'docs' },
    { t: 'Garbage collection (computer science) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Garbage_collection_(computer_science)', unverified: true, k: 'wiki' }
  ]
}, {
  id: 'q-java-memory-leak',
  title: 'Can Java have memory leaks if it has garbage collection? How would you find one?',
  topic: 'java',
  level: 'medium',
  answer: [
    'Yes. GC only frees **unreachable** objects. A leak in Java is an object that is still referenced but no longer needed.',
    '**Common causes:**\n- Static collections or caches that grow forever (e.g. a static `Map` used as a cache with no eviction).\n- Listeners or callbacks registered but never removed.\n- `ThreadLocal` values in thread pools that are never `remove()`d — the pooled threads live forever.\n- Unclosed resources (streams, connections, result sets).\n- Mutable keys in a HashMap whose hash changes, so entries can never be found or removed.\n- Class-loader leaks after redeploying web apps, filling Metaspace.',
    '**Finding it:** watch heap usage after full GCs — a steadily rising floor indicates a leak. Take a heap dump (`jcmd <pid> GC.heap_dump file.hprof`, or `-XX:+HeapDumpOnOutOfMemoryError`) and analyse it in Eclipse MAT or VisualVM to see the dominator tree and the reference path keeping objects alive. Java Flight Recorder helps track allocation hot spots.',
    '- Fixes: bounded caches (e.g. Caffeine with size/TTL), `WeakHashMap` where appropriate, try-with-resources, and `ThreadLocal.remove()` in `finally`.'
  ],
  followups: ['How does WeakHashMap work?', 'Why are ThreadLocals dangerous with thread pools?'],
  tags: ['jvm', 'memory', 'debugging'],
  related: ['q-java-garbage-collection', 'q-jvm-memory-areas'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Memory leak — Wikipedia', u: 'https://en.wikipedia.org/wiki/Memory_leak', unverified: true, k: 'wiki' },
    { t: 'The jcmd Command (Java SE 17)', u: 'https://docs.oracle.com/en/java/javase/17/docs/specs/man/jcmd.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-java-executor-service',
  title: 'How do you create threads in Java? Explain Runnable vs Callable and thread pools (ExecutorService).',
  topic: 'java',
  level: 'medium',
  answer: [
    '- Extend `Thread` (rarely recommended — wastes your single inheritance).\n- Implement **Runnable** (`void run()`, cannot return a value or throw checked exceptions) and pass it to a Thread or an executor.\n- Implement **Callable<V>** (`V call() throws Exception`) and submit it to an executor, which returns a **Future<V>** to get the result.',
    '**Why thread pools:** creating a platform thread is expensive (each has its own stack, often about 1 MB by default). An `ExecutorService` reuses a fixed set of worker threads and queues tasks.',
    '`ExecutorService pool = Executors.newFixedThreadPool(8); Future<Integer> f = pool.submit(() -> compute()); ... pool.shutdown();`',
    '- Sizing rule of thumb: CPU-bound work ≈ number of cores; I/O-bound work can use more threads.\n- In production prefer a `ThreadPoolExecutor` with a **bounded queue** and a rejection policy — `newFixedThreadPool` uses an unbounded queue that can grow until memory runs out.\n- Always shut pools down.\n- **Java 21 virtual threads** (`Executors.newVirtualThreadPerTaskExecutor()`) are cheap, JVM-managed threads that make thread-per-request blocking code scale to very large numbers of concurrent tasks.'
  ],
  followups: ['What happens when a ThreadPoolExecutor’s queue is full?', 'What is the difference between submit() and execute()?', 'When do virtual threads not help?'],
  tags: ['concurrency', 'threads'],
  related: ['q-java-synchronized-volatile', 'q-java-completablefuture', 'q-os-process-vs-thread'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'ExecutorService (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/ExecutorService.html', unverified: true, k: 'docs' },
    { t: 'ThreadPoolExecutor (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-java-synchronized-volatile',
  title: 'What is the difference between synchronized and volatile? What are atomic classes?',
  topic: 'java',
  level: 'hard',
  answer: [
    'Concurrency bugs come from two things: **visibility** (one thread’s write is not seen by another because of CPU caches and compiler reordering) and **atomicity** (a compound action such as `count++` — read, add, write — is interrupted halfway).',
    '- **volatile** guarantees visibility and ordering: every read sees the latest write, establishing a *happens-before* relationship. It does **not** make `count++` atomic. Good for flags like `volatile boolean running`.\n- **synchronized** gives mutual exclusion (only one thread in the block per monitor) **and** visibility on entry/exit. It is re-entrant. Costs contention.\n- **Atomic classes** (`AtomicInteger`, `AtomicLong`, `LongAdder`) use CPU compare-and-swap (CAS) to make single-variable updates like `incrementAndGet()` atomic without locks. `LongAdder` scales better for heavily contended counters.\n- **ReentrantLock** adds tryLock with timeout, fair ordering and multiple conditions.',
    'Classic example: double-checked locking for a singleton needs the instance field to be `volatile`; without it another thread may see a partially constructed object.',
    'These rules come from the **Java Memory Model** (JLS chapter 17).'
  ],
  followups: ['Why is count++ not thread-safe even on a volatile field?', 'What is a happens-before relationship?', 'Compare synchronized with ReentrantLock.'],
  tags: ['concurrency'],
  related: ['q-java-executor-service', 'q-java-deadlock', 'q-oop-singleton'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Java Language Specification, Chapter 17: Threads and Locks (SE 17)', u: 'https://docs.oracle.com/javase/specs/jls/se17/html/jls-17.html', unverified: true, k: 'docs' },
    { t: 'AtomicInteger (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-java-deadlock',
  title: 'Write a scenario that causes a deadlock in Java. How do you detect and prevent it?',
  topic: 'java',
  level: 'medium',
  answer: [
    '**Scenario:** Thread 1 locks account A then tries to lock B (to transfer money); Thread 2 at the same time locks B then tries to lock A. Each waits forever for the other.',
    '**Prevention:**\n- **Lock ordering:** always acquire locks in a global order (e.g. by account id, smaller first). This removes the circular wait.\n- **Timeouts:** `ReentrantLock.tryLock(timeout)` and back off/retry if it fails.\n- Keep critical sections small; avoid calling unknown (alien) methods while holding a lock.\n- Prefer higher-level concurrency utilities (concurrent collections, executors) over hand-rolled locking.',
    '**Detection:** take a thread dump with `jstack <pid>` or `jcmd <pid> Thread.print`; the JVM reports “Found one Java-level deadlock” with the threads and the locks they hold and wait for. `ThreadMXBean.findDeadlockedThreads()` can detect it programmatically.',
    '- Related problems: **livelock** (threads keep reacting to each other but make no progress) and **starvation** (a thread never gets the lock).'
  ],
  followups: ['What are the four necessary conditions for deadlock?', 'Difference between deadlock and livelock?'],
  tags: ['concurrency', 'deadlock'],
  related: ['q-os-deadlock', 'q-java-synchronized-volatile'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Deadlock — The Java Tutorials', u: 'https://docs.oracle.com/javase/tutorial/essential/concurrency/deadlock.html', unverified: true, k: 'docs' },
    { t: 'Deadlock (computer science) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Deadlock_(computer_science)', unverified: true, k: 'wiki' }
  ]
}, {
  id: 'q-java-completablefuture',
  title: 'What is CompletableFuture? Call three downstream services in parallel and combine the results.',
  topic: 'java',
  level: 'hard',
  answer: [
    '`Future.get()` blocks and cannot be chained. **CompletableFuture** (Java 8+) lets you compose asynchronous steps without blocking: `supplyAsync`, `thenApply` (transform), `thenCompose` (chain another async call), `thenCombine` (merge two), `allOf`/`anyOf` (wait for many), and `exceptionally`/`handle` (recover from errors).',
    '**Example idea:** for a product page, fetch price, stock and reviews in parallel:\n- `var price = CompletableFuture.supplyAsync(() -> priceSvc.get(id), pool);` (and the same for stock and reviews)\n- `CompletableFuture.allOf(price, stock, reviews).thenApply(v -> new Page(price.join(), stock.join(), reviews.join()));`\nTotal latency ≈ the slowest call instead of the sum.',
    '- Pass your own executor; the default common ForkJoinPool is shared JVM-wide and is a poor fit for blocking I/O.\n- Add timeouts with `orTimeout` / `completeOnTimeout` (Java 9+) and a fallback with `exceptionally`, so one slow service does not hang the page.\n- `join()` throws unchecked `CompletionException`; `get()` throws checked exceptions.'
  ],
  followups: ['Difference between thenApply and thenCompose?', 'What happens if one of the futures in allOf fails?', 'How would virtual threads change this design?'],
  tags: ['concurrency', 'async'],
  related: ['q-java-executor-service', 'q-js-promises-async-await'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'CompletableFuture (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/CompletableFuture.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-java-streams',
  title: 'Explain Java Streams. Group employees by department and find the highest-paid employee in each.',
  topic: 'java',
  level: 'medium',
  answer: [
    'A **stream** is a pipeline over a data source: a source (`list.stream()`), zero or more **intermediate** operations (`filter`, `map`, `sorted`, `distinct`) and one **terminal** operation (`collect`, `forEach`, `reduce`, `count`). Intermediate operations are **lazy** — nothing runs until the terminal operation, and short-circuiting operations like `findFirst` can stop early. A stream can be consumed only once.',
    '**Example:** `Map<String, Optional<Employee>> top = emps.stream().collect(Collectors.groupingBy(Employee::getDept, Collectors.maxBy(Comparator.comparing(Employee::getSalary))));`',
    'Other favourites: second-highest salary — `emps.stream().map(Employee::getSalary).distinct().sorted(Comparator.reverseOrder()).skip(1).findFirst()`; word frequency — `groupingBy(Function.identity(), counting())`; `flatMap` to flatten lists of lists.',
    '- `map` transforms one element into one; `flatMap` transforms one into a stream and flattens.\n- **Parallel streams** use the common ForkJoinPool; they help only for large, CPU-bound, easily split workloads with no shared mutable state — not for I/O calls.\n- Avoid side effects inside `map`/`filter`.'
  ],
  followups: ['Difference between map and flatMap?', 'When can a parallel stream be slower?', 'What does Collectors.partitioningBy do?'],
  tags: ['streams', 'java8'],
  related: ['q-java-functional-interfaces', 'q-java-optional'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'java.util.stream package summary (Java SE 17)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/package-summary.html', unverified: true, k: 'docs' },
    { t: 'Collectors (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/Collectors.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-java-functional-interfaces',
  title: 'What is a functional interface? Explain lambdas and method references.',
  topic: 'java',
  level: 'easy',
  answer: [
    'A **functional interface** has exactly one abstract method (it may have default and static methods). The optional `@FunctionalInterface` annotation makes the compiler check this. Examples: `Runnable`, `Comparator`, `Callable`.',
    'A **lambda** is a short way to provide that one method: `(a, b) -> a + b`. A **method reference** is shorter still when you just call an existing method: `String::toUpperCase`, `System.out::println`, `Employee::new`.',
    'Built-ins in `java.util.function`:\n- `Predicate<T>` → boolean test (used by `filter`)\n- `Function<T, R>` → transform (used by `map`)\n- `Consumer<T>` → accept, no result (used by `forEach`)\n- `Supplier<T>` → produce a value (lazy defaults, factories)\n- `BiFunction`, `UnaryOperator`, `BinaryOperator`, plus primitive versions like `IntPredicate` that avoid boxing.',
    '- Lambdas can use local variables only if they are **effectively final**.\n- Unlike anonymous classes, `this` inside a lambda refers to the enclosing instance.'
  ],
  followups: ['Why must captured variables be effectively final?', 'Can a functional interface have default methods?'],
  tags: ['java8', 'lambdas'],
  related: ['q-java-streams', 'q-java-interface-vs-abstract'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'java.util.function package summary (Java SE 17)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/function/package-summary.html', unverified: true, k: 'docs' },
    { t: 'Lambda Expressions — The Java Tutorials', u: 'https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-java-optional',
  title: 'What is Optional and how should (and shouldn’t) you use it?',
  topic: 'java',
  level: 'easy',
  answer: [
    '`Optional<T>` is a container that holds either a value or nothing. It was added in Java 8 to make “this method may return no result” explicit in a return type, reducing surprise `NullPointerException`s.',
    '**Good use:** `Optional<User> findByEmail(String email)`, then `findByEmail(e).map(User::getName).orElse("Guest")`, or `.orElseThrow(() -> new UserNotFoundException(e))`.',
    '**Avoid:**\n- Calling `get()` without checking — it throws if empty; prefer `orElse`, `orElseGet`, `orElseThrow`, `ifPresent`, `map`.\n- Using Optional for fields, method parameters or in collections — it is designed for return values and is not serialisable.\n- `orElse(expensiveCall())` — the argument is evaluated even when a value is present; use `orElseGet(() -> expensiveCall())`.\n- Returning `null` from a method whose return type is Optional.'
  ],
  followups: ['Difference between orElse and orElseGet?', 'Should a repository method return Optional or null?'],
  tags: ['java8'],
  related: ['q-java-streams'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Optional (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Optional.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-java-interface-vs-abstract',
  title: 'Interface vs abstract class in Java (after Java 8) — when would you use each?',
  topic: 'java',
  level: 'easy',
  answer: [
    '- **Abstract class:** can have state (instance fields), constructors, any access modifiers and both abstract and concrete methods. A class can extend only **one**.\n- **Interface:** describes a capability or contract. Since Java 8 it can have `default` and `static` methods, and since Java 9 `private` methods, but no instance state (only constants). A class can implement **many** interfaces.',
    '**Rule of thumb:** use an interface to define *what* something can do (`Comparable`, `PaymentGateway`), so unrelated classes can implement it and tests can mock it. Use an abstract class to share *code and state* among closely related classes (a template method like `AbstractReportGenerator` that fixes the steps and lets subclasses fill some in).',
    '- Default methods were added so interfaces such as `Collection` could evolve (e.g. adding `stream()`) without breaking existing implementations.\n- If two interfaces provide the same default method, the implementing class must override it and can pick one with `InterfaceA.super.method()`.\n- Java 17 **sealed** classes/interfaces let you restrict which classes may implement or extend them.'
  ],
  followups: ['How is the diamond problem resolved with default methods?', 'Can an abstract class have a constructor? Why?'],
  tags: ['oop', 'core-java'],
  related: ['q-oop-four-pillars', 'q-java-functional-interfaces'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Abstract Methods and Classes — The Java Tutorials', u: 'https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html', unverified: true, k: 'docs' },
    { t: 'Default Methods — The Java Tutorials', u: 'https://docs.oracle.com/javase/tutorial/java/IandI/defaultmethods.html', unverified: true, k: 'docs' }
  ]
}, {
  id: 'q-spring-dependency-injection',
  title: 'What is dependency injection and inversion of control in Spring? Constructor vs field injection?',
  topic: 'java',
  level: 'medium',
  answer: [
    '**Inversion of Control (IoC):** instead of your classes creating their own dependencies with `new`, a container (Spring’s `ApplicationContext`) creates objects — called **beans** — and wires them together. **Dependency injection (DI)** is how it hands those dependencies in.',
    'Example: `OrderService` needs a `PaymentClient`. With DI, `OrderService` declares it in its constructor and Spring supplies whichever implementation is configured — a real Razorpay client in production, a fake in tests. This gives loose coupling and easy testing.',
    '**Injection styles:**\n- **Constructor injection (recommended):** dependencies are explicit, can be `final`, the object is never half-built, and tests can call the constructor directly. With a single constructor, `@Autowired` is optional.\n- **Setter injection:** for optional dependencies.\n- **Field injection** (`@Autowired` on a field): concise but hides dependencies, prevents `final`, and makes unit testing without Spring awkward.',
    '- Beans are found via component scanning (`@Component`, `@Service`, `@Repository`, `@Controller`) or declared with `@Bean` methods in `@Configuration` classes.\n- When two beans match a type, resolve with `@Qualifier` or `@Primary`.'
  ],
  followups: ['How does Spring resolve circular dependencies, and why is constructor injection stricter about them?', 'Difference between @Component and @Bean?', 'What is the default bean scope?'],
  tags: ['spring', 'di'],
  related: ['q-spring-boot-autoconfig', 'q-spring-bean-scopes', 'q-oop-solid'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Spring Framework Reference Documentation', u: 'https://docs.spring.io/spring-framework/reference/', k: 'docs' },
    { t: 'Dependency injection — Wikipedia', u: 'https://en.wikipedia.org/wiki/Dependency_injection', unverified: true, k: 'wiki' }
  ]
}, {
  id: 'q-spring-boot-autoconfig',
  title: 'What does Spring Boot add on top of Spring? How does auto-configuration work?',
  topic: 'java',
  level: 'medium',
  answer: [
    'Spring Boot makes Spring applications quick to start: **starter** dependencies (e.g. `spring-boot-starter-web` brings Spring MVC, Jackson and an embedded Tomcat), **auto-configuration**, an **embedded server** so the app runs as a plain `java -jar`, externalised configuration (`application.properties`/YAML, environment variables, profiles) and production features via **Actuator** (health, metrics).',
    '**Auto-configuration:** `@SpringBootApplication` combines `@Configuration`, `@ComponentScan` and `@EnableAutoConfiguration`. Boot ships many auto-configuration classes guarded by **conditions** — `@ConditionalOnClass` (is the library on the classpath?), `@ConditionalOnMissingBean` (has the user defined their own?), `@ConditionalOnProperty`. If you add a PostgreSQL driver and set `spring.datasource.url`, a `DataSource` and connection pool are created automatically; define your own bean and Boot backs off.',
    '- Debug what was applied with `--debug` (prints the conditions evaluation report) or the Actuator `conditions` endpoint.\n- Profiles (`application-prod.yml`, `spring.profiles.active=prod`) switch config per environment.'
  ],
  followups: ['How would you write your own starter?', 'How do you exclude an auto-configuration?', 'What does Actuator expose and how do you secure it?'],
  tags: ['spring', 'spring-boot'],
  related: ['q-spring-dependency-injection'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Spring Boot documentation', u: 'https://docs.spring.io/spring-boot/', unverified: true, k: 'docs' },
    { t: 'Spring Framework — Wikipedia', u: 'https://en.wikipedia.org/wiki/Spring_Framework', unverified: true, k: 'wiki' }
  ]
}, {
  id: 'q-spring-bean-scopes',
  title: 'Explain Spring bean scopes and the bean lifecycle. Is a singleton bean thread-safe?',
  topic: 'java',
  level: 'medium',
  answer: [
    '**Scopes:**\n- **singleton** (default): one instance per Spring container.\n- **prototype:** a new instance every time it is requested.\n- Web scopes: **request**, **session**, **application**, and **websocket**.',
    '**Lifecycle (simplified):** instantiate → inject dependencies → `*Aware` callbacks → `BeanPostProcessor` before-init → init (`@PostConstruct`, `InitializingBean`, custom init method) → `BeanPostProcessor` after-init (this is where proxies for `@Transactional` and AOP are created) → in use → on shutdown `@PreDestroy` / destroy methods. Spring does not call destroy methods for prototype beans.',
    '**Thread safety:** a singleton bean is shared by all request threads, and Spring does nothing to make it thread-safe. Keep services **stateless** (only final dependencies, no mutable fields holding per-request data). Put per-request data in method parameters/locals or request-scoped beans.',
    '- Injecting a prototype into a singleton gives you only one instance unless you use `ObjectProvider`, `@Lookup` or a scoped proxy.'
  ],
  followups: ['Why does @Transactional not work when you call the method from the same class?', 'How do you inject a prototype bean into a singleton correctly?'],
  tags: ['spring'],
  related: ['q-spring-dependency-injection', 'q-oop-singleton'],
  checked: '2026-12',
  sources: [
    { t: 'Spring Framework Reference Documentation', u: 'https://docs.spring.io/spring-framework/reference/', k: 'docs' }
  ]
}, {
  id: 'q-java-version-features',
  title: 'What are the important features added in Java 8, 11, 17 and 21?',
  topic: 'java',
  level: 'easy',
  answer: [
    'Java 8, 11, 17, 21 and 25 are **long-term support (LTS) releases**, which is why most Indian companies run one of them. Since Java 9, a new feature release arrives every six months.',
    '- **Java 8 (2014):** lambdas, functional interfaces, Streams API, `Optional`, default methods in interfaces, the new `java.time` date/time API, `CompletableFuture`.\n- **Java 9–11:** module system (9), `List.of`/`Map.of` factory methods, `var` for local variables (10), standard `HttpClient`, new String methods such as `isBlank`, `strip` and `lines` (11), running a single source file with `java File.java`.\n- **Java 12–17:** switch expressions, text blocks (`"""` multi-line strings), **records** (concise immutable data classes), pattern matching for `instanceof`, **sealed classes**, helpful NullPointerException messages.\n- **Java 21 (2023):** **virtual threads** (Project Loom), pattern matching for `switch`, record patterns, sequenced collections (`getFirst`, `getLast`, `reversed`).',
    'Be ready to say which version your project uses and one feature you actually used — interviewers value practical examples (e.g. replacing DTO boilerplate with records).'
  ],
  followups: ['What is a record and what does it generate?', 'How are virtual threads different from platform threads?', 'Why did you (or didn’t you) upgrade from Java 8?'],
  tags: ['java-versions'],
  related: ['q-java-streams', 'q-java-executor-service'],
  checked: '2026-12',
  sources: [
    { t: 'Java version history — Wikipedia', u: 'https://en.wikipedia.org/wiki/Java_version_history', k: 'wiki' },
    { t: 'JDK Project — OpenJDK', u: 'https://openjdk.org/projects/jdk/', unverified: true, k: 'official' }
  ]
});
