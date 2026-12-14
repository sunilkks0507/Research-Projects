/* data/career/questions-dsa-2.js — collection: questions (trees, heaps, graphs, dynamic programming, tries, complexity) */
window.SITE.questions.push({
  id: 'q-tree-traversals',
  title: 'Explain inorder, preorder, postorder and level-order traversal of a binary tree. Can you do inorder without recursion?',
  topic: 'dsa',
  level: 'easy',
  answer: [
    '- **Preorder** (root, left, right): useful for copying or serialising a tree.\n- **Inorder** (left, root, right): visits a binary search tree in sorted order.\n- **Postorder** (left, right, root): useful for deleting a tree or computing sizes/heights bottom-up.\n- **Level order** (breadth-first): visits level by level using a queue.',
    'All are O(n) time. Recursive depth-first traversals use O(h) stack space, where h is the height — O(log n) for a balanced tree but O(n) for a skewed one. Level order uses O(w) space, where w is the maximum width.',
    '**Iterative inorder:** use an explicit stack. Push nodes while going left; when you cannot go further, pop a node, visit it, then move to its right child and repeat. Interviewers sometimes ask for **Morris traversal**, which achieves O(1) extra space by temporarily threading right pointers of predecessor nodes and then restoring them.',
    '- For level order, process the queue in batches of its current size to know where each level ends (needed for zigzag order, level averages, and left/right views).'
  ],
  followups: ['Print the zigzag (spiral) level order.', 'Print the left view and top view of a binary tree.', 'Build a tree from its inorder and preorder traversals.'],
  tags: ['trees', 'bfs', 'dfs'],
  related: ['q-validate-bst', 'q-tree-height-diameter'],
  checked: '2026-12',
  sources: [
    { t: 'Tree traversal — Wikipedia', u: 'https://en.wikipedia.org/wiki/Tree_traversal', k: 'wiki' }
  ]
}, {
  id: 'q-validate-bst',
  title: 'Check whether a binary tree is a valid binary search tree (BST).',
  topic: 'dsa',
  level: 'medium',
  answer: [
    'In a BST every node’s value is greater than **all** values in its left subtree and smaller than **all** values in its right subtree — not just its direct children. The classic wrong answer only compares a node with its children.',
    '**Approach 1 — range passing:** recurse with an allowed range `(min, max)`. The root gets (−∞, +∞); going left tightens `max` to the node’s value, going right tightens `min`. Return false if any node falls outside its range. Use `long` or nullable bounds so `Integer.MIN_VALUE`/`MAX_VALUE` nodes do not break the check.',
    '**Approach 2 — inorder:** an inorder traversal of a valid BST is strictly increasing; track the previous value and compare.',
    'Both are O(n) time and O(h) space.',
    '- Clarify how duplicates are handled (usually not allowed, or allowed only on one side).'
  ],
  followups: ['Find the kth smallest element in a BST.', 'Two nodes of a BST were swapped by mistake — recover the tree.', 'Convert a sorted array into a height-balanced BST.'],
  tags: ['trees', 'bst'],
  related: ['q-tree-traversals', 'q-lowest-common-ancestor'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Binary search tree — Wikipedia', u: 'https://en.wikipedia.org/wiki/Binary_search_tree', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-lowest-common-ancestor',
  title: 'Find the lowest common ancestor (LCA) of two nodes in a binary tree and in a BST.',
  topic: 'dsa',
  level: 'medium',
  answer: [
    'The LCA of nodes p and q is the deepest node that has both as descendants (a node counts as its own descendant).',
    '**In a BST:** start at the root; if both values are smaller, go left; if both are larger, go right; otherwise the current node is the split point and therefore the LCA. O(h) time, O(1) space iteratively.',
    '**In a general binary tree:** recurse. If the current node is null, p or q, return it. Recurse left and right; if both sides return non-null, the current node is the LCA; otherwise return whichever side is non-null. O(n) time, O(h) space.',
    '- Edge cases: one node is an ancestor of the other (the recursion handles it); one node may not exist in the tree (then you need an extra check or counter).\n- For many LCA queries on a large static tree, mention binary lifting (O(log n) per query after O(n log n) preprocessing).'
  ],
  followups: ['Find the distance between two nodes.', 'What if nodes have parent pointers?', 'Answer many LCA queries quickly.'],
  tags: ['trees', 'bst', 'recursion'],
  related: ['q-validate-bst', 'q-tree-traversals'],
  checked: '2026-12',
  sources: [
    { t: 'Lowest common ancestor — Wikipedia', u: 'https://en.wikipedia.org/wiki/Lowest_common_ancestor', k: 'wiki' }
  ]
}, {
  id: 'q-tree-height-diameter',
  title: 'Find the height and the diameter of a binary tree. Check whether it is height-balanced.',
  topic: 'dsa',
  level: 'easy',
  answer: [
    '**Height:** `height(node) = 1 + max(height(left), height(right))`, with `height(null) = 0` (or −1 if you count edges — state your convention). O(n).',
    '**Diameter** — the longest path between any two nodes (it may not pass through the root). At each node the longest path through it is `height(left) + height(right)` edges. Compute heights bottom-up in a single postorder pass and update a global maximum along the way. Calling a separate height function from every node is O(n²); the single pass is O(n).',
    '**Balanced check:** a tree is height-balanced if at every node the left and right heights differ by at most 1. Again do it in one pass: return −1 from a subtree as a “not balanced” signal and short-circuit.',
    '- Space is O(h) for recursion; for a skewed tree of a million nodes, recursion may overflow the stack — mention an iterative version.'
  ],
  followups: ['Find the maximum path sum between any two nodes.', 'Why is the naive diameter O(n²)?'],
  tags: ['trees', 'recursion'],
  related: ['q-tree-traversals'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Binary tree — Wikipedia', u: 'https://en.wikipedia.org/wiki/Binary_tree', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-kth-largest-element',
  title: 'Find the kth largest element in an unsorted array.',
  topic: 'dsa',
  level: 'medium',
  answer: [
    '- **Sort** and index: O(n log n). Fine as a first answer.\n- **Min-heap of size k:** push each element; if the heap grows beyond k, pop the smallest. At the end the heap’s top is the kth largest. O(n log k) time, O(k) space — the best choice for streams or when k is small.\n- **Quickselect:** partition like quicksort but recurse only into the side that contains index `n - k`. Average O(n), worst case O(n²); a random pivot makes the worst case unlikely. Median-of-medians guarantees O(n) but is rarely coded in interviews.',
    'Which to pick: heap for streaming data or huge n with small k; quickselect for a one-off query on an in-memory array.',
    '- Edge cases: duplicates (kth largest counts duplicates unless told “distinct”), k = 1 or k = n.'
  ],
  followups: ['Find the k closest points to the origin.', 'Find the kth largest in a stream (online).', 'Why is quickselect average O(n)?'],
  tags: ['heap', 'quickselect'],
  related: ['q-top-k-frequent', 'q-median-data-stream', 'q-merge-k-sorted-lists'],
  checked: '2026-12',
  sources: [
    { t: 'Heap (data structure) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Heap_(data_structure)', k: 'wiki' },
    { t: 'Quickselect — Wikipedia', u: 'https://en.wikipedia.org/wiki/Quickselect', k: 'wiki' }
  ]
}, {
  id: 'q-merge-k-sorted-lists',
  title: 'Merge k sorted linked lists (or arrays) into one sorted list.',
  topic: 'dsa',
  level: 'hard',
  answer: [
    'Let N be the total number of elements. Merging lists one by one costs O(N·k).',
    '**Min-heap approach:** put the head of each list into a min-heap keyed by value. Repeatedly pop the smallest node, append it to the result and push its next node (if any). The heap never holds more than k items, so the total is O(N log k) time and O(k) extra space.',
    '**Divide and conquer:** merge lists in pairs (1+2, 3+4, …), then merge the results, like merge sort. Also O(N log k) and needs no heap.',
    '- Edge cases: empty lists inside the input, k = 0, k = 1.\n- Real-world use: external sorting — sort chunks that fit in memory, write them to disk, then k-way merge them; also merging sorted log files from many servers.'
  ],
  followups: ['How would you sort a 100 GB file on a machine with 4 GB RAM?', 'Find the smallest range that includes at least one number from each of k lists.'],
  tags: ['heap', 'linked-list', 'divide-and-conquer'],
  related: ['q-kth-largest-element', 'q-quicksort-vs-mergesort'],
  checked: '2026-12',
  sources: [
    { t: 'K-way merge algorithm — Wikipedia', u: 'https://en.wikipedia.org/wiki/K-way_merge_algorithm', k: 'wiki' },
    { t: 'External sorting — Wikipedia', u: 'https://en.wikipedia.org/wiki/External_sorting', k: 'wiki' }
  ]
}, {
  id: 'q-median-data-stream',
  title: 'Find the running median of a stream of numbers.',
  topic: 'dsa',
  level: 'hard',
  answer: [
    '**Two heaps:** a **max-heap** for the smaller half and a **min-heap** for the larger half. Keep their sizes equal or let the max-heap hold one extra element.',
    '- `add(x)`: push into the max-heap; then move the max-heap’s top to the min-heap (this keeps every low element ≤ every high element); if the min-heap is now bigger, move its top back.\n- `median()`: if sizes differ, it is the max-heap’s top; otherwise the average of both tops.',
    'Complexity: O(log n) per insertion, O(1) per median query, O(n) space.',
    '- Edge cases: even count (average of two middles — watch integer division and overflow), negative numbers, very first element.\n- If values are small integers in a known range, a counting array or a Fenwick tree can also work.'
  ],
  followups: ['Sliding window median of size k.', 'How would you handle deleting arbitrary numbers?', 'What if 99% of numbers are in the range 0–100?'],
  tags: ['heap', 'streams'],
  related: ['q-kth-largest-element'],
  checked: '2026-12',
  sources: [
    { t: 'Heap (data structure) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Heap_(data_structure)', k: 'wiki' },
    { t: 'Median — Wikipedia', u: 'https://en.wikipedia.org/wiki/Median', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-top-k-frequent',
  title: 'Return the k most frequent elements (or words) in an array.',
  topic: 'dsa',
  level: 'medium',
  answer: [
    'Step 1 is always a **frequency map** (hash map value → count), O(n).',
    '**Step 2 options:**\n- Sort the distinct elements by count: O(m log m), where m is the number of distinct values.\n- **Min-heap of size k** keyed by count: O(m log k).\n- **Bucket sort:** create buckets indexed by frequency 0..n, put each value into `bucket[count]`, then walk from the highest bucket down until you have k items. O(n) time.',
    '- For “top k frequent words”, ties are broken alphabetically, so the heap comparator must order by count and then by word.\n- At scale (e.g. trending hashtags across millions of events), mention approximate structures such as Count-Min Sketch and sharded counting.'
  ],
  followups: ['Top k trending searches over the last hour across many servers.', 'Sort characters by frequency.'],
  tags: ['heap', 'hashing', 'bucket-sort'],
  related: ['q-kth-largest-element', 'q-group-anagrams'],
  checked: '2026-12',
  sources: [
    { t: 'Heap (data structure) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Heap_(data_structure)', k: 'wiki' },
    { t: 'Bucket sort — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bucket_sort', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-bfs-vs-dfs',
  title: 'Explain BFS and DFS on a graph. When would you use each?',
  topic: 'dsa',
  level: 'easy',
  answer: [
    '**Breadth-first search (BFS)** explores neighbours level by level using a **queue**. It finds the shortest path (fewest edges) in an *unweighted* graph. Memory grows with the width of the frontier.',
    '**Depth-first search (DFS)** goes as deep as possible before backtracking, using recursion or an explicit **stack**. Natural for detecting cycles, topological sorting, finding connected components, path existence and backtracking problems (mazes, permutations).',
    'Both run in **O(V + E)** time with an adjacency list (O(V²) with an adjacency matrix) and need a `visited` set to avoid infinite loops on cycles.',
    '- Use BFS for: shortest path in unweighted graphs, minimum moves (knight on a chessboard, word ladder), “degrees of separation”.\n- Use DFS for: cycle detection, topological sort, islands/components, strongly connected components.\n- Deep recursion on huge graphs can overflow the stack — switch to an explicit stack.'
  ],
  followups: ['Find the shortest path in a binary maze.', 'Solve word ladder.', 'Why does BFS give the shortest path only for unweighted graphs?'],
  tags: ['graphs', 'bfs', 'dfs'],
  related: ['q-number-of-islands', 'q-dijkstra', 'q-topological-sort'],
  checked: '2026-12',
  sources: [
    { t: 'Breadth-first search — Wikipedia', u: 'https://en.wikipedia.org/wiki/Breadth-first_search', k: 'wiki', unverified: true },
    { t: 'Depth-first search — Wikipedia', u: 'https://en.wikipedia.org/wiki/Depth-first_search', k: 'wiki' }
  ]
}, {
  id: 'q-number-of-islands',
  title: 'Count the number of islands in a 2-D grid of land (1) and water (0).',
  topic: 'dsa',
  level: 'medium',
  answer: [
    'Treat each land cell as a graph node connected to its up/down/left/right neighbours. The answer is the number of **connected components** of land.',
    '**Approach:** scan every cell. When you find unvisited land, increment the count and flood-fill the whole island with DFS or BFS, marking cells as visited (either in a separate boolean grid or by overwriting `1` with `0` if mutation is allowed).',
    'Complexity: O(rows × cols) time; O(rows × cols) worst-case space for the recursion stack or queue.',
    '- Edge cases: empty grid, all water, all land (deep recursion — prefer BFS or an explicit stack), and whether diagonals count as connected (clarify).\n- Union-Find is another valid approach and shines in the follow-up where land is added cell by cell.'
  ],
  followups: ['Find the area of the largest island.', 'Number of islands II — land added one cell at a time.', 'Count distinct island shapes.'],
  tags: ['graphs', 'dfs', 'bfs', 'grid'],
  related: ['q-bfs-vs-dfs', 'q-union-find', 'q-rotten-oranges'],
  checked: '2026-12',
  sources: [
    { t: 'Flood fill — Wikipedia', u: 'https://en.wikipedia.org/wiki/Flood_fill', k: 'wiki' },
    { t: 'Component (graph theory) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Component_(graph_theory)', k: 'wiki' }
  ]
}, {
  id: 'q-rotten-oranges',
  title: 'Rotting oranges: each minute, rotten oranges rot their neighbours. How many minutes until all are rotten?',
  topic: 'dsa',
  level: 'medium',
  answer: [
    'This is **multi-source BFS**: every rotten orange starts spreading at the same time, so put *all* initially rotten cells into the queue at time 0.',
    '**Approach:** count fresh oranges. Process the queue level by level; each level is one minute. For each rotten cell, rot its fresh neighbours, decrement the fresh count and enqueue them. When the queue empties, return the number of minutes if the fresh count is 0, else −1 (some orange can never be reached).',
    'Complexity: O(rows × cols) time and space.',
    '- Edge cases: no fresh oranges at the start (answer 0, not −1), no rotten oranges but some fresh (−1), and not counting a final “empty” level as a minute.\n- Same pattern: distance of every cell to the nearest 0, walls and gates, fire spreading in a maze.'
  ],
  followups: ['Find the distance from every cell to the nearest 0.', 'Why does single-source BFS from each rotten orange give the wrong answer or poor complexity?'],
  tags: ['graphs', 'bfs', 'grid'],
  related: ['q-bfs-vs-dfs', 'q-number-of-islands'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Breadth-first search — Wikipedia', u: 'https://en.wikipedia.org/wiki/Breadth-first_search', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-dijkstra',
  title: 'Find the shortest path in a weighted graph. Explain Dijkstra’s algorithm and its limits.',
  topic: 'dsa',
  level: 'medium',
  answer: [
    '**Dijkstra’s algorithm** finds shortest distances from one source to every node when **all edge weights are non-negative**.',
    '**Approach:** set `dist[source] = 0` and all others to ∞. Use a min-priority queue of (distance, node). Pop the closest node; if the popped distance is stale (larger than the recorded `dist`), skip it. Otherwise relax each edge `u → v` with weight w: if `dist[u] + w < dist[v]`, update `dist[v]` and push `(dist[v], v)`.',
    'Complexity with a binary heap: O((V + E) log V). Keep a `parent` array to reconstruct the actual path.',
    '- **Negative weights** break it — a node’s distance may still improve after it is finalised. Use **Bellman–Ford** (O(V·E), also detects negative cycles).\n- All-pairs shortest paths on small dense graphs: **Floyd–Warshall**, O(V³).\n- Unweighted graph: plain BFS. Weights only 0 or 1: 0-1 BFS with a deque.\n- Maps apps use refinements such as A* search and precomputed shortcuts on top of these ideas.'
  ],
  followups: ['Cheapest flight within K stops.', 'Why does Dijkstra fail with negative edges?', 'How does A* use a heuristic?'],
  tags: ['graphs', 'shortest-path', 'heap'],
  related: ['q-bfs-vs-dfs', 'q-kth-largest-element'],
  checked: '2026-12',
  sources: [
    { t: 'Dijkstra’s algorithm — Wikipedia', u: 'https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm', k: 'wiki' },
    { t: 'Bellman–Ford algorithm — Wikipedia', u: 'https://en.wikipedia.org/wiki/Bellman%E2%80%93Ford_algorithm', k: 'wiki' }
  ]
}, {
  id: 'q-topological-sort',
  title: 'Course schedule: given prerequisites, can all courses be finished, and in what order? (Topological sort)',
  topic: 'dsa',
  level: 'medium',
  answer: [
    'Model courses as nodes and “a must come before b” as a directed edge a → b. A valid order exists only if the graph is a **DAG** (directed acyclic graph); that order is a **topological sort**.',
    '**Kahn’s algorithm (BFS):** compute the in-degree of every node; push all nodes with in-degree 0 into a queue. Pop a node, append it to the order, and decrement the in-degree of its neighbours, pushing any that reach 0. If the order contains fewer than V nodes, there is a cycle and no valid schedule.',
    '**DFS alternative:** do DFS and add a node to a list after all its descendants finish; reverse the list. Track three states (unvisited, visiting, done) — reaching a “visiting” node means a cycle.',
    'Both are O(V + E). Real uses: build systems (Maven/Gradle module order), package managers, task schedulers like Airflow, spreadsheet cell recalculation.'
  ],
  followups: ['Return all possible topological orders.', 'Find the alien dictionary’s character order from sorted words.', 'Minimum number of semesters to finish all courses.'],
  tags: ['graphs', 'topological-sort', 'dag'],
  related: ['q-bfs-vs-dfs', 'q-detect-cycle-graph'],
  checked: '2026-12',
  sources: [
    { t: 'Topological sorting — Wikipedia', u: 'https://en.wikipedia.org/wiki/Topological_sorting', k: 'wiki' }
  ]
}, {
  id: 'q-detect-cycle-graph',
  title: 'How do you detect a cycle in a directed graph versus an undirected graph?',
  topic: 'dsa',
  level: 'medium',
  answer: [
    '**Undirected graph:** run DFS and track each node’s parent. If you reach an already-visited neighbour that is *not* the parent, there is a cycle. Union-Find also works: for each edge, if both ends already share a root, the edge closes a cycle.',
    '**Directed graph:** the parent trick is not enough, because visiting a node through two different paths is not a cycle. Use DFS with three colours — white (unvisited), grey (on the current recursion stack), black (fully explored). An edge to a **grey** node is a back edge, which means a cycle. Alternatively run Kahn’s topological sort: if not all nodes are output, a cycle exists.',
    'All approaches are O(V + E).',
    '- Remember disconnected graphs: start DFS from every unvisited node.\n- Practical example: detecting circular dependencies between microservices or Spring beans.'
  ],
  followups: ['Print the nodes that form the cycle.', 'Detect a negative-weight cycle.'],
  tags: ['graphs', 'dfs', 'cycle-detection'],
  related: ['q-topological-sort', 'q-union-find'],
  checked: '2026-12',
  sources: [
    { t: 'Depth-first search — Wikipedia', u: 'https://en.wikipedia.org/wiki/Depth-first_search', k: 'wiki' },
    { t: 'Cycle (graph theory) — Wikipedia', u: 'https://en.wikipedia.org/wiki/Cycle_(graph_theory)', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-union-find',
  title: 'What is Union-Find (disjoint set union)? Use it to find a minimum spanning tree.',
  topic: 'dsa',
  level: 'hard',
  answer: [
    '**Union-Find** keeps elements in disjoint groups with two operations: `find(x)` returns the representative (root) of x’s group, and `union(a, b)` merges two groups.',
    'Two optimisations make it nearly constant time per operation: **path compression** (during `find`, point every visited node directly at the root) and **union by rank/size** (attach the smaller tree under the larger). Together the amortised cost is O(α(n)), where α is the inverse Ackermann function — under 5 for any practical n.',
    '**Kruskal’s minimum spanning tree:** sort edges by weight; for each edge, if its endpoints are in different groups, add it to the tree and union them; otherwise skip it (it would form a cycle). O(E log E), dominated by the sort. (Prim’s algorithm with a heap is the alternative, better for dense graphs.)',
    '- Other uses: number of connected components, detecting cycles in undirected graphs, grouping accounts that share an email, network connectivity.'
  ],
  followups: ['Implement path compression iteratively.', 'Compare Kruskal’s and Prim’s algorithms.', 'Accounts merge problem.'],
  tags: ['graphs', 'union-find', 'mst'],
  related: ['q-number-of-islands', 'q-detect-cycle-graph'],
  checked: '2026-12',
  sources: [
    { t: 'Disjoint-set data structure — Wikipedia', u: 'https://en.wikipedia.org/wiki/Disjoint-set_data_structure', k: 'wiki' },
    { t: 'Kruskal’s algorithm — Wikipedia', u: 'https://en.wikipedia.org/wiki/Kruskal%27s_algorithm', k: 'wiki' }
  ]
}, {
  id: 'q-dp-memo-vs-tabulation',
  title: 'What is dynamic programming? Explain memoization versus tabulation with the climbing-stairs problem.',
  topic: 'dsa',
  level: 'easy',
  answer: [
    '**Dynamic programming (DP)** solves problems that have **overlapping subproblems** (the same smaller problem is solved many times) and **optimal substructure** (the best answer is built from best answers to subproblems). You solve each subproblem once and store the result.',
    '**Climbing stairs:** you can climb 1 or 2 steps; how many ways to reach step n? `ways(n) = ways(n-1) + ways(n-2)` — the Fibonacci recurrence. Plain recursion is exponential, about O(2ⁿ).',
    '- **Memoization (top-down):** write the recursion and cache results in a map/array. Easy to derive; only computes needed states; uses recursion stack.\n- **Tabulation (bottom-up):** fill an array from the base cases upward in a loop. No recursion overhead; often allows **space optimisation** — here only the last two values are needed, so O(n) time and O(1) space.',
    'How to approach any DP in an interview: define the state in words, write the recurrence, list the base cases, decide the fill order, then optimise space.'
  ],
  followups: ['Minimum cost to climb stairs.', 'House robber problem.', 'When does greedy work instead of DP?'],
  tags: ['dynamic-programming', 'recursion'],
  related: ['q-coin-change', 'q-kadane-max-subarray', 'q-knapsack-01'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Dynamic programming — Wikipedia', u: 'https://en.wikipedia.org/wiki/Dynamic_programming', k: 'wiki', unverified: true },
    { t: 'Memoization — Wikipedia', u: 'https://en.wikipedia.org/wiki/Memoization', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-coin-change',
  title: 'Coin change: find the minimum number of coins to make an amount, and the number of ways to make it.',
  topic: 'dsa',
  level: 'medium',
  answer: [
    '**Why not greedy?** Taking the largest coin first works for Indian denominations (₹1, 2, 5, 10…) but fails in general — with coins {1, 3, 4} and amount 6, greedy gives 4+1+1 (3 coins) while 3+3 needs only 2.',
    '**Minimum coins:** `dp[a]` = fewest coins for amount a. `dp[0] = 0`, others ∞. For each amount a and coin c ≤ a: `dp[a] = min(dp[a], dp[a - c] + 1)`. Answer `dp[amount]`, or −1 if still ∞. O(amount × coins) time, O(amount) space.',
    '**Number of ways (combinations):** `ways[0] = 1`; loop over **coins in the outer loop** and amounts in the inner loop: `ways[a] += ways[a - c]`. Putting amounts in the outer loop instead counts permutations (1+2 and 2+1 separately) — a very common bug interviewers probe.',
    '- Edge cases: amount 0 (0 coins, 1 way), unreachable amounts, large counts (use `long` or modulo).'
  ],
  followups: ['Why does the loop order change combinations into permutations?', 'Print the actual coins used.', 'When is the greedy approach provably correct?'],
  tags: ['dynamic-programming', 'greedy'],
  related: ['q-dp-memo-vs-tabulation', 'q-knapsack-01'],
  checked: '2026-12',
  sources: [
    { t: 'Change-making problem — Wikipedia', u: 'https://en.wikipedia.org/wiki/Change-making_problem', k: 'wiki' }
  ]
}, {
  id: 'q-knapsack-01',
  title: 'Solve the 0/1 knapsack problem. How does it differ from the fractional knapsack?',
  topic: 'dsa',
  level: 'medium',
  answer: [
    'Given n items with weights and values and a bag of capacity W, pick items (each at most once) to maximise total value without exceeding W.',
    '**DP:** `dp[i][w]` = best value using the first i items with capacity w. Either skip item i (`dp[i-1][w]`) or take it if it fits (`dp[i-1][w - wt[i]] + val[i]`); take the max. O(n·W) time and space.',
    '**Space optimisation:** use a single 1-D array of size W+1 and iterate w **from W down to wt[i]**, so each item is used at most once. Iterating upward instead gives the **unbounded** knapsack (unlimited copies).',
    '- O(n·W) is *pseudo-polynomial* — it depends on the numeric value of W, and the general problem is NP-hard.\n- **Fractional knapsack** allows taking parts of items; greedy by value/weight ratio is optimal there, O(n log n).\n- Related patterns: subset sum, partition into equal sums, target sum.'
  ],
  followups: ['Can you partition an array into two subsets with equal sums?', 'Why must the 1-D loop go backwards?', 'Reconstruct which items were chosen.'],
  tags: ['dynamic-programming'],
  related: ['q-coin-change', 'q-dp-memo-vs-tabulation'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Knapsack problem — Wikipedia', u: 'https://en.wikipedia.org/wiki/Knapsack_problem', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-longest-common-subsequence',
  title: 'Find the longest common subsequence (LCS) of two strings.',
  topic: 'dsa',
  level: 'medium',
  answer: [
    'A **subsequence** keeps the original order but may skip characters (unlike a substring, which must be contiguous). LCS of `"abcde"` and `"ace"` is `"ace"`, length 3.',
    '**DP:** `dp[i][j]` = LCS length of the first i characters of A and first j of B. If `A[i-1] == B[j-1]`, `dp[i][j] = dp[i-1][j-1] + 1`; else `max(dp[i-1][j], dp[i][j-1])`. O(m·n) time and space; two rows are enough if you only need the length.',
    'To print the subsequence, backtrack from `dp[m][n]`: on a match move diagonally and record the character; otherwise move toward the larger neighbour.',
    '- Applications: `diff` tools and version control show changes using LCS-like algorithms; DNA sequence comparison.\n- Related: longest common substring (reset to 0 on mismatch), shortest common supersequence, minimum deletions to make strings equal.'
  ],
  followups: ['Longest palindromic subsequence (LCS of a string and its reverse).', 'Longest common substring.', 'Print all LCSs.'],
  tags: ['dynamic-programming', 'strings'],
  related: ['q-edit-distance', 'q-dp-memo-vs-tabulation'],
  checked: '2026-12',
  sources: [
    { t: 'Longest common subsequence — Wikipedia', u: 'https://en.wikipedia.org/wiki/Longest_common_subsequence', k: 'wiki' }
  ]
}, {
  id: 'q-edit-distance',
  title: 'Find the minimum number of insert, delete and replace operations to convert one word into another (edit distance).',
  topic: 'dsa',
  level: 'hard',
  answer: [
    'This is the **Levenshtein distance**. Example: `"horse"` → `"ros"` needs 3 operations.',
    '**DP:** `dp[i][j]` = cost to convert the first i characters of A into the first j of B. Base cases: `dp[i][0] = i` (delete all), `dp[0][j] = j` (insert all). If the characters match, `dp[i][j] = dp[i-1][j-1]`; otherwise `1 + min(dp[i-1][j] (delete), dp[i][j-1] (insert), dp[i-1][j-1] (replace))`.',
    'Complexity: O(m·n) time; O(min(m, n)) space with two rows.',
    '- Applications: spell checkers and “did you mean?”, fuzzy matching of names in KYC or address data, DNA alignment.\n- Mention that each of the three moves maps to one neighbouring cell — drawing the table for a tiny example convinces interviewers quickly.'
  ],
  followups: ['Check if two strings are exactly one edit apart in O(n).', 'How would you suggest corrections for a misspelt word from a dictionary of a million words?'],
  tags: ['dynamic-programming', 'strings'],
  related: ['q-longest-common-subsequence', 'q-trie'],
  checked: '2026-12',
  sources: [
    { t: 'Levenshtein distance — Wikipedia', u: 'https://en.wikipedia.org/wiki/Levenshtein_distance', k: 'wiki' },
    { t: 'Edit distance — Wikipedia', u: 'https://en.wikipedia.org/wiki/Edit_distance', k: 'wiki' }
  ]
}, {
  id: 'q-longest-increasing-subsequence',
  title: 'Find the length of the longest strictly increasing subsequence (LIS).',
  topic: 'dsa',
  level: 'medium',
  answer: [
    '**O(n²) DP:** `dp[i]` = length of the LIS ending at index i = `1 + max(dp[j])` over all `j < i` with `a[j] < a[i]`. The answer is the maximum `dp[i]`.',
    '**O(n log n) patience method:** keep an array `tails`, where `tails[k]` is the smallest possible tail of an increasing subsequence of length k+1. For each x, binary search the first tail ≥ x and replace it; if none, append x. The length of `tails` is the answer. (`tails` is not itself the subsequence — a common misconception.)',
    '- Strict vs non-decreasing: use lower bound (first ≥ x) for strict, upper bound (first > x) for non-decreasing.\n- Applications: Russian-doll envelopes (sort by width ascending, height descending, then LIS on heights), box stacking.'
  ],
  followups: ['Print one actual LIS.', 'Count the number of LIS.', 'Russian-doll envelopes.'],
  tags: ['dynamic-programming', 'binary-search'],
  related: ['q-binary-search-basics', 'q-dp-memo-vs-tabulation'],
  checked: '2026-12',
  sources: [
    { t: 'Longest increasing subsequence — Wikipedia', u: 'https://en.wikipedia.org/wiki/Longest_increasing_subsequence', k: 'wiki' }
  ]
}, {
  id: 'q-trie',
  title: 'What is a trie? Implement insert, search and startsWith for autocomplete.',
  topic: 'dsa',
  level: 'medium',
  answer: [
    'A **trie** (prefix tree) stores strings character by character: each node has children keyed by the next character and a flag marking the end of a word. All words sharing a prefix share the same path.',
    '- `insert(word)`: walk from the root, creating child nodes as needed; mark the last node as end-of-word.\n- `search(word)`: walk; return true only if the path exists **and** the last node is marked.\n- `startsWith(prefix)`: walk; return true if the path exists.',
    'Each operation is O(L), where L is the word length, independent of how many words are stored. Space can be large: children as a 26-slot array is fast but wasteful; a hash map per node saves memory.',
    '- Autocomplete: walk to the prefix node, then DFS to collect words, or store the top few suggestions at each node for speed.\n- Other uses: word search on a grid, longest common prefix, IP routing (binary tries for longest-prefix match).'
  ],
  followups: ['Return the top 3 suggestions for each typed character.', 'Word search II on a grid.', 'How would you reduce trie memory (compressed/radix trie)?'],
  tags: ['trie', 'strings'],
  related: ['q-edit-distance', 'q-sd-search-autocomplete'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Trie — Wikipedia', u: 'https://en.wikipedia.org/wiki/Trie', k: 'wiki', unverified: true }
  ]
}, {
  id: 'q-big-o-basics',
  title: 'Explain Big-O notation. What are the time complexities of common operations on arrays, hash maps, heaps and balanced trees?',
  topic: 'dsa',
  level: 'easy',
  answer: [
    '**Big-O** describes how running time or memory grows as input size n grows, ignoring constants and lower-order terms. It is usually quoted for the worst case; say “average” or “amortised” explicitly when you mean those.',
    '- Array: access by index O(1); search O(n); insert/delete in the middle O(n); append to a dynamic array amortised O(1).\n- Hash map: get/put/remove O(1) on average, O(n) worst case with heavy collisions (Java 8+ HashMap degrades to O(log n) per bucket by turning long chains into trees).\n- Binary heap: insert and extract-min O(log n); peek O(1); building a heap from n items O(n).\n- Balanced BST (TreeMap, red–black tree): search/insert/delete O(log n); ordered iteration O(n).\n- Sorting: O(n log n) for comparison sorts.',
    'Order of growth: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!). Rough rule for online judges: about 10⁸ simple operations per second, so n = 10⁵ needs O(n log n) or better.',
    '- **Amortised** O(1) means a sequence of n operations costs O(n) total even if a single one (like a dynamic array resize) costs O(n).'
  ],
  followups: ['Why is building a heap O(n) and not O(n log n)?', 'What is the space complexity of recursive merge sort?'],
  tags: ['complexity'],
  related: ['q-queue-using-stacks', 'q-java-hashmap-internals'],
  confidence: 'medium', checked: '2026-12',
  sources: [
    { t: 'Big O notation — Wikipedia', u: 'https://en.wikipedia.org/wiki/Big_O_notation', k: 'wiki', unverified: true },
    { t: 'Amortized analysis — Wikipedia', u: 'https://en.wikipedia.org/wiki/Amortized_analysis', k: 'wiki', unverified: true }
  ]
});
