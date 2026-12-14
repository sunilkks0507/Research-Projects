/* data/career/questions-python-js.js — collection: questions (Python and JavaScript/Node.js) */
window.SITE.questions.push({
  id: 'q-python-gil',
  title: 'What is the GIL in Python? Does Python support true multithreading?',
  topic: 'python',
  level: 'medium',
  answer: [
    'The **Global Interpreter Lock (GIL)** is a mutex in CPython (the standard interpreter) that allows only one thread to execute Python bytecode at a time. It keeps CPython’s memory management (reference counting) simple and safe.',
    '**Consequences:**\n- **CPU-bound** code (number crunching in pure Python) does not get faster with more threads — threads take turns.\n- **I/O-bound** code (HTTP calls, DB queries, file reads) *does* benefit, because a thread releases the GIL while it waits for I/O.\n- Many C extensions (NumPy, many image and crypto libraries) release the GIL during heavy work, so they can run in parallel.',
    '**Workarounds for CPU-bound work:** `multiprocessing` or `concurrent.futures.ProcessPoolExecutor` (separate processes, each with its own GIL), vectorised NumPy, or moving hot loops into C/Rust/Cython.',
    '- Recent change: Python 3.13 introduced an experimental **free-threaded** build (PEP 703) that can run without the GIL; since Python 3.14 it is officially supported (PEP 779) but still optional, and the default build still has the GIL.\n- Other interpreters differ: Jython has no GIL; PyPy has one.'
  ],
  followups: ['How would you speed up a CPU-heavy Python job on an 8-core machine?', 'When would you choose asyncio over threads?', 'Is a Python list thread-safe?'],
  tags: ['python', 'concurrency'],
  related: ['q-python-async-threads-processes', 'q-os-process-vs-thread'],
  checked: '2026-12',
  sources: [
    { t: 'Glossary: global interpreter lock — Python documentation', u: 'https://docs.python.org/3/glossary.html#term-global-interpreter-lock', k: 'docs' },
    { t: 'PEP 779 – Criteria for supported status for free-threaded Python', u: 'https://peps.python.org/pep-0779/', k: 'docs' },
    { t: 'PEP 703 – Making the Global Interpreter Lock Optional in CPython', u: 'https://peps.python.org/pep-0703/', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-python-generators',
  title: 'What are generators and the yield keyword? How are they different from lists and iterators?',
  topic: 'python',
  level: 'medium',
  answer: [
    'An **iterator** is any object with `__iter__` and `__next__`; `next()` returns the next value or raises `StopIteration`. A **generator** is the easiest way to write one: a function containing `yield`. Calling it returns a generator object; each `next()` runs the body until the next `yield`, then **pauses**, keeping all local state.',
    '**Why use them:** values are produced **lazily**, one at a time, so memory stays constant. Reading a 10 GB log file line by line with a generator uses kilobytes; building a list of all lines would not fit in RAM.',
    '`def read_errors(path):\n    with open(path) as f:\n        for line in f:\n            if "ERROR" in line:\n                yield line`',
    '- **Generator expressions**: `(x * x for x in range(10**9))` — like a list comprehension with parentheses, but lazy.\n- A generator can be consumed only once.\n- `yield from other_gen` delegates to another generator.\n- Generators can build pipelines: read → filter → parse → aggregate, each stage lazy.'
  ],
  followups: ['What is the difference between `return` and `yield`?', 'What does `yield from` do?', 'How would you implement a generator that produces Fibonacci numbers forever?'],
  tags: ['python', 'iterators'],
  related: ['q-python-decorators', 'q-python-context-managers'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Functional Programming HOWTO (generators) — Python documentation', u: 'https://docs.python.org/3/howto/functional.html', k: 'docs', unverified: true },
    { t: 'Glossary: generator — Python documentation', u: 'https://docs.python.org/3/glossary.html#term-generator', k: 'docs' }
  ]
}, {
  id: 'q-python-decorators',
  title: 'What is a decorator in Python? Write a decorator that logs how long a function takes.',
  topic: 'python',
  level: 'medium',
  answer: [
    'A **decorator** is a function that takes a function and returns a new function that adds behaviour around it. `@timed` above `def f()` is just shorthand for `f = timed(f)`. This works because functions are first-class objects and inner functions can capture variables (closures).',
    '`import functools, time\ndef timed(fn):\n    @functools.wraps(fn)\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        try:\n            return fn(*args, **kwargs)\n        finally:\n            print(fn.__name__, time.perf_counter() - start)\n    return wrapper`',
    '- `functools.wraps` copies the original name and docstring onto the wrapper — without it, debugging and frameworks see “wrapper”.\n- `*args, **kwargs` make it work for any signature.\n- **Decorators with arguments** (e.g. `@retry(times=3)`) need one more level: a function that returns a decorator.\n- Real examples: `@functools.lru_cache`, `@property`, `@staticmethod`, Flask’s `@app.route`, FastAPI’s `@app.get`, pytest’s `@pytest.fixture`.'
  ],
  followups: ['Write a @retry(times=3) decorator.', 'In what order are stacked decorators applied?', 'How can a class be used as a decorator?'],
  tags: ['python', 'closures'],
  related: ['q-js-closures', 'q-python-generators'],
  checked: '2026-12',
  sources: [
    { t: 'Glossary: decorator — Python documentation', u: 'https://docs.python.org/3/glossary.html#term-decorator', k: 'docs' },
    { t: 'PEP 318 – Decorators for Functions and Methods', u: 'https://peps.python.org/pep-0318/', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-python-mutable-default',
  title: 'What is wrong with `def add(item, items=[])`? Explain mutable vs immutable types in Python.',
  topic: 'python',
  level: 'easy',
  answer: [
    '**Mutable** objects can change in place: `list`, `dict`, `set`, most user objects. **Immutable** ones cannot: `int`, `float`, `str`, `tuple`, `frozenset`, `bytes`. “Changing” an immutable value actually creates a new object and rebinds the name.',
    '**The bug:** default argument values are evaluated **once**, when the `def` statement runs, not on each call. So every call that relies on the default shares the *same* list: `add(1)` → `[1]`, then `add(2)` → `[1, 2]`.',
    '**Fix:** use `None` as a sentinel: `def add(item, items=None):\n    if items is None:\n        items = []\n    items.append(item)\n    return items`',
    '- Python passes references to objects (“call by object reference”). A function can mutate a list you pass in, but reassigning the parameter inside the function does not affect the caller.\n- Only hashable objects can be dict keys or set members — which is why a tuple of immutable items can be a key and a list cannot.'
  ],
  followups: ['Is a tuple containing a list hashable?', 'Explain “Python is pass-by-object-reference” with an example.'],
  tags: ['python', 'gotchas'],
  related: ['q-python-copy', 'q-python-list-vs-tuple'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Programming FAQ — Python documentation', u: 'https://docs.python.org/3/faq/programming.html', k: 'docs', unverified: true },
    { t: 'Data model — Python documentation', u: 'https://docs.python.org/3/reference/datamodel.html', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-python-list-vs-tuple',
  title: 'List vs tuple vs set vs dict in Python — differences and time complexities.',
  topic: 'python',
  level: 'easy',
  answer: [
    '- **list:** ordered, mutable, allows duplicates. Index O(1), append amortised O(1), `x in list` O(n), insert/delete at the front O(n).\n- **tuple:** ordered, immutable. Slightly smaller and faster to create than lists; hashable if its elements are, so usable as dict keys (e.g. `(lat, lng)`). Good for fixed records and returning multiple values.\n- **set:** unordered collection of unique hashable items backed by a hash table. `x in set` is O(1) average — convert a list to a set before repeated membership checks.\n- **dict:** key → value hash table. Get/set/delete O(1) average. Since Python 3.7, dicts officially preserve insertion order.',
    'Typical interview twist: “remove duplicates but keep order” → `list(dict.fromkeys(items))`.',
    '- Use `collections.deque` for fast appends/pops at both ends, `collections.Counter` for counting, `defaultdict` to avoid key checks, and `heapq` for priority queues.'
  ],
  followups: ['How would you remove duplicates from a list while preserving order?', 'Why can’t a list be a dictionary key?', 'When would you use a deque?'],
  tags: ['python', 'data-structures'],
  related: ['q-python-mutable-default', 'q-big-o-basics'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Built-in Types — Python documentation', u: 'https://docs.python.org/3/library/stdtypes.html', k: 'docs', unverified: true },
    { t: 'collections — Container datatypes — Python documentation', u: 'https://docs.python.org/3/library/collections.html', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-python-copy',
  title: 'Shallow copy vs deep copy in Python — and what does `b = a` do?',
  topic: 'python',
  level: 'easy',
  answer: [
    '- `b = a` copies nothing: both names point to the **same** object.\n- **Shallow copy** (`a.copy()`, `list(a)`, `a[:]`, `copy.copy(a)`): a new outer container whose elements are the **same** inner objects.\n- **Deep copy** (`copy.deepcopy(a)`): recursively copies inner objects too, so nothing is shared.',
    'Example: `a = [[1, 2], [3]]`, `b = a.copy()`, `b[0].append(9)` → `a` is now `[[1, 2, 9], [3]]` because the inner list is shared. With `deepcopy`, `a` would be unchanged.',
    '- Classic trap: `grid = [[0] * 3] * 3` creates three references to one row; changing `grid[0][0]` changes every row. Use `[[0] * 3 for _ in range(3)]`.\n- `deepcopy` handles cycles using a memo dict, but can be slow on large structures.'
  ],
  followups: ['Why does `[[0]*3]*3` behave strangely?', 'How do you customise copying for your own class?'],
  tags: ['python'],
  related: ['q-python-mutable-default', 'q-python-is-vs-eq'],
  checked: '2026-12',
  sources: [
    { t: 'copy — Shallow and deep copy operations — Python documentation', u: 'https://docs.python.org/3/library/copy.html', k: 'docs' }
  ]
}, {
  id: 'q-python-is-vs-eq',
  title: 'What is the difference between `is` and `==` in Python?',
  topic: 'python',
  level: 'easy',
  answer: [
    '`==` compares **values** by calling `__eq__`. `is` compares **identity** — whether both names refer to the very same object (same `id()`).',
    'Example: `a = [1, 2]; b = [1, 2]` → `a == b` is True, `a is b` is False.',
    '- Use `is` only for singletons: `x is None`, `x is True` (rare), or sentinel objects.\n- Surprise behaviour: CPython caches small integers (−5 to 256) and interns some strings, so `a is b` may be True for small numbers and False for large ones — an implementation detail you must never rely on.\n- `x == None` works but can be fooled by a custom `__eq__`; PEP 8 recommends `is None`.'
  ],
  followups: ['Why does `256 is 256` behave differently from `257 is 257` in some cases?', 'What does id() return?'],
  tags: ['python', 'gotchas'],
  related: ['q-python-copy', 'q-js-equality'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Expressions (comparisons) — Python documentation', u: 'https://docs.python.org/3/reference/expressions.html', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-python-args-kwargs',
  title: 'What are *args and **kwargs? Explain list comprehensions and lambda in Python.',
  topic: 'python',
  level: 'easy',
  answer: [
    '- `*args` collects extra **positional** arguments into a tuple.\n- `**kwargs` collects extra **keyword** arguments into a dict.\n- At a call site, `*` and `**` do the opposite — unpack: `f(*nums, **options)`.\n- Since Python 3.8, `/` marks positional-only parameters and a bare `*` marks keyword-only ones: `def f(a, /, b, *, c)`.',
    '**List comprehension:** `[x * x for x in nums if x % 2 == 0]` — concise and usually faster than an explicit loop with `append`. Dict and set comprehensions work the same way: `{u.id: u for u in users}`.',
    '**lambda:** a small anonymous single-expression function, mostly used as a key: `sorted(users, key=lambda u: (u.city, -u.age))`. For anything longer than one expression, write a named `def`.'
  ],
  followups: ['What is the order of parameters in a function signature?', 'When is a generator expression better than a list comprehension?'],
  tags: ['python', 'functions'],
  related: ['q-python-decorators'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'More Control Flow Tools (defining functions) — Python tutorial', u: 'https://docs.python.org/3/tutorial/controlflow.html', k: 'docs', unverified: true },
    { t: 'Data Structures (list comprehensions) — Python tutorial', u: 'https://docs.python.org/3/tutorial/datastructures.html', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-python-async-threads-processes',
  title: 'asyncio vs threading vs multiprocessing in Python — when would you use each?',
  topic: 'python',
  level: 'hard',
  answer: [
    '- **asyncio:** a single thread runs an **event loop** that switches between coroutines at `await` points. Best for very many concurrent I/O tasks (thousands of HTTP calls, websockets) with low overhead. Requires async-aware libraries (`aiohttp`, `httpx`, `asyncpg`); one blocking call freezes the whole loop.\n- **threading:** OS threads; good for a moderate amount of blocking I/O, especially with libraries that are not async. The GIL prevents CPU parallelism for pure Python code.\n- **multiprocessing:** separate processes with separate memory and GILs; true parallelism for CPU-bound work. Costs: process start-up and data must be pickled to pass between processes.',
    '`concurrent.futures` offers a common interface: `ThreadPoolExecutor` and `ProcessPoolExecutor`. From async code, `asyncio.to_thread()` or `loop.run_in_executor()` runs blocking calls without freezing the loop.',
    'Example decision: fetching 10,000 product pages → asyncio; resizing 10,000 images → a process pool; calling a legacy blocking SDK 50 times in parallel → a thread pool.'
  ],
  followups: ['What happens if you call `time.sleep` inside an async function?', 'How does `asyncio.gather` handle exceptions?', 'How do FastAPI and Django handle async views?'],
  tags: ['python', 'concurrency', 'async'],
  related: ['q-python-gil', 'q-js-event-loop'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'asyncio — Asynchronous I/O — Python documentation', u: 'https://docs.python.org/3/library/asyncio.html', k: 'docs', unverified: true },
    { t: 'multiprocessing — Process-based parallelism — Python documentation', u: 'https://docs.python.org/3/library/multiprocessing.html', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-python-context-managers',
  title: 'What is a context manager (`with` statement)? How do you write one?',
  topic: 'python',
  level: 'medium',
  answer: [
    'A **context manager** sets something up and guarantees cleanup, even if an exception occurs. `with open("a.txt") as f:` closes the file automatically when the block ends — no forgotten `close()`.',
    '**Two ways to write one:**\n- A class with `__enter__` (returns the resource) and `__exit__(exc_type, exc, tb)` (cleans up; returning True would suppress the exception — rarely what you want).\n- A generator with `@contextlib.contextmanager`: code before `yield` is setup, code after is cleanup — put the cleanup in `finally`.',
    'Uses: files, DB transactions (commit or roll back), locks (`with lock:`), temporary directories, timing blocks, and patching in tests (`with mock.patch(...)`).',
    '- Async version: `async with` and `__aenter__` / `__aexit__`.\n- `contextlib.ExitStack` manages a variable number of context managers.'
  ],
  followups: ['Write a context manager that times a block of code.', 'What happens if __exit__ returns True?'],
  tags: ['python'],
  related: ['q-python-generators', 'q-java-final-finally-finalize'],
  checked: '2026-12',
  sources: [
    { t: 'contextlib — Utilities for with-statement contexts — Python documentation', u: 'https://docs.python.org/3/library/contextlib.html', k: 'docs' },
    { t: 'Data model: With Statement Context Managers — Python documentation', u: 'https://docs.python.org/3/reference/datamodel.html#context-managers', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-js-event-loop',
  title: 'Explain the JavaScript event loop. What is the output order of setTimeout, a Promise and console.log?',
  topic: 'javascript',
  level: 'medium',
  answer: [
    'JavaScript runs your code on a **single thread** with one **call stack**. Slow work (timers, network, file I/O) is handed to the browser or Node.js runtime; when it finishes, a callback is queued. The **event loop** takes queued callbacks and runs them only when the call stack is empty.',
    'There are two main queues:\n- **Microtasks:** promise callbacks (`.then`, code after `await`), `queueMicrotask`. The *entire* microtask queue is drained after each task.\n- **Tasks (macrotasks):** `setTimeout`, `setInterval`, I/O callbacks, UI events.',
    '**Classic puzzle:** `console.log(1); setTimeout(() => console.log(2), 0); Promise.resolve().then(() => console.log(3)); console.log(4);` prints **1, 4, 3, 2** — synchronous code first, then microtasks, then the timer task.',
    '- `setTimeout(fn, 0)` means “at least 0 ms”, not “immediately”.\n- A long synchronous loop blocks everything, including clicks and rendering — split work into chunks or move it to a Web Worker.\n- Node.js has extra phases (timers, poll, check for `setImmediate`) and `process.nextTick`, which runs before promise microtasks.'
  ],
  followups: ['Where does process.nextTick run relative to promises?', 'Why can an infinite chain of microtasks freeze the page?', 'How does async/await relate to the microtask queue?'],
  tags: ['javascript', 'event-loop', 'async'],
  related: ['q-js-promises-async-await', 'q-node-single-thread'],
  checked: '2026-12',
  sources: [
    { t: 'Using microtasks in JavaScript with queueMicrotask() — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide', k: 'docs' },
    { t: 'HTML Standard — Event loops', u: 'https://html.spec.whatwg.org/multipage/webappapis.html#event-loops', k: 'reference', unverified: true }
  ]
}, {
  id: 'q-js-closures',
  title: 'What is a closure in JavaScript? Explain the classic `var` in a loop with setTimeout problem.',
  topic: 'javascript',
  level: 'medium',
  answer: [
    'A **closure** is a function together with the variables from the scope where it was created. The inner function keeps access to those variables even after the outer function has returned.',
    'Example — a private counter: `function makeCounter() { let count = 0; return () => ++count; }` — each counter has its own `count` that nothing else can touch.',
    '**Loop puzzle:** `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);` prints **3, 3, 3**. `var` is function-scoped, so all three callbacks close over the *same* `i`, which is 3 when they run. Changing to `let` prints 0, 1, 2 because `let` creates a new binding per iteration. (The old fix was an IIFE that captured `i` as a parameter.)',
    '- Uses: data privacy and module patterns, function factories, memoization, debounce/throttle, React hooks.\n- Pitfall: closures keep referenced objects alive, so a long-lived closure holding a big object can cause memory leaks; “stale closures” in React hooks read old state.'
  ],
  followups: ['Implement a `once(fn)` function.', 'What is a stale closure in React?', 'How do closures enable memoization?'],
  tags: ['javascript', 'closures', 'scope'],
  related: ['q-js-var-let-const', 'q-js-debounce-throttle', 'q-python-decorators'],
  checked: '2026-12',
  sources: [
    { t: 'Closures — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures', k: 'docs' }
  ]
}, {
  id: 'q-js-promises-async-await',
  title: 'What are Promises? How does async/await work, and how do you handle errors?',
  topic: 'javascript',
  level: 'medium',
  answer: [
    'A **Promise** represents a value that will be available later. It is **pending**, then settles once as either **fulfilled** (with a value) or **rejected** (with a reason). You react with `.then(onFulfilled)`, `.catch(onRejected)` and `.finally()`. Each `.then` returns a new promise, so steps chain flatly instead of nesting callbacks (“callback hell”).',
    '**async/await** is syntax on top of promises: an `async` function always returns a promise; `await p` pauses that function (not the whole thread) until `p` settles, then continues as a microtask. Error handling uses ordinary `try/catch`.',
    '**Common mistakes:**\n- Awaiting independent calls one after another — `await a(); await b();` takes the sum of both times. Start both first: `const [x, y] = await Promise.all([a(), b()]);`\n- Forgetting `return` inside `.then`, which breaks the chain.\n- Unhandled rejections — Node.js terminates the process on them by default in recent versions.\n- Using `await` inside `forEach` — it does not wait; use `for...of` or `Promise.all(items.map(...))`.'
  ],
  followups: ['Implement Promise.all yourself.', 'How would you add a timeout to a fetch call?', 'Run at most 5 async tasks at a time.'],
  tags: ['javascript', 'async', 'promises'],
  related: ['q-js-event-loop', 'q-js-promise-combinators', 'q-java-completablefuture'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Promise — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise', k: 'docs', unverified: true },
    { t: 'async function — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-js-promise-combinators',
  title: 'Promise.all vs Promise.allSettled vs Promise.race vs Promise.any — what is the difference?',
  topic: 'javascript',
  level: 'medium',
  answer: [
    '- **Promise.all(list):** fulfils with an array of all results (in input order) when every promise fulfils; rejects as soon as **any** rejects. Use when you need everything (e.g. user + permissions + settings).\n- **Promise.allSettled(list):** waits for all to settle and returns `{status, value | reason}` for each; never rejects. Use for best-effort batches (send 50 notifications and report which failed).\n- **Promise.race(list):** settles like the **first** promise to settle, success or failure. Classic use: a timeout — race a fetch against a promise that rejects after 3 seconds.\n- **Promise.any(list):** fulfils with the first **fulfilled** promise; rejects with an `AggregateError` only if all reject. Use for hitting redundant mirrors/CDNs.',
    'Note: `Promise.all` does not cancel the other operations when one fails — they keep running. For real cancellation of `fetch`, use an `AbortController`.'
  ],
  followups: ['Implement Promise.allSettled using Promise.all.', 'How do you cancel a fetch request?'],
  tags: ['javascript', 'promises'],
  related: ['q-js-promises-async-await'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Promise.all() — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all', k: 'docs', unverified: true },
    { t: 'Promise.allSettled() — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-js-this',
  title: 'How does `this` work in JavaScript? How do arrow functions change it?',
  topic: 'javascript',
  level: 'medium',
  answer: [
    'For normal functions, `this` is decided by **how the function is called**, not where it is defined:\n- `obj.method()` → `this` is `obj`.\n- Plain call `fn()` → `undefined` in strict mode (and in modules/classes); the global object in sloppy mode.\n- `new Fn()` → the newly created object.\n- `fn.call(x)`, `fn.apply(x)`, `fn.bind(x)` → explicitly `x`.\n- DOM event handler (`function` form) → the element.',
    '**Arrow functions** have no `this` of their own; they use `this` from the surrounding scope (lexical `this`). That is why they are handy for callbacks inside methods, and why they are a bad choice for object methods that need `this`.',
    '**Classic bug:** `const f = user.greet; f();` loses `this`, because it is now a plain call. Passing `user.greet` as a callback (e.g. to `setTimeout`) has the same problem. Fix with `user.greet.bind(user)` or an arrow wrapper `() => user.greet()`.'
  ],
  followups: ['What is the difference between call, apply and bind?', 'Why did React class components bind handlers in the constructor?'],
  tags: ['javascript', 'this'],
  related: ['q-js-call-apply-bind', 'q-js-prototypes'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'this — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this', k: 'docs', unverified: true },
    { t: 'Arrow function expressions — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-js-call-apply-bind',
  title: 'Explain call, apply and bind. Write a polyfill for bind.',
  topic: 'javascript',
  level: 'medium',
  answer: [
    '- `fn.call(thisArg, a, b)` — calls immediately with an explicit `this` and arguments listed one by one.\n- `fn.apply(thisArg, [a, b])` — same, but arguments as an array (memory aid: **a**pply = **a**rray).\n- `fn.bind(thisArg, a)` — does **not** call; returns a new function with `this` (and optionally leading arguments) fixed. Useful for callbacks and partial application.',
    '**Polyfill sketch:** `Function.prototype.myBind = function (ctx, ...preset) { const fn = this; return function (...later) { return fn.apply(ctx, [...preset, ...later]); }; };`',
    '- A complete polyfill also handles being called with `new` (then `this` should be the new object, not `ctx`).\n- A bound function cannot be re-bound — later `bind` calls cannot change its `this`.\n- Arrow functions ignore the `thisArg` of call/apply/bind.'
  ],
  followups: ['Write polyfills for Array.prototype.map and reduce.', 'What happens when you call `new` on a bound function?'],
  tags: ['javascript', 'polyfills'],
  related: ['q-js-this'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Function.prototype.bind() — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind', k: 'docs', unverified: true },
    { t: 'Function.prototype.call() — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-js-var-let-const',
  title: 'var vs let vs const — and what is hoisting and the temporal dead zone?',
  topic: 'javascript',
  level: 'easy',
  answer: [
    '- **var:** function-scoped (ignores `{}` blocks), can be redeclared, hoisted and initialised to `undefined`.\n- **let:** block-scoped, cannot be redeclared in the same scope, can be reassigned.\n- **const:** block-scoped, must be initialised, cannot be reassigned — but the object it points to can still be mutated (`const arr = []; arr.push(1)` is fine). Use `Object.freeze` for shallow immutability.',
    '**Hoisting:** declarations are processed before code runs. `var` variables exist from the top of the function with value `undefined`; function declarations are hoisted completely, so you can call them before they appear.',
    '**Temporal dead zone (TDZ):** `let`/`const` are hoisted too, but accessing them before their declaration line throws a `ReferenceError`. The zone between the start of the block and the declaration is the TDZ.',
    'Good practice: default to `const`, use `let` when you must reassign, avoid `var`.'
  ],
  followups: ['What does `console.log(x); var x = 5;` print? What about with let?', 'Are function expressions hoisted?'],
  tags: ['javascript', 'scope'],
  related: ['q-js-closures'],
  checked: '2026-12',
  sources: [
    { t: 'Hoisting — MDN Glossary', u: 'https://developer.mozilla.org/en-US/docs/Glossary/Hoisting', k: 'docs', unverified: true },
    { t: 'let — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let', k: 'docs' }
  ]
}, {
  id: 'q-js-equality',
  title: '== vs === in JavaScript. Why is `[] == false` true?',
  topic: 'javascript',
  level: 'easy',
  answer: [
    '`===` (**strict equality**) compares without type conversion: different types are always unequal. `==` (**loose equality**) first converts operands to a common type using coercion rules, which leads to surprises.',
    '`[] == false`: `false` becomes `0`; the array becomes a primitive via `toString()` → `""`, and `""` becomes `0`; `0 == 0` → true. Other examples: `"" == 0` is true, `"0" == false` is true, `null == undefined` is true, but `null == 0` is false.',
    '- Use `===` everywhere. The one common idiom with `==` is `x == null`, which matches both `null` and `undefined`.\n- `NaN` is not equal to anything, including itself — use `Number.isNaN(x)`.\n- `Object.is(a, b)` is like `===` but treats `NaN` as equal to `NaN` and distinguishes `+0` from `-0`.\n- Objects and arrays are compared by **reference**: `[1] === [1]` is false.'
  ],
  followups: ['How do you deep-compare two objects?', 'What is the output of `typeof null`?'],
  tags: ['javascript', 'gotchas'],
  related: ['q-python-is-vs-eq'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Equality comparisons and sameness — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-js-prototypes',
  title: 'How does prototypal inheritance work in JavaScript? How do ES6 classes relate to it?',
  topic: 'javascript',
  level: 'medium',
  answer: [
    'Every JavaScript object has an internal link to another object, its **prototype**. When you read a property that the object does not have, the engine looks it up the **prototype chain** until it finds it or reaches `null`.',
    'Functions have a `prototype` property; objects created with `new Fn()` get `Fn.prototype` as their prototype. That is where shared methods live — one copy for all instances. `Object.create(proto)` creates an object with an explicit prototype.',
    '**ES6 classes** are mostly syntax over the same mechanism: methods defined in a `class` body go on `ClassName.prototype`, and `extends` links one prototype to another. Classes add conveniences such as `super`, private `#fields` and strict mode, and a class cannot be called without `new`.',
    '- `obj.hasOwnProperty("x")` (or `Object.hasOwn(obj, "x")`) checks the object itself, not the chain.\n- Avoid modifying built-in prototypes like `Array.prototype` in application code (polyfills are the exception).'
  ],
  followups: ['What is the difference between __proto__ and prototype?', 'Implement inheritance without the class keyword.'],
  tags: ['javascript', 'oop'],
  related: ['q-js-this', 'q-oop-four-pillars'],
  checked: '2026-12',
  sources: [
    { t: 'Inheritance and the prototype chain — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain', k: 'docs' }
  ]
}, {
  id: 'q-js-debounce-throttle',
  title: 'What are debouncing and throttling? Implement a debounce function for a search box.',
  topic: 'javascript',
  level: 'medium',
  answer: [
    '- **Debounce:** run the function only after events have **stopped** for a given time. Search-as-you-type: call the API 300 ms after the user stops typing, not on every keystroke.\n- **Throttle:** run the function **at most once** per interval no matter how often events fire. Scroll or resize handlers, “load more” on infinite scroll, rate-limiting button clicks.',
    '**Debounce sketch:** `function debounce(fn, ms) { let t; return function (...args) { clearTimeout(t); t = setTimeout(() => fn.apply(this, args), ms); }; }` — the closure keeps `t` between calls; each new event cancels the pending timer.',
    '**Throttle sketch:** remember the time of the last call (or a “waiting” flag) and ignore calls until the interval has passed.',
    '- Variants: leading-edge vs trailing-edge execution; a `cancel()` method.\n- In React, create the debounced function once (`useMemo`/`useRef`), otherwise every render creates a new timer.\n- For search, also cancel stale requests (AbortController) so an older response does not overwrite a newer one.'
  ],
  followups: ['Implement throttle with leading and trailing options.', 'How do you debounce inside a React component correctly?'],
  tags: ['javascript', 'performance', 'closures'],
  related: ['q-js-closures', 'q-fe-react-hooks'],
  confidence: 'medium',
  checked: '2026-12',
  sources: [
    { t: 'Debounce — MDN Glossary', u: 'https://developer.mozilla.org/en-US/docs/Glossary/Debounce', k: 'docs', unverified: true },
    { t: 'setTimeout() — MDN', u: 'https://developer.mozilla.org/en-US/docs/Web/API/setTimeout', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-node-single-thread',
  title: 'Node.js is single-threaded — so how does it handle thousands of concurrent requests? When is it a bad fit?',
  topic: 'javascript',
  level: 'medium',
  answer: [
    'Your JavaScript runs on one main thread, but Node.js uses **non-blocking I/O**. When a request waits on a database or another API, Node registers a callback and moves on to other requests. The underlying library, **libuv**, uses the operating system’s event notification (epoll on Linux, kqueue on macOS, IOCP on Windows) for network sockets, plus a small **thread pool** (4 threads by default) for things like file system calls, DNS lookups, compression and some crypto.',
    'So one process can keep thousands of connections open cheaply, as long as each request does little CPU work — ideal for APIs, BFFs (backend-for-frontend), real-time chat and streaming.',
    '**Bad fit:** CPU-heavy work (image processing, big JSON transforms, ML inference, heavy encryption loops) blocks the event loop and stalls *every* request. Options: **worker_threads**, a separate service in another language, a job queue, or running multiple processes (cluster mode, PM2, or multiple containers behind a load balancer) to use all cores.',
    '- Avoid sync APIs such as `fs.readFileSync` in request handlers.\n- Monitor event-loop lag to detect blocking.'
  ],
  followups: ['What is the libuv thread pool used for?', 'How would you use all 8 cores of a server with Node.js?', 'process.nextTick vs setImmediate?'],
  tags: ['nodejs', 'event-loop'],
  related: ['q-js-event-loop', 'q-os-process-vs-thread'],
  checked: '2026-12',
  sources: [
    { t: 'Worker threads — Node.js documentation', u: 'https://nodejs.org/api/worker_threads.html', k: 'docs' },
    { t: 'libuv documentation', u: 'https://docs.libuv.org/', k: 'docs' }
  ]
});
