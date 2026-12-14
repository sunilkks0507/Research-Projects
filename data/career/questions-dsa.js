/* data/career/questions-dsa.js — collection: questions (arrays, strings, hashing, linked lists, stacks/queues, binary search, sorting) */
window.SITE.questions.push({
  id: 'q-two-sum',
  title: 'Given an array of integers and a target, return the indices of two numbers that add up to the target (Two Sum).',
  topic: 'dsa',
  confidence: 'medium', checked: '2026-12',
  level: 'easy',
  answer: [
    'Start by stating the brute force: check every pair with two loops — O(n²) time, O(1) extra space. Then improve it.',
    '**Hash map approach (one pass):** walk the array; for each element `x` at index `i`, check whether `target - x` is already in a map of value → index. If yes, return both indices; if not, store `x → i` and continue. This is O(n) time and O(n) space, because each lookup in a hash table takes constant time on average.',
    '**Two-pointer alternative:** if the array is sorted (or you are allowed to sort while remembering original indices), put one pointer at each end; move the left pointer right if the sum is too small and the right pointer left if it is too big. O(n log n) for the sort, O(1) extra for the scan.',
    '- Edge cases: the same element must not be used twice (check the map *before* inserting the current value).\n- Duplicates such as `[3, 3]` with target 6 work naturally with the one-pass map.\n- Clarify whether there is always exactly one answer, and what to return if there is none.'
  ],
  followups: ['How would you return all unique pairs instead of one?', 'Extend it to Three Sum with no duplicate triplets.', 'What if the array is too big to fit in memory?'],
  tags: ['arrays', 'hashing', 'two-pointers'],
  related: ['q-subarray-sum-equals-k', 'q-group-anagrams'],
  sources: [
    { t: 'Hash table — Wikipedia', u: 'https://en.wikipedia.org/wiki/Hash_table', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-kadane-max-subarray',
  title: 'Find the contiguous subarray with the largest sum (Kadane’s algorithm).',
  topic: 'dsa',
  checked: '2026-12',
  level: 'medium',
  answer: [
    'Brute force checks all O(n²) subarrays. Kadane’s algorithm solves it in one pass.',
    '**Idea:** keep `cur` = best sum of a subarray that *ends at the current index*, and `best` = best seen so far. At each element `x`, either extend the previous subarray or start fresh: `cur = max(x, cur + x)`, then `best = max(best, cur)`. Once the running sum becomes negative it can only hurt what comes next, so you drop it.',
    'Complexity: O(n) time, O(1) space. It is a tiny example of dynamic programming — each state depends only on the previous one.',
    '- Edge case: an all-negative array such as `[-3, -1, -2]` — initialise `cur` and `best` with the first element (answer −1), not with 0.\n- To return the subarray itself, remember the start index whenever you restart and the end index whenever `best` improves.'
  ],
  followups: ['Return the start and end indices of the subarray.', 'Solve maximum product subarray.', 'What about the maximum sum in a circular array?'],
  tags: ['arrays', 'dynamic-programming'],
  related: ['q-dp-memo-vs-tabulation'],
  sources: [
    { t: 'Maximum subarray problem — Wikipedia', u: 'https://en.wikipedia.org/wiki/Maximum_subarray_problem', k: 'wiki' }
  ]
}, {
  id: 'q-longest-substring-no-repeat',
  title: 'Find the length of the longest substring without repeating characters.',
  topic: 'dsa',
  confidence: 'medium', checked: '2026-12',
  level: 'medium',
  answer: [
    'This is the classic **sliding window** question: a window `[left, right]` that only ever moves forward, so each character is processed a constant number of times.',
    '**Approach:** move `right` across the string. Keep a map from character → last index seen. When `s[right]` was seen at an index ≥ `left`, jump `left` to that index + 1. Update the answer with `right - left + 1` at each step.',
    'Complexity: O(n) time; O(k) space where k is the alphabet size (for ASCII, a fixed array of 128 works and is faster than a hash map).',
    '- Edge cases: empty string (answer 0), all same characters like `"bbbb"` (answer 1), and the “jump back” bug — never move `left` backwards, which is why you check `lastIndex ≥ left`.\n- Example: `"abcabcbb"` → `"abc"`, length 3.'
  ],
  followups: ['Longest substring with at most K distinct characters.', 'Minimum window substring that contains all characters of another string.', 'How does the solution change for Unicode strings?'],
  tags: ['strings', 'sliding-window', 'hashing'],
  related: ['q-sliding-window-maximum'],
  sources: [
    { t: 'Hash table — Wikipedia', u: 'https://en.wikipedia.org/wiki/Hash_table', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-dutch-national-flag',
  title: 'Sort an array of 0s, 1s and 2s in one pass without using a sorting function.',
  topic: 'dsa',
  checked: '2026-12',
  level: 'medium',
  answer: [
    'A counting solution (count 0s, 1s, 2s and rewrite) is O(n) but takes two passes. Interviewers usually want **Dijkstra’s Dutch National Flag** algorithm with three pointers.',
    '**Approach:** `low` marks where the next 0 goes, `high` where the next 2 goes and `mid` scans. If `a[mid]` is 0, swap with `a[low]` and advance both; if 1, just advance `mid`; if 2, swap with `a[high]` and decrement `high` — but do *not* advance `mid`, because the swapped-in value has not been examined yet.',
    'Complexity: O(n) time, O(1) space, single pass.',
    '- Edge cases: empty array, all elements equal, and arrays already sorted.\n- The same partitioning idea powers three-way quicksort, which handles many duplicate keys well.'
  ],
  followups: ['Why must `mid` not move after swapping with `high`?', 'How does three-way partitioning help quicksort with many duplicates?'],
  tags: ['arrays', 'two-pointers', 'sorting'],
  related: ['q-quicksort-vs-mergesort'],
  sources: [
    { t: 'Dutch national flag problem — Wikipedia', u: 'https://en.wikipedia.org/wiki/Dutch_national_flag_problem', k: 'wiki' }
  ]
}, {
  id: 'q-trapping-rain-water',
  title: 'Given bar heights, compute how much rain water can be trapped between them.',
  topic: 'dsa',
  confidence: 'medium', checked: '2026-12',
  level: 'hard',
  answer: [
    '**Key fact:** water above bar `i` = `min(maxLeft[i], maxRight[i]) - height[i]` (never negative). Everything else is about computing those maxima efficiently.',
    '**Prefix/suffix arrays:** precompute the running maximum from the left and from the right — O(n) time, O(n) space.',
    '**Two pointers (optimal):** keep `left`, `right`, `leftMax`, `rightMax`. Move the side with the smaller height: if `height[left] < height[right]`, the water at `left` is limited by `leftMax` (the right side is guaranteed to be at least as tall), so add `leftMax - height[left]` and move inward. Symmetric for the right. O(n) time, O(1) space.',
    '- Edge cases: fewer than 3 bars traps nothing; strictly increasing or decreasing heights trap nothing.\n- A monotonic-stack solution also works and is worth mentioning.'
  ],
  followups: ['Solve it with a monotonic stack.', 'What about the 2-D version (trapping water on a height map)?'],
  tags: ['arrays', 'two-pointers', 'prefix-sum'],
  related: ['q-next-greater-element'],
  sources: [
    { t: 'Prefix sum — Wikipedia', u: 'https://en.wikipedia.org/wiki/Prefix_sum', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-merge-intervals',
  title: 'Merge all overlapping intervals, e.g. [[1,3],[2,6],[8,10]] → [[1,6],[8,10]].',
  topic: 'dsa',
  checked: '2026-12',
  level: 'medium',
  answer: [
    '**Approach:** sort the intervals by start time. Walk through them keeping the last merged interval: if the next interval’s start ≤ the current end, extend the end to `max(end, next.end)`; otherwise push the current one and start a new one.',
    'Complexity: O(n log n) for the sort plus O(n) for the scan; O(n) for the output.',
    '- Edge cases: touching intervals like `[1,4]` and `[4,5]` — clarify whether they merge (usually yes).\n- An interval fully inside another, e.g. `[1,10]` and `[2,3]` — that is why you take the `max` of ends rather than the next end.\n- Empty input or a single interval.',
    'Real-world flavour: merging calendar busy slots to find free meeting times, or combining overlapping IP ranges.'
  ],
  followups: ['Insert a new interval into an already sorted, non-overlapping list.', 'Find the minimum number of meeting rooms required.', 'Find free time common to several people’s calendars.'],
  tags: ['arrays', 'sorting', 'intervals'],
  related: ['q-quicksort-vs-mergesort', 'q-kth-largest-element'],
  sources: [
    { t: 'Sorting algorithm — Wikipedia', u: 'https://en.wikipedia.org/wiki/Sorting_algorithm', k: 'wiki' }
  ]
}, {
  id: 'q-group-anagrams',
  title: 'Check if two strings are anagrams, then group a list of words into anagram groups.',
  topic: 'dsa',
  confidence: 'medium', checked: '2026-12',
  level: 'easy',
  answer: [
    '**Two strings:** they are anagrams if they have the same character counts. Use a 26-length count array for lowercase English: increment for one string, decrement for the other, and check that everything is zero. O(n) time, O(1) space. Sorting both strings and comparing also works in O(n log n).',
    '**Grouping:** build a hash map whose key is a canonical form of each word — either the sorted word (`"eat"` → `"aet"`) or the 26 counts joined into a string — and whose value is the list of words. O(n · k log k) with sorting, O(n · k) with count keys, where k is the word length.',
    '- Edge cases: different lengths (return false early), upper/lower case and spaces (clarify), Unicode letters (use a map instead of a fixed array).'
  ],
  followups: ['Find all start indices of anagrams of p inside s (sliding window).', 'Why might a count-based key be faster than a sorted key?'],
  tags: ['strings', 'hashing'],
  related: ['q-two-sum', 'q-longest-substring-no-repeat'],
  sources: [
    { t: 'Anagram — Wikipedia', u: 'https://en.wikipedia.org/wiki/Anagram', k: 'wiki', unverified: true },
    { t: 'Hash table — Wikipedia', u: 'https://en.wikipedia.org/wiki/Hash_table', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-subarray-sum-equals-k',
  title: 'Count the subarrays whose sum equals K (array may contain negative numbers).',
  topic: 'dsa',
  confidence: 'medium', checked: '2026-12',
  level: 'medium',
  answer: [
    'A sliding window does **not** work here because negative numbers break the “grow/shrink” logic. Use **prefix sums with a hash map**.',
    '**Idea:** if `prefix[j] - prefix[i] = K`, the subarray `(i, j]` sums to K. As you scan, keep a running sum `s` and a map from prefix-sum value → how many times it has occurred. At each index add `count[s - K]` to the answer, then increment `count[s]`. Seed the map with `{0: 1}` so that subarrays starting at index 0 are counted.',
    'Complexity: O(n) time, O(n) space.',
    '- Edge cases: forgetting the `{0: 1}` seed (misses prefixes that equal K exactly); K = 0 with runs of zeros (many overlapping answers — the count map handles it).\n- If all numbers are positive, a two-pointer sliding window gives O(1) space.'
  ],
  followups: ['Return the longest subarray with sum K.', 'Count subarrays whose sum is divisible by K.', 'Why does the sliding window fail with negative numbers?'],
  tags: ['arrays', 'prefix-sum', 'hashing'],
  related: ['q-two-sum'],
  sources: [
    { t: 'Prefix sum — Wikipedia', u: 'https://en.wikipedia.org/wiki/Prefix_sum', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-reverse-linked-list',
  title: 'Reverse a singly linked list — iteratively and recursively.',
  topic: 'dsa',
  confidence: 'medium', checked: '2026-12',
  level: 'easy',
  answer: [
    '**Iterative (preferred):** keep three references — `prev = null`, `curr = head`, and `next`. In a loop: save `next = curr.next`, point `curr.next = prev`, then move `prev = curr` and `curr = next`. When `curr` is null, `prev` is the new head. O(n) time, O(1) space.',
    '**Recursive:** reverse the rest of the list starting at `head.next`, then make `head.next.next = head` and `head.next = null`; return the new head from the deepest call. O(n) time but O(n) call-stack space, which can overflow for very long lists.',
    '- Edge cases: empty list and single node (return as is).\n- Draw the three pointers on paper while explaining — interviewers look for clean pointer handling without losing the rest of the list.'
  ],
  followups: ['Reverse the list in groups of K nodes.', 'Reverse only the part between positions m and n.', 'Check whether a linked list is a palindrome in O(1) space.'],
  tags: ['linked-list'],
  related: ['q-detect-cycle-linked-list', 'q-lru-cache'],
  sources: [
    { t: 'Linked list — Wikipedia', u: 'https://en.wikipedia.org/wiki/Linked_list', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-detect-cycle-linked-list',
  title: 'Detect a cycle in a linked list and find the node where the cycle starts.',
  topic: 'dsa',
  checked: '2026-12',
  level: 'medium',
  answer: [
    'A hash set of visited nodes works in O(n) time and O(n) space. The expected answer is **Floyd’s tortoise-and-hare** algorithm in O(1) space.',
    '**Detect:** move `slow` one step and `fast` two steps. If there is a cycle, they must meet inside it; if `fast` reaches null, there is no cycle.',
    '**Find the start:** after they meet, reset one pointer to `head` and move both one step at a time; they meet again exactly at the start of the cycle. (Reason: the distance from head to the cycle start equals the distance from the meeting point to the cycle start, modulo the cycle length.)',
    'Complexity: O(n) time, O(1) space.',
    '- Edge cases: empty list, single node pointing to itself, and checking `fast` and `fast.next` for null before moving.'
  ],
  followups: ['Find the length of the cycle.', 'Find the duplicate number in an array of n+1 integers in the range 1..n using the same idea.', 'Find the intersection point of two linked lists.'],
  tags: ['linked-list', 'two-pointers'],
  related: ['q-reverse-linked-list'],
  sources: [
    { t: 'Cycle detection — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cycle_detection', k: 'wiki' }
  ]
}, {
  id: 'q-lru-cache',
  title: 'Design and implement an LRU (Least Recently Used) cache with O(1) get and put.',
  topic: 'dsa',
  checked: '2026-12',
  level: 'medium',
  answer: [
    'An LRU cache holds at most `capacity` keys; when full, it evicts the key that was used least recently. Both `get` and `put` must be O(1).',
    '**Data structures:** a **hash map** from key → node, plus a **doubly linked list** ordered by recency (most recent at the head). The map gives O(1) lookup; the doubly linked list allows O(1) removal of any node and O(1) insertion at the head.',
    '- `get(key)`: if missing return −1; else move the node to the head and return its value.\n- `put(key, value)`: if present, update and move to head; else create a node at the head and, if size exceeds capacity, remove the tail node and delete its key from the map.',
    'Use dummy head and tail sentinel nodes to avoid null checks. In Java you can mention `LinkedHashMap` with `accessOrder = true` and an overridden `removeEldestEntry`; in Python, `collections.OrderedDict` with `move_to_end` — but implement it by hand if asked.',
    '- Edge cases: capacity 0 or 1, updating an existing key (must not grow size), thread safety (add a lock or use segment locking).'
  ],
  followups: ['How would you make it thread-safe?', 'Design an LFU cache.', 'How do Redis and Memcached approximate LRU at scale?'],
  tags: ['linked-list', 'hashing', 'design'],
  related: ['q-reverse-linked-list', 'q-java-hashmap-internals'],
  sources: [
    { t: 'Cache replacement policies — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cache_replacement_policies', k: 'wiki' },
    { t: 'LinkedHashMap (Java SE 17 API)', u: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/LinkedHashMap.html', k: 'docs', unverified: true }
  ]
}, {
  id: 'q-valid-parentheses',
  title: 'Check whether a string of brackets like "{[()]}" is balanced.',
  topic: 'dsa',
  confidence: 'medium', checked: '2026-12',
  level: 'easy',
  answer: [
    '**Approach:** use a stack. Push every opening bracket. For a closing bracket, the stack must be non-empty and its top must be the matching opener; pop it. At the end the stack must be empty.',
    'Complexity: O(n) time, O(n) space in the worst case (all openers).',
    '- Edge cases: empty string (balanced), a closing bracket first like `")("`, leftover openers like `"(("`, and odd length (can return false immediately).\n- A map from closer → opener keeps the code short.',
    'Why a stack: brackets close in **last-in, first-out** order — the most recently opened must be closed first, which is exactly what a stack models. Compilers use the same idea when parsing nested expressions.'
  ],
  followups: ['Find the length of the longest valid parentheses substring.', 'Generate all balanced strings of n pairs.', 'Minimum insertions to make a string balanced.'],
  tags: ['stack', 'strings'],
  related: ['q-next-greater-element', 'q-queue-using-stacks'],
  sources: [
    { t: 'Stack (abstract data type) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Stack_(abstract_data_type)', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-next-greater-element',
  title: 'For each element of an array, find the next greater element to its right (monotonic stack).',
  topic: 'dsa',
  confidence: 'medium', checked: '2026-12',
  level: 'medium',
  answer: [
    'Brute force scans right for each element — O(n²). A **monotonic stack** solves it in O(n).',
    '**Approach:** iterate from left to right and keep a stack of *indices* whose answer is not yet known; their values are decreasing from bottom to top. For each new element `x`, pop while the top’s value is smaller than `x` — `x` is the next greater element for every popped index. Then push the current index. Anything left in the stack at the end gets −1.',
    'Each index is pushed and popped at most once, so the total work is O(n) time and O(n) space.',
    '- Variants: previous greater/smaller element, “stock span” (popular in Indian interviews), daily temperatures, and largest rectangle in a histogram all use the same pattern.\n- For a circular array, loop over 2n indices using `i % n`.'
  ],
  followups: ['Solve the stock span problem.', 'Find the largest rectangle in a histogram.', 'Handle a circular array.'],
  tags: ['stack', 'arrays', 'monotonic-stack'],
  related: ['q-valid-parentheses', 'q-trapping-rain-water'],
  sources: [
    { t: 'Stack (abstract data type) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Stack_(abstract_data_type)', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-queue-using-stacks',
  title: 'Implement a queue using two stacks (and a stack using queues).',
  topic: 'dsa',
  confidence: 'medium', checked: '2026-12',
  level: 'easy',
  answer: [
    '**Queue with two stacks:** keep an `in` stack and an `out` stack. `enqueue` pushes onto `in`. `dequeue`/`peek`: if `out` is empty, pop everything from `in` and push onto `out` (this reverses the order), then pop from `out`.',
    'Each element moves from `in` to `out` at most once, so although one dequeue can cost O(n), the **amortised** cost per operation is O(1). Be ready to explain amortised analysis in one line: total work over n operations is O(n).',
    '**Stack with queues:** on push, add the new element to a queue and then rotate the previous elements behind it (dequeue and re-enqueue size−1 times), so the newest is always at the front. Push is O(n), pop is O(1).',
    '- Edge cases: dequeue/pop on an empty structure — decide whether to throw or return a sentinel.'
  ],
  followups: ['What does “amortised O(1)” mean exactly?', 'Implement a min-stack that returns the minimum in O(1).', 'Design a circular queue with a fixed-size array.'],
  tags: ['stack', 'queue', 'amortised'],
  related: ['q-valid-parentheses', 'q-big-o-basics'],
  sources: [
    { t: 'Queue (abstract data type) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Queue_(abstract_data_type)', k: 'wiki' },
    { t: 'Amortized analysis — Wikipedia', u: 'https://en.wikipedia.org/wiki/Amortized_analysis', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-sliding-window-maximum',
  title: 'Find the maximum of every window of size k in an array.',
  topic: 'dsa',
  confidence: 'medium', checked: '2026-12',
  level: 'hard',
  answer: [
    'Brute force is O(n·k). A max-heap gives O(n log n). The optimal answer uses a **deque** (double-ended queue) of indices.',
    '**Approach:** keep indices in the deque so their values are **decreasing** from front to back. For each index `i`: (1) pop from the front if that index has slid out of the window (`≤ i - k`); (2) pop from the back while the back’s value ≤ `a[i]` — those can never be a maximum again; (3) push `i`; (4) once `i ≥ k - 1`, the front holds the window maximum.',
    'Each index enters and leaves the deque once: O(n) time, O(k) space.',
    '- Edge cases: k = 1 (answer is the array), k = n (one answer), duplicates (use ≤ or < consistently).'
  ],
  followups: ['Find the first negative number in every window of size k.', 'Compute the sliding window median.'],
  tags: ['sliding-window', 'deque', 'arrays'],
  related: ['q-longest-substring-no-repeat', 'q-kth-largest-element'],
  sources: [
    { t: 'Double-ended queue — Wikipedia', u: 'https://en.wikipedia.org/wiki/Double-ended_queue', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-binary-search-basics',
  title: 'Implement binary search, and find the first and last position of a target in a sorted array.',
  topic: 'dsa',
  confidence: 'medium', checked: '2026-12',
  level: 'easy',
  answer: [
    '**Binary search** repeatedly halves a sorted search range: compare the middle element with the target and discard the half that cannot contain it. O(log n) time, O(1) space iteratively — about 30 steps for a billion elements.',
    '**Bugs interviewers watch for:** use `mid = lo + (hi - lo) / 2` to avoid integer overflow in Java/C++; be consistent about whether `hi` is inclusive (`while (lo <= hi)`) or exclusive (`while (lo < hi)`); make sure the range always shrinks so the loop terminates.',
    '**First and last occurrence:** run two binary searches. For the first position, when `a[mid] == target` record `mid` and continue searching left (`hi = mid - 1`); for the last, record and continue right. These are the “lower bound” and “upper bound” searches.',
    '- Edge cases: empty array, target smaller or larger than all elements, all elements equal to the target.'
  ],
  followups: ['Count occurrences of a number in a sorted array in O(log n).', 'Find the square root of a number without using a library.', 'Search in a 2-D matrix sorted row-wise and column-wise.'],
  tags: ['binary-search'],
  related: ['q-search-rotated-array', 'q-binary-search-on-answer'],
  sources: [
    { t: 'Binary search — Wikipedia', u: 'https://en.wikipedia.org/wiki/Binary_search_algorithm', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-search-rotated-array',
  title: 'Search for a target in a sorted array that has been rotated at an unknown pivot.',
  topic: 'dsa',
  confidence: 'medium', checked: '2026-12',
  level: 'medium',
  answer: [
    'Example: `[4,5,6,7,0,1,2]`. A modified binary search still runs in O(log n).',
    '**Key observation:** at any `mid`, at least one half — `[lo..mid]` or `[mid..hi]` — is normally sorted. Check which: if `a[lo] ≤ a[mid]`, the left half is sorted. Then test whether the target lies within that sorted half’s range; if yes, search there, otherwise search the other half.',
    'Complexity: O(log n) time, O(1) space.',
    '- Edge cases: no rotation, array of size 1 or 2, target absent.\n- With **duplicates** (e.g. `[1,0,1,1,1]`) you cannot always tell which half is sorted; shrink with `lo++`/`hi--` when `a[lo] == a[mid] == a[hi]`, making the worst case O(n).'
  ],
  followups: ['Find the minimum element (the rotation point).', 'How do duplicates change the complexity?', 'Find a peak element in an unsorted array.'],
  tags: ['binary-search', 'arrays'],
  related: ['q-binary-search-basics'],
  sources: [
    { t: 'Binary search — Wikipedia', u: 'https://en.wikipedia.org/wiki/Binary_search_algorithm', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-binary-search-on-answer',
  title: 'Allocate books / Koko eating bananas: how do you binary search on the answer?',
  topic: 'dsa',
  confidence: 'medium', checked: '2026-12',
  level: 'hard',
  answer: [
    'Many “minimise the maximum” or “find the smallest speed/capacity” problems can be solved by binary searching over the **answer space** instead of the array. Example (book allocation, popular in Indian interviews): split n books, in order, among m students so that the maximum pages any student reads is as small as possible.',
    '**Recipe:** (1) The answer lies between `lo = max(pages)` and `hi = sum(pages)`. (2) Write a greedy `feasible(limit)` that checks whether the books can be split into ≤ m students with no one exceeding `limit` — walk once and start a new student whenever the limit would be crossed. (3) Feasibility is **monotonic** (if a limit works, every bigger limit works), so binary search for the smallest feasible limit.',
    'Complexity: O(n · log(sum)) time, O(1) space.',
    '- Same pattern: Koko eating bananas (minimum eating speed), ship packages within D days, aggressive cows (maximise the minimum distance), painter’s partition.\n- Edge case: more students than books — usually defined as impossible (return −1).'
  ],
  followups: ['Why must the feasibility function be monotonic?', 'Solve aggressive cows (maximise the minimum gap).'],
  tags: ['binary-search', 'greedy'],
  related: ['q-binary-search-basics'],
  sources: [
    { t: 'Binary search — Wikipedia', u: 'https://en.wikipedia.org/wiki/Binary_search_algorithm', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-quicksort-vs-mergesort',
  title: 'Compare quicksort and merge sort. Which would you use and why?',
  topic: 'dsa',
  checked: '2026-12',
  level: 'medium',
  answer: [
    '**Merge sort:** split in halves, sort each recursively, merge. Always O(n log n); **stable** (equal keys keep their order); needs O(n) extra space for arrays. Great for linked lists (no extra space needed) and for external sorting of data larger than memory.',
    '**Quicksort:** pick a pivot, partition into smaller and larger elements, recurse. Average O(n log n), worst case O(n²) when pivots are bad (e.g. already-sorted input with first-element pivot); in-place with O(log n) stack on average; not stable. Usually faster in practice thanks to good cache behaviour. Random or median-of-three pivots make the worst case unlikely.',
    '**What libraries do:** Java’s `Arrays.sort` uses a dual-pivot quicksort for primitives and a merge-sort variant (TimSort) for objects, where stability matters. Python’s `sorted` uses TimSort (CPython 3.11+ uses a refinement called Powersort for merging). C++ `std::sort` is typically introsort — quicksort that switches to heapsort if recursion gets too deep.',
    '- Mention: comparison sorts cannot beat O(n log n) in the worst case; counting/radix sort can be linear when keys are small integers.'
  ],
  followups: ['What is a stable sort and when does it matter?', 'How does introsort avoid quicksort’s worst case?', 'When would you use counting sort?'],
  tags: ['sorting'],
  related: ['q-stable-sort', 'q-dutch-national-flag'],
  sources: [
    { t: 'Quicksort — Wikipedia', u: 'https://en.wikipedia.org/wiki/Quicksort', k: 'wiki', unverified: true },
    { t: 'Merge sort — Wikipedia', u: 'https://en.wikipedia.org/wiki/Merge_sort', k: 'wiki' }
  ]
}, {
  id: 'q-stable-sort',
  title: 'What is a stable sort? Sort employees by department, then by salary within each department.',
  topic: 'dsa',
  checked: '2026-12',
  level: 'easy',
  answer: [
    'A sort is **stable** if elements with equal keys stay in the same relative order as in the input. Merge sort, insertion sort and TimSort are stable; quicksort, heapsort and selection sort (in usual implementations) are not.',
    '**Why it matters:** stability lets you sort by multiple keys in passes — sort by salary first, then stably by department, and within each department employees remain ordered by salary. It also keeps UI lists from “jumping around” when values tie.',
    'In practice, use a **composite comparator** in one pass: in Java, `Comparator.comparing(Employee::getDept).thenComparing(Employee::getSalary)`; in Python, `sorted(emps, key=lambda e: (e.dept, e.salary))`.',
    '- Python’s `list.sort` and Java’s `Collections.sort` / `List.sort` for objects are guaranteed stable; Java’s `Arrays.sort` for primitives is not (it does not need to be — equal ints are indistinguishable).'
  ],
  followups: ['Is heapsort stable? Why not?', 'Sort descending by salary but ascending by name for ties.'],
  tags: ['sorting'],
  related: ['q-quicksort-vs-mergesort', 'q-java-comparable-comparator'],
  sources: [
    { t: 'Sorting algorithm — Wikipedia', u: 'https://en.wikipedia.org/wiki/Sorting_algorithm', k: 'wiki' },
    { t: 'Timsort — Wikipedia', u: 'https://en.wikipedia.org/wiki/Timsort', k: 'wiki' }
  ]
}, {
  id: 'q-missing-number-xor',
  title: 'An array contains n distinct numbers from 0..n with one missing. Find it. What if one number repeats and one is missing?',
  topic: 'dsa',
  confidence: 'medium', checked: '2026-12',
  level: 'easy',
  answer: [
    '**Sum formula:** expected sum is `n(n+1)/2`; subtract the actual sum. O(n) time, O(1) space — but watch for integer overflow in Java/C++ with large n (use `long`).',
    '**XOR trick (no overflow):** XOR all indices 0..n and all array values. Every number that appears in both cancels out (`x ^ x = 0`), leaving the missing number.',
    '**Repeating + missing variant:** either use sum and sum-of-squares equations (two equations, two unknowns), or XOR everything to get `repeat ^ missing`, split numbers into two groups by any set bit of that result, and XOR each group. A third option is index marking — negate `a[abs(x) - 1]` to mark seen values — if modifying the array is allowed.',
    '- Edge cases: missing number is 0 or n; array of size 1.'
  ],
  followups: ['Find two non-repeating numbers in an array where all others repeat twice.', 'Find the first missing positive integer in O(n) time and O(1) space.'],
  tags: ['arrays', 'bit-manipulation'],
  related: ['q-detect-cycle-linked-list'],
  sources: [
    { t: 'Bitwise operation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bitwise_operation', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-majority-element',
  title: 'Find the element that appears more than n/2 times in an array (majority element).',
  topic: 'dsa',
  checked: '2026-12',
  level: 'easy',
  answer: [
    'Simple options: a hash map of counts (O(n) time, O(n) space) or sorting and taking the middle element (O(n log n)).',
    '**Boyer–Moore voting (optimal):** keep a `candidate` and a `count`. For each element: if `count` is 0, make it the candidate; then add 1 if it equals the candidate, else subtract 1. A true majority survives because it cannot be fully cancelled by all other elements combined. O(n) time, O(1) space.',
    '- Edge case: if a majority is not guaranteed, do a second pass to verify that the candidate really appears more than n/2 times.\n- Generalisation: elements appearing more than n/3 times — keep two candidates and two counters.'
  ],
  followups: ['Find all elements that appear more than n/3 times.', 'Why does the voting algorithm work?'],
  tags: ['arrays', 'hashing'],
  related: ['q-two-sum'],
  sources: [
    { t: 'Boyer–Moore majority vote algorithm — Wikipedia', u: 'https://en.wikipedia.org/wiki/Boyer%E2%80%93Moore_majority_vote_algorithm', k: 'wiki' }
  ]
});
