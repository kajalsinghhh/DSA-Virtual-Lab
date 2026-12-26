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
