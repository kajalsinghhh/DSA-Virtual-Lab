import { TopicMeta } from '../types/dsa';

export const DSA_TOPICS: TopicMeta[] = [
  {
    id: 'arrays',
    title: 'Arrays',
    shortDesc: 'Indexing, Two Pointers, Sliding Window',
    fullDesc:
      'Master contiguous memory structures, prefix sums, two-pointer techniques, sliding windows, and in-place transformations that appear in nearly every coding interview.',
    difficulty: 'Easy',
    accentFrom: '#3B82F6',
    accentTo: '#06B6D4',
    glowColor: 'rgba(59, 130, 246, 0.35)',
    targetCapacity: 150,
    recommendedTrial: true,
    syllabusUnit: 'Unit I · Asymptotic Analysis & Linear Arrays',
    syllabusTopics: [
      'Contiguous memory addressing & O(1) index access vs. O(n) shift cost',
      'Asymptotic bounds (Big-O, Omega, Theta) on single vs. nested passes',
      'Two-pointer partitioning, prefix sums & fixed/variable sliding windows',
    ],
    labExperiments: [
      {
        code: 'Exp 01',
        title: 'Array ADT Operations & In-Place Shifts',
        objective: 'Measure O(1) random access vs. O(n) mid-array deletion shift in the Visual Lab.',
        visualLabId: 'array',
        sampleProblemId: 'arr-compact-zeroes',
      },
      {
        code: 'Exp 02',
        title: 'Pair Sum & Maximum Subarray (Kadane)',
        objective: 'Compare O(n²) brute force against O(n) hashing and Kadane prefix accumulation.',
        visualLabId: 'array',
        sampleProblemId: 'arr-best-subarray-sum',
      },
    ],
    patterns: ['Two Pointers', 'Sliding Window', 'Prefix Sum', 'Kadane / Greedy', 'Hashing Lookup', 'In-Place Swap'],
    concepts: [
      { title: 'O(1) Random Access', summary: 'Elements live in contiguous memory slots, so index lookup computes base + i × size instantly.', timeComplexity: 'O(1)' },
      { title: 'Two-Pointer Technique', summary: 'Move left and right cursors inward or at different speeds to avoid nested loops.', timeComplexity: 'O(n)' },
      { title: 'Sliding Window', summary: 'Maintain a running aggregate over a moving subarray to eliminate repeated recomputation.', timeComplexity: 'O(n)' },
      { title: 'Prefix Sums', summary: 'Precompute cumulative totals so any subarray sum query finishes in constant time.', timeComplexity: 'O(n) / O(1)' },
    ],
    solveSteps: [
      'Trace a small 4–5 element input by hand first and watch what repeats.',
      'Check if sorting or a Hash Map turns a nested O(n²) scan into one O(n) pass.',
      'If order or contiguous range matters, pick Two Pointers or Sliding Window.',
      'Always test edge cases: empty array, 1 item, duplicates, and negative numbers.',
    ],
    whyTools: [
      { tool: 'Two Pointers (left / right)', why: 'Eliminates inner loops when scanning sorted or symmetric pairs.', vsAlternative: 'Replaces O(n²) nested loops with O(n) single pass.' },
      { tool: 'Hash Map (new Map / dict)', why: 'Finds complements (target - nums[i]) in O(1) average time.', vsAlternative: 'Avoids scanning backwards with indexOf/in which costs O(n) per item.' },
      { tool: 'Sliding Window Sum', why: 'Adds the new element and subtracts the outgoing one in O(1).', vsAlternative: 'Prevents re-summing k elements on every shift.' },
    ],
  },
  {
    id: 'strings',
    title: 'Strings',
    shortDesc: 'Manipulation, Palindromes & Patterns',
    fullDesc:
      'Learn character frequency maps, palindrome detection, substring windows, anagram grouping, and immutable vs. mutable string manipulation patterns.',
    difficulty: 'Easy',
    accentFrom: '#2563EB',
    accentTo: '#60A5FA',
    glowColor: 'rgba(96, 165, 250, 0.35)',
    targetCapacity: 120,
    syllabusUnit: 'Unit I · Strings & Pattern Matching',
    syllabusTopics: [
      'Character encoding (ASCII), immutability & string builder complexity',
      'Frequency histograms (26-slot arrays) for anagrams and character budgets',
      'Palindrome verification & sliding substring windows',
    ],
    labExperiments: [
      {
        code: 'Exp 03',
        title: 'String Reversal & Palindrome Inspection',
        objective: 'Trace two-pointer character comparisons and string immutability interactively.',
        visualLabId: 'string',
        sampleProblemId: 'str-palindrome-clean',
      },
      {
        code: 'Exp 04',
        title: 'Anagram Frequency Analysis',
        objective: 'Validate permutation equivalence in O(n) time using character frequency tables.',
        visualLabId: 'string',
        sampleProblemId: 'str-valid-anagram',
      },
    ],
    patterns: ['Frequency Map', 'Two Pointers', 'Sliding Window', 'Expand Around Center'],
    concepts: [
      { title: 'Character Frequency Arrays', summary: 'Count lowercase ASCII characters in a fixed 26-slot array for O(1) space lookups.', timeComplexity: 'O(n)' },
      { title: 'Immutability Awareness', summary: 'Repeated concatenation can create O(n²) copies; prefer builders or arrays when mutating.', timeComplexity: 'O(n)' },
    ],
    solveSteps: [
      'Check whether case sensitivity, spaces, or punctuation should be ignored.',
      'If order does not matter (anagrams), count character frequencies.',
      'If symmetry or substrings matter, use Two Pointers or Sliding Window.',
    ],
    whyTools: [
      { tool: 'Frequency Map / 26-int Array', why: 'Counts character occurrences in O(n) with fixed memory.', vsAlternative: 'Faster than sorting strings (O(n log n)).' },
      { tool: 'Character Array / Builder', why: 'Strings are immutable in JS/Python/Java; mutating in an array avoids repeated copies.', vsAlternative: 'Prevents O(n²) string concatenation inside loops.' },
    ],
  },
  {
    id: 'searching-sorting',
    title: 'Searching & Sorting',
    shortDesc: 'Binary Search, Merge & Quick Sort',
    fullDesc:
      'Go beyond basic scans by dividing search spaces in half and ordering data efficiently with Bubble, Selection, Insertion, Merge, and Quick Sort.',
    difficulty: 'Medium',
    accentFrom: '#0EA5E9',
    accentTo: '#6366F1',
    glowColor: 'rgba(14, 165, 233, 0.35)',
    targetCapacity: 110,
    syllabusUnit: 'Unit II · Searching & Sorting Algorithms',
    syllabusTopics: [
      'Linear Search O(n) vs. Binary Search O(log n) & monotonic search space',
      'Quadratic sorts (Bubble, Selection, Insertion) and swap invariants',
      'Divide & Conquer O(n log n) sorting: Merge Sort (stable) & Quick Sort (in-place pivot)',
    ],
    labExperiments: [
      {
        code: 'Exp 05',
        title: 'Linear vs. Binary Search Comparison',
        objective: 'Compare step counts on sorted vs. unsorted inputs in the Searching Sandbox.',
        visualLabId: 'searching',
        sampleProblemId: 'ss-binary-search',
      },
      {
        code: 'Exp 06',
        title: 'Bubble, Merge & Quick Sort Lab',
        objective: 'Inspect comparisons, swaps/writes, pivot partitioning, and O(n log n) divide & conquer.',
        visualLabId: 'sorting',
        sampleProblemId: 'ss-merge-sort',
      },
    ],
    patterns: ['Binary Search', 'Divide & Conquer', 'Partitioning', 'Binary Search on Answer'],
    concepts: [
      { title: 'Binary Search Halving', summary: 'Discard half the sorted range each iteration to locate targets in logarithmic steps.', timeComplexity: 'O(log n)' },
      { title: 'Stable vs. Unstable Sorts', summary: 'Stable sorts like Merge Sort preserve the original relative order of equal keys.', timeComplexity: 'O(n log n)' },
    ],
    solveSteps: [
      'Ask: is the data already sorted or monotonic? If yes, think Binary Search immediately!',
      'Compute mid safely with l + Math.floor((r - l) / 2) and pick which half to discard.',
      'Verify boundary conditions: while (l <= r) vs while (l < r).',
    ],
    whyTools: [
      { tool: 'mid = l + floor((r - l) / 2)', why: 'Safely splits the search interval in half every step.', vsAlternative: 'Prevents integer overflow compared to (l + r) / 2 and beats linear O(n) scan.' },
      { tool: 'Divide & Conquer (Merge Sort)', why: 'Guarantees O(n log n) worst-case runtime and stability.', vsAlternative: 'Beats O(n²) Bubble/Insertion Sort on large datasets.' },
    ],
  },
  {
    id: 'linked-lists',
    title: 'Linked Lists',
    shortDesc: 'Singly, Doubly & Fast-Slow Pointers',
    fullDesc:
      'Understand dynamic node pointers, in-place reversals, cycle detection with Floyd’s algorithm, and merging sorted chains without extra arrays.',
    difficulty: 'Medium',
    accentFrom: '#F59E0B',
    accentTo: '#F97316',
    glowColor: 'rgba(245, 158, 11, 0.32)',
    targetCapacity: 90,
    syllabusUnit: 'Unit III · Singly, Doubly & Circular Linked Lists',
    syllabusTopics: [
      'Dynamic pointer allocation, node insertion/deletion & dummy head pattern',
      'In-place pointer reversal & two-pointer gap detection',
      "Tortoise & Hare (Floyd's) cycle and midpoint algorithms",
    ],
    labExperiments: [
      {
        code: 'Exp 07',
        title: 'Singly Linked List Insertion & Deletion',
        objective: 'Perform head/tail pointer updates and observe O(1) vs. O(n) traversal cost.',
        visualLabId: 'linked-list',
        sampleProblemId: 'll-reverse-array-list',
      },
      {
        code: 'Exp 08',
        title: 'Fast & Slow Pointer Midpoint / Cycle Lab',
        objective: 'Locate list midpoints and merge sorted pointer chains in linear time.',
        visualLabId: 'linked-list',
        sampleProblemId: 'll-8',
      },
    ],
    patterns: ['Fast & Slow Pointers', 'In-Place Reversal', 'Dummy Head Node'],
    concepts: [
      { title: 'Node & Next References', summary: 'Nodes live anywhere in memory and point sequentially via references.', timeComplexity: 'O(n) access' },
      { title: 'Dummy Sentinel Node', summary: 'A fake head simplifies insertions and deletions at index 0.', timeComplexity: 'O(1) insert' },
    ],
    solveSteps: [
      'Draw the nodes and arrows on paper before updating any `.next` pointer.',
      'Always save `next = curr.next` BEFORE reassigning `curr.next`.',
      'Use a dummy head if the head itself might change or get deleted.',
    ],
    whyTools: [
      { tool: 'Three Pointers (prev, curr, next)', why: 'Reverses links in place without losing the remaining chain.', vsAlternative: 'Avoids allocating an O(n) extra array or stack.' },
      { tool: 'Fast & Slow Pointers', why: 'Detects cycles and finds the exact midpoint in one pass.', vsAlternative: 'Saves O(n) memory compared to storing visited nodes in a Hash Set.' },
    ],
  },
  {
    id: 'stacks-queues',
    title: 'Stacks & Queues',
    shortDesc: 'LIFO, FIFO & Monotonic Stacks',
    fullDesc:
      'Model undo systems, bracket matching, expression parsing, sliding window maximums, and task scheduling using LIFO stacks and FIFO queues.',
    difficulty: 'Easy',
    accentFrom: '#F43F5E',
    accentTo: '#F59E0B',
    glowColor: 'rgba(244, 63, 94, 0.32)',
    targetCapacity: 95,
    syllabusUnit: 'Unit III · Stacks, Queues & Applications',
    syllabusTopics: [
      'Stack ADT (LIFO): expression evaluation, balanced delimiters & monotonic stack',
      'Queue ADT (FIFO): circular buffer scheduling & level-order buffering',
      'Implementing queues with two stacks and amortized O(1) operations',
    ],
    labExperiments: [
      {
        code: 'Exp 09',
        title: 'Stack Push/Pop & Balanced Expression Check',
        objective: 'Trace LIFO stack frames interactively and validate nested brackets.',
        visualLabId: 'stack',
        sampleProblemId: 'sq-valid-brackets',
      },
      {
        code: 'Exp 10',
        title: 'Queue Enqueue/Dequeue & Next Greater Element',
        objective: 'Explore FIFO queue scheduling and monotonic stack window queries.',
        visualLabId: 'queue',
        sampleProblemId: 'sq-next-greater-elem-i',
      },
    ],
    patterns: ['Bracket Matching', 'Monotonic Stack', 'BFS Queue', 'Two Stacks'],
    concepts: [
      { title: 'LIFO Discipline', summary: 'Last In, First Out — push and pop operate at the same top end.', timeComplexity: 'O(1)' },
      { title: 'FIFO Discipline', summary: 'First In, First Out — enqueue at the rear and dequeue from the front.', timeComplexity: 'O(1)' },
    ],
    solveSteps: [
      'Notice whether the problem needs the MOST RECENT item (Stack) or OLDEST item (Queue).',
      'Push open states onto the stack; pop & validate whenever a closing event arrives.',
      'Verify emptiness (`stack.length === 0`) before popping and at the very end.',
    ],
    whyTools: [
      { tool: 'Stack (push / pop)', why: 'Accesses the newest unmatched item in O(1) LIFO order.', vsAlternative: 'Avoids re-scanning backwards to match nested brackets.' },
      { tool: 'Queue (enqueue / dequeue)', why: 'Processes tasks or BFS graph layers in exact arrival order.', vsAlternative: 'Prevents starvation or depth-first detours.' },
    ],
  },
  {
    id: 'recursion',
    title: 'Recursion',
    shortDesc: 'Base Cases, Call Stack & Backtracking',
    fullDesc:
      'Build intuition for self-referential functions, unwinding call stacks, branching decision trees, and backtracking across subsets and permutations.',
    difficulty: 'Medium',
    accentFrom: '#38BDF8',
    accentTo: '#818CF8',
    glowColor: 'rgba(56, 189, 248, 0.32)',
    targetCapacity: 85,
    syllabusUnit: 'Unit IV · Recursion & Backtracking',
    syllabusTopics: [
      'Recurrence relations, base cases & call-stack frame memory O(depth)',
      'Divide & Conquer recurrences (Tower of Hanoi, Binary Exponentiation)',
      'Backtracking search spaces: subsets, permutations & N-Queens constraints',
    ],
    labExperiments: [
      {
        code: 'Exp 11',
        title: 'Factorial & Tower of Hanoi Call Stack',
        objective: 'Verify base cases, call-stack unwinding, and 2^n - 1 move recurrence.',
        visualLabId: 'stack',
        sampleProblemId: 'rec-12',
      },
      {
        code: 'Exp 12',
        title: 'Subsets & Constraint Backtracking',
        objective: 'Generate combinatorial decision trees with state push/pop pruning.',
        visualLabId: 'stack',
        sampleProblemId: 'rec-1',
      },
    ],
    patterns: ['Divide & Conquer', 'Backtracking', 'Decision Tree', 'Memoized Recursion'],
    concepts: [
      { title: 'Base Case Guarantee', summary: 'Every recursive chain needs a stopping condition to avoid stack overflow.', timeComplexity: 'Varies' },
      { title: 'Call Stack Frames', summary: 'Each invocation saves local variables until its child call returns.', timeComplexity: 'O(depth) space' },
    ],
    solveSteps: [
      'Write the Base Case FIRST so recursion is guaranteed to stop.',
      'Express the big problem strictly in terms of a smaller version of itself.',
      'If identical subproblems repeat, cache them (memoization).',
    ],
    whyTools: [
      { tool: 'Memoization Cache (memo)', why: 'Remembers already-solved subproblems so each state runs once.', vsAlternative: 'Collapses exponential O(2^n) recursion down to O(n).' },
      { tool: 'Base Case Guard', why: 'Stops self-calls cleanly when input reaches 0, 1, or null.', vsAlternative: 'Without it, the call stack overflows immediately.' },
    ],
  },
  {
    id: 'trees',
    title: 'Trees',
    shortDesc: 'Traversals, BST & Hierarchical Data',
    fullDesc:
      'Navigate binary trees and Binary Search Trees using inorder, preorder, postorder, and level-order traversals plus height and balance checks.',
    difficulty: 'Medium',
    accentFrom: '#10B981',
    accentTo: '#06B6D4',
    glowColor: 'rgba(16, 185, 129, 0.35)',
    targetCapacity: 130,
    syllabusUnit: 'Unit V · Trees & Binary Search Trees',
    syllabusTopics: [
      'Binary Tree terminology, height, diameter & depth-first traversals (In/Pre/Post)',
      'Breadth-First Level Order traversal using Queue ADT',
      'Binary Search Tree insert, delete, search & range validation invariants',
    ],
    labExperiments: [
      {
        code: 'Exp 13',
        title: 'BST Preorder, Inorder & Postorder Lab',
        objective: 'Animate tree traversals and confirm sorted output on BST Inorder.',
        visualLabId: 'bst',
        sampleProblemId: 'tree-2',
      },
      {
        code: 'Exp 14',
        title: 'Level-Order Traversal & Tree Height',
        objective: 'Group nodes level-by-level with BFS and compute recursive subtree depths.',
        visualLabId: 'bst',
        sampleProblemId: 'tree-4',
      },
    ],
    patterns: ['DFS Traversal', 'BFS Level Order', 'BST Invariant', 'Bottom-Up Recursion'],
    concepts: [
      { title: 'BST Ordering Property', summary: 'Left subtree values are smaller than the node; right subtree values are larger.', timeComplexity: 'O(h)' },
      { title: 'DFS vs. Level Order', summary: 'Use recursion/stack for depth-first paths and queues for level-by-level sweeps.', timeComplexity: 'O(n)' },
    ],
    solveSteps: [
      'Decide if you need depth-first info from children (DFS) or level-by-level rows (BFS).',
      'Always handle `node === null` as your base case.',
      'In BSTs, use `val < node.val` to prune half the tree automatically.',
    ],
    whyTools: [
      { tool: 'Queue for Level-Order BFS', why: 'Groups nodes cleanly by depth (level 0, level 1, ...).', vsAlternative: 'Easier than passing depth maps into recursive DFS.' },
      { tool: 'Inorder Traversal (Left → Root → Right)', why: 'Produces BST node values in sorted ascending order.', vsAlternative: 'Avoids copying nodes into an array and sorting them.' },
    ],
  },
  {
    id: 'graphs',
    title: 'Graphs',
    shortDesc: 'BFS, DFS, Topological & Shortest Path',
    fullDesc:
      'Model networks, dependencies, and maps with adjacency lists, mastering visited tracking, connected components, cycle detection, and shortest paths.',
    difficulty: 'Hard',
    accentFrom: '#06B6D4',
    accentTo: '#6366F1',
    glowColor: 'rgba(6, 182, 212, 0.35)',
    targetCapacity: 120,
    syllabusUnit: 'Unit VI · Graphs, Traversals & Shortest Paths',
    syllabusTopics: [
      'Adjacency list vs. matrix representation & connected components',
      'BFS shortest unweighted path, DFS cycle detection & Kahn topological sort',
      "Shortest paths (Dijkstra) & Minimum Spanning Trees (Kruskal / Prim)",
    ],
    labExperiments: [
      {
        code: 'Exp 15',
        title: 'Graph BFS & DFS Traversal Sandbox',
        objective: 'Compare breadth-first layer discovery vs. depth-first exploration on connected nodes.',
        visualLabId: 'graph',
        sampleProblemId: 'graph-1',
      },
      {
        code: 'Exp 16',
        title: "Connected Components & Dijkstra's Shortest Path",
        objective: 'Solve unweighted flood-fill islands and weighted single-source shortest paths.',
        visualLabId: 'graph',
        sampleProblemId: 'graph-26',
      },
    ],
    patterns: ['BFS Shortest Path', 'DFS Components', 'Topological Sort', 'Union-Find'],
    concepts: [
      { title: 'Adjacency Lists', summary: 'Store neighbor lists per vertex to keep sparse graph memory at O(V + E).', timeComplexity: 'O(V + E)' },
      { title: 'Visited Guard', summary: 'Graphs can contain cycles, so always mark nodes visited before exploring neighbors.', timeComplexity: 'O(V + E)' },
    ],
    solveSteps: [
      'Identify what the vertices and edges represent (e.g., grid cells + 4 directions).',
      'Create a `visited` Set or mutate grid cells immediately upon discovery.',
      'Use BFS for shortest unweighted paths; use DFS for connected components.',
    ],
    whyTools: [
      { tool: 'Visited Set / In-Place Marker', why: 'Prevents revisiting nodes in cycles and eliminates infinite loops.', vsAlternative: 'Without visited tracking, cyclic graphs loop forever.' },
      { tool: 'Adjacency List', why: 'Iterates only over actual connected edges.', vsAlternative: 'Avoids O(V²) memory of an adjacency matrix on sparse graphs.' },
    ],
  },
  {
    id: 'dynamic-programming',
    title: 'Dynamic Programming',
    shortDesc: 'Memoization, Tabulation & Optimal Substructure',
    fullDesc:
      'Transform exponential brute-force recursion into polynomial solutions by spotting overlapping subproblems and defining clean state transitions.',
    difficulty: 'Hard',
    accentFrom: '#A855F7',
    accentTo: '#EC4899',
    glowColor: 'rgba(168, 85, 247, 0.36)',
    targetCapacity: 140,
    syllabusUnit: 'Unit VII · Dynamic Programming & Optimization',
    syllabusTopics: [
      'Optimal substructure & overlapping subproblems: Top-Down vs. Bottom-Up DP',
      '1D recurrences, 0/1 & Unbounded Knapsack state transitions',
      '2D string alignment (LCS, Edit Distance) & interval DP',
    ],
    labExperiments: [
      {
        code: 'Exp 17',
        title: '1D Recurrence & Knapsack Tabulation',
        objective: 'Eliminate exponential recursion using rolling state transitions.',
        sampleProblemId: 'dp-1',
      },
      {
        code: 'Exp 18',
        title: 'Longest Common Subsequence (2D Table)',
        objective: 'Build and compress 2D DP tables across two sequences.',
        sampleProblemId: 'dp-22',
      },
    ],
    patterns: ['1D DP', '2D Grid DP', 'Knapsack', 'Memoization vs. Tabulation'],
    concepts: [
      { title: 'State & Transition', summary: 'Define what dp[i] represents and how it builds strictly from earlier subproblems.', timeComplexity: 'O(states × transition)' },
      { title: 'Space Optimization', summary: 'When transitions only read dp[i-1] and dp[i-2], collapse the table into two variables.', timeComplexity: 'O(1) space' },
    ],
    solveSteps: [
      'Define what `dp[i]` represents in plain English before writing any loop.',
      'Seed the smallest base cases (`dp[0]`, `dp[1]`).',
      'Write the recurrence transition using strictly smaller subproblems.',
      'Check if only the last 1–2 states are needed so you can drop the table to O(1) space.',
    ],
    whyTools: [
      { tool: 'Bottom-Up Tabulation / Rolling Vars', why: 'Computes each state iteratively once with zero recursion overhead.', vsAlternative: 'Replaces exponential O(2^n) brute-force trees with O(n).' },
      { tool: 'dp[i-1] + dp[i-2]', why: 'Combines optimal solutions of overlapping subproblems.', vsAlternative: 'Avoids recomputing identical branches repeatedly.' },
    ],
  },
  {
    id: 'hashing',
    title: 'Hashing',
    shortDesc: 'Hash Maps, Sets & Collision Handling',
    fullDesc:
      'Trade modest extra memory for near-constant lookups, unlocking frequency counts, grouping, caching, and duplicate detection in single passes.',
    difficulty: 'Medium',
    accentFrom: '#6366F1',
    accentTo: '#06B6D4',
    glowColor: 'rgba(99, 102, 241, 0.35)',
    targetCapacity: 90,
    syllabusUnit: 'Unit II · Hashing & Symbol Tables',
    syllabusTopics: [
      'Hash functions, load factor & separate chaining collision handling',
      'Hash Set deduplication & O(1) complement lookup patterns',
      'Prefix-sum + Hash Map subarray counting and LRU cache design',
    ],
    labExperiments: [
      {
        code: 'Exp 19',
        title: 'Duplicate Detection & Hash Set Lookup',
        objective: 'Replace O(n log n) sorting with O(1) expected set membership probes.',
        sampleProblemId: 'hash-1',
      },
      {
        code: 'Exp 20',
        title: 'Prefix Sum + HashMap Subarray Lab',
        objective: 'Count target-sum subarrays in O(n) including negative integers.',
        sampleProblemId: 'hash-12',
      },
    ],
    patterns: ['Hash Map Lookup', 'Hash Set Dedup', 'Grouping by Key', 'Prefix Sum + Map'],
    concepts: [
      { title: 'Key-to-Bucket Hashing', summary: 'Hash functions map keys into bucket indices for average O(1) insert and lookup.', timeComplexity: 'O(1) avg' },
      { title: 'Collision Resolution', summary: 'Chaining and open addressing keep hash tables reliable when two keys hit the same slot.', timeComplexity: 'O(1) avg' },
    ],
    solveSteps: [
      'Ask: "Am I repeatedly checking whether a value exists or counting how often it appears?"',
      'Use a Hash Set for pure membership (`seen.has(x)`), or a Hash Map for key → index/count.',
      'Check first before inserting if self-pairing is disallowed.',
    ],
    whyTools: [
      { tool: 'Hash Set (new Set / set())', why: 'Checks uniqueness in O(1) average time.', vsAlternative: 'Beats O(n log n) sorting or O(n²) nested comparisons.' },
      { tool: 'Hash Map (new Map / dict)', why: 'Links each key directly to its index or running frequency.', vsAlternative: 'Avoids scanning the array repeatedly for matching items.' },
    ],
  },
];

export const getTopicById = (id: string): TopicMeta | undefined =>
  DSA_TOPICS.find((t) => t.id === id);

export const TOTAL_LIBRARY_CAPACITY = DSA_TOPICS.reduce((acc, t) => acc + t.targetCapacity, 0);
