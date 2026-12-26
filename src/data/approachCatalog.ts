import { ApproachOption, Problem, SheetQuestion } from '../types/dsa';

const PROBLEM_APPROACHES: Record<string, ApproachOption[]> = {
  'arr-pair-sum-indices': [
    {
      rank: 1,
      name: 'Nested Loop Brute Force',
      tier: 'Brute Force',
      time: 'O(n²)',
      space: 'O(1)',
      idea: 'Test every pair `(i, j)` with `i < j` and check if `nums[i] + nums[j] === target`.',
      whyUse: 'Simplest baseline to verify logic before optimizing.',
      steps: ['Loop `i` from `0` to `n-2`.', 'Loop `j` from `i+1` to `n-1`.', 'Return `[i, j]` when sum equals `target`.'],
      codeJs: `for (let i = 0; i < nums.length; i++) {\n  for (let j = i + 1; j < nums.length; j++) {\n    if (nums[i] + nums[j] === target) return [i, j];\n  }\n}`,
    },
    {
      rank: 2,
      name: 'Sort Index Pairs + Two Pointers',
      tier: 'Better',
      time: 'O(n log n)',
      space: 'O(n)',
      idea: 'Store `[value, originalIndex]` pairs, sort by value, and converge `left` & `right` pointers.',
      whyUse: 'Great when you want O(n log n) without hashing collisions, or when returning values.',
      steps: ['Pair each value with its index.', 'Sort pairs ascending.', 'Move `left++` if sum < target, `right--` if sum > target.'],
      codeJs: `const p = nums.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);\nlet l = 0, r = p.length - 1;\nwhile (l < r) { const s = p[l][0] + p[r][0]; if (s === target) return [p[l][1], p[r][1]]; s < target ? l++ : r--; }`,
    },
    {
      rank: 3,
      name: 'Sort + Binary Search Complement',
      tier: 'Alternative',
      time: 'O(n log n)',
      space: 'O(n)',
      idea: 'Sort `[value, index]` pairs, fix `i`, and binary search `target - p[i][0]` in `[i+1..n-1]`.',
      whyUse: 'Demonstrates turning linear inner scans into O(log n) searches.',
      steps: ['Sort `[val, idx]`.', 'For each `i`, binary search `target - val`.'],
    },
    {
      rank: 4,
      name: 'Two-Pass Hash Map',
      tier: 'Better',
      time: 'O(n)',
      space: 'O(n)',
      idea: 'Pass 1 inserts all `val → idx` into a Map; Pass 2 checks `map.get(need) !== i`.',
      whyUse: 'Separates indexing and lookup phases cleanly (must guard `seen.get(need) !== i`).',
      steps: ['Fill `map` with all values.', 'Loop `i` checking `map.has(target - nums[i]) && map.get(...) !== i`.'],
    },
    {
      rank: 5,
      name: 'Single-Pass Hash Map (Optimal)',
      tier: 'Optimal',
      time: 'O(n)',
      space: 'O(n)',
      idea: 'Check if `target - nums[i]` exists in `seen` BEFORE inserting `nums[i] → i`.',
      whyUse: 'Fastest one-pass O(n) solution and eliminates self-pairing bugs automatically.',
      steps: ['Compute `need = target - nums[i]`.', 'If `seen.has(need)` return `[seen.get(need), i]`.', 'Else `seen.set(nums[i], i)`.'],
      codeJs: `const seen = new Map();\nfor (let i = 0; i < nums.length; i++) {\n  const need = target - nums[i];\n  if (seen.has(need)) return [seen.get(need), i];\n  seen.set(nums[i], i);\n}`,
    },
    {
      rank: 6,
      name: 'Fixed Offset / Counting Bucket (Bounded Range)',
      tier: 'Alternative',
      time: 'O(n)',
      space: 'O(R)',
      idea: 'When values lie inside a small range `[-M..M]`, use a flat array instead of a hash map.',
      whyUse: 'Zero hash overhead in competitive programming with tight numeric bounds.',
      steps: ['Allocate offset index array.', 'Lookup `target - nums[i] + offset` directly.'],
    },
  ],

  'arr-best-subarray-sum': [
    { rank: 1, name: 'Triple Loop All Subarrays', tier: 'Brute Force', time: 'O(n³)', space: 'O(1)', idea: 'Enumerate `(i, j)` bounds and sum `k = i..j` from scratch.', whyUse: 'First naive formulation.', steps: ['Loop `i`, `j`, and sum `i..j`.', 'Track global max.'] },
    { rank: 2, name: 'Running Sum Double Loop', tier: 'Better', time: 'O(n²)', space: 'O(1)', idea: 'Keep a running sum as `j` extends from `i` to `n - 1`.', whyUse: 'Eliminates the innermost sum loop cleanly.', steps: ['Fix `i`, set `sum = 0`.', 'Add `nums[j]` and update `best`.'] },
    { rank: 3, name: 'Prefix Sum + Min Prefix Tracking', tier: 'Better', time: 'O(n)', space: 'O(1)', idea: 'Track `prefixSum` and `minPrefixSoFar`; `prefixSum - minPrefix` gives max subarray ending at `i`.', whyUse: 'Connects Prefix Sums directly to maximum subarray problems.', steps: ['Update `prefix += nums[i]`.', 'Update `best = max(best, prefix - minPrefix)`.', 'Update `minPrefix = min(minPrefix, prefix)`.'] },
    { rank: 4, name: 'Divide & Conquer (Mid Cross Sum)', tier: 'Alternative', time: 'O(n log n)', space: 'O(log n)', idea: 'Best subarray lies purely in left half, purely in right half, or crosses `mid`.', whyUse: 'Classic Merge-Sort style Divide & Conquer interview follow-up.', steps: ['Recurse left & right halves.', 'Compute best crossing sum around `mid`.', 'Return max of the three.'] },
    { rank: 5, name: 'Tabulation DP Array', tier: 'Better', time: 'O(n)', space: 'O(n)', idea: 'Store `dp[i] = max(nums[i], dp[i-1] + nums[i])` across an explicit array.', whyUse: 'Shows DP state transitions visually before space optimization.', steps: ['Create `dp[n]`.', 'Fill `dp[i]`.', 'Return `max(dp)`.'] },
    {
      rank: 6,
      name: 'Kadane’s Algorithm (O(1) Space)',
      tier: 'Optimal',
      time: 'O(n)',
      space: 'O(1)',
      idea: 'Collapse `dp[i]` into two variables: `current = max(x, current + x)` and `best = max(best, current)`.',
      whyUse: 'Optimal O(n) time and O(1) space standard.',
      steps: ['Seed `current = best = nums[0]`.', 'Update `current = max(nums[i], current + nums[i])`.', 'Update `best`.'],
      codeJs: `let cur = nums[0], best = nums[0];\nfor (let i = 1; i < nums.length; i++) { cur = Math.max(nums[i], cur + nums[i]); best = Math.max(best, cur); }`,
    },
  ],

  'arr-max-water-frame': [
    { rank: 1, name: 'Check Every Pair (i, j)', tier: 'Brute Force', time: 'O(n²)', space: 'O(1)', idea: 'Evaluate `(j - i) * min(h[i], h[j])` for all `i < j`.', whyUse: 'Establishes correctness baseline.', steps: ['Nested loops `(i, j)`.', 'Maximize `(j - i) * min(h[i], h[j])`.'] },
    { rank: 2, name: 'Prune Shorter Left Anchors', tier: 'Better', time: 'O(n²) worst', space: 'O(1)', idea: 'Skip starting at `i` if an earlier bar was already `>= heights[i]`.', whyUse: 'Practical pruning before discovering Two Pointers.', steps: ['Track `bestLeftHeight`.', 'Skip if `heights[i] <= bestLeftHeight`.'] },
    { rank: 3, name: 'Sort Heights Descending + Track Min/Max Index', tier: 'Alternative', time: 'O(n log n)', space: 'O(n)', idea: 'Process tallest walls first; any wall pairs farthest with `minIdx` or `maxIdx` seen so far.', whyUse: 'Cool sorting perspective linking height to widest span.', steps: ['Sort `[height, idx]` descending.', 'Track `minIdx` and `maxIdx`.', 'Multiply `height * max(abs(idx - minIdx), abs(idx - maxIdx))`.'] },
    { rank: 4, name: 'Monotonic Envelope Pre-filter', tier: 'Alternative', time: 'O(n)', space: 'O(n)', idea: 'Only strictly increasing prefix walls and strictly decreasing suffix walls can be optimal endpoints.', whyUse: 'Highlights why non-increasing interior walls never win.', steps: ['Collect left envelope.', 'Collect right envelope.', 'Two-pointer scan.'] },
    { rank: 5, name: 'Two Pointers Converging Inward', tier: 'Optimal', time: 'O(n)', space: 'O(1)', idea: 'Start at `0` and `n - 1` and advance whichever wall is shorter.', whyUse: 'Optimal single-pass O(n) / O(1) solution.', steps: ['Compute area.', 'If `h[l] < h[r]` do `l++`, else `r--`.'] },
    { rank: 6, name: 'Two Pointers + Fast Skip Lower Walls', tier: 'Optimal', time: 'O(n)', space: 'O(1)', idea: 'After moving the shorter side, fast-forward past consecutive bars that are even shorter than the bar just discarded.', whyUse: 'Avoids redundant area multiplications in practice.', steps: ['Save `minH = min(h[l], h[r])`.', 'Skip `l++` while `h[l] <= minH` and `r--` while `h[r] <= minH`.'] },
  ],

  'arr-stock-best-profit': [
    { rank: 1, name: 'All Buy-Sell Pairs', tier: 'Brute Force', time: 'O(n²)', space: 'O(1)', idea: 'Try every `buy < sell` pair and record `max(prices[sell] - prices[buy])`.', whyUse: 'Baseline definition.', steps: ['Loop `buy` and `sell > buy`.', 'Track max difference.'] },
    { rank: 2, name: 'Suffix Max Array', tier: 'Better', time: 'O(n)', space: 'O(n)', idea: 'Precompute `futureMax[i]` = highest price on or after day `i`, then maximize `futureMax[i] - prices[i]`.', whyUse: 'Very intuitive right-to-left alternative.', steps: ['Build `futureMax[]` backward.', 'Compute `max(futureMax[i] - prices[i])`.'] },
    { rank: 3, name: 'Kadane on Daily Price Differences', tier: 'Alternative', time: 'O(n)', space: 'O(1)', idea: 'Convert prices into daily deltas `diff[i] = prices[i] - prices[i-1]` and run Kadane’s max subarray!', whyUse: 'Shows deep equivalence between Stock Profit and Max Subarray.', steps: ['Accumulate `cur = max(0, cur + prices[i] - prices[i-1])`.', 'Track `best = max(best, cur)`.'] },
    { rank: 4, name: 'Two Pointers (Buy & Sell Cursors)', tier: 'Optimal', time: 'O(n)', space: 'O(1)', idea: 'Keep `buy = 0`, `sell = 1`; whenever `prices[sell] < prices[buy]`, jump `buy = sell`.', whyUse: 'Visual two-pointer framing of greedy tracking.', steps: ['If `prices[sell] > prices[buy]`, update profit.', 'Else set `buy = sell`.', 'Increment `sell`.'] },
    { rank: 5, name: 'DP State Machine (Hold / Cash)', tier: 'Alternative', time: 'O(n)', space: 'O(1)', idea: 'Track `bestHold = max(bestHold, -price)` and `bestCash = max(bestCash, bestHold + price)`.', whyUse: 'Generalizes cleanly to cooldown, fee, and k-transaction stock problems!', steps: ['Update `hold` and `cash` each day.', 'Return `cash`.'] },
    { rank: 6, name: 'Single-Pass Running Min (Optimal)', tier: 'Optimal', time: 'O(n)', space: 'O(1)', idea: 'Track `minPrice` seen before today and update `maxProfit = max(maxProfit, price - minPrice)`.', whyUse: 'Cleanest 5-line O(n) / O(1) interview solution.', steps: ['Update `minPrice`.', 'Update `maxProfit`.'] },
  ],
};

const TOPIC_TEMPLATES: Record<string, (title: string) => ApproachOption[]> = {
  Arrays: (title) => [
    { rank: 1, name: 'Nested Loops / Subarray Enumeration', tier: 'Brute Force', time: 'O(n²)', space: 'O(1)', idea: `Generate all index pairs or subarrays for "${title}" and evaluate each directly.`, whyUse: 'Validates edge cases on small samples before optimizing.', steps: ['Run outer loop `i` and inner loop `j`.', 'Check condition and update best answer.'] },
    { rank: 2, name: 'Sorting + Linear Scan', tier: 'Better', time: 'O(n log n)', space: 'O(1)/O(n)', idea: 'Sort a copy (or in place) so equal values cluster and order becomes predictable.', whyUse: 'Turns unordered searches into monotonic scans.', steps: ['Sort input.', 'Scan once comparing neighbors or bounds.'] },
    { rank: 3, name: 'Hash Map / Hash Set Lookup', tier: 'Better', time: 'O(n)', space: 'O(n)', idea: 'Trade O(n) extra memory for O(1) average complement or frequency lookups.', whyUse: 'Eliminates nested lookups when order can be tracked via indices.', steps: ['Create Map/Set.', 'Lookup complement or count while iterating once.'] },
    { rank: 4, name: 'Prefix / Suffix Precomputation', tier: 'Alternative', time: 'O(n)', space: 'O(n)', idea: 'Precompute cumulative totals/extremes from left and right so range queries take O(1).', whyUse: 'Solves range-product, rain-water, and subarray-sum queries cleanly.', steps: ['Build prefix pass.', 'Build suffix or query pass.'] },
    { rank: 5, name: 'Two Pointers / Sliding Window', tier: 'Optimal', time: 'O(n)', space: 'O(1)', idea: 'Maintain converging `(l, r)` or expanding window `[l..r]` updating aggregates incrementally.', whyUse: 'Optimal O(n) time and O(1) extra space for contiguous or sorted arrays.', steps: ['Initialize `l` and `r`.', 'Expand/shrink pointers maintaining the problem invariant.'] },
    { rank: 6, name: 'In-Place / Bitwise / Kadane Optimal', tier: 'Optimal', time: 'O(n)', space: 'O(1)', idea: 'Use index-marking, XOR invariants, or Kadane state updates directly inside scalar variables.', whyUse: 'Achieves strict O(1) extra space without cloning.', steps: ['Maintain running state scalar(s).', 'Mutate/evaluate in single pass.'] },
  ],

  Strings: (title) => [
    { rank: 1, name: 'All Substrings Brute Check', tier: 'Brute Force', time: 'O(n³)', space: 'O(n)', idea: `Extract every substring (i, j) in "${title}" and validate directly.`, whyUse: 'Reference baseline to test small inputs.', steps: ['Loop start `i` and end `j`.', 'Check substring property.'] },
    { rank: 2, name: 'Sorting Characters', tier: 'Better', time: 'O(n log n)', space: 'O(n)', idea: 'Sort character arrays to normalize anagrams or canonicalize keys.', whyUse: 'Simplifies grouping/comparison without manual counting.', steps: ['Split string to chars, sort, join.'] },
    { rank: 3, name: '26-Slot Frequency Array / Map', tier: 'Optimal', time: 'O(n)', space: 'O(1)', idea: 'Count ASCII character occurrences in a fixed-size array.', whyUse: 'O(n) time with constant O(26) memory.', steps: ['Increment counts for first string / window.', 'Decrement or match target counts.'] },
    { rank: 4, name: 'Two Pointers / Expand Around Center', tier: 'Optimal', time: 'O(n) / O(n²)', space: 'O(1)', idea: 'Compare mirrored ends inward or expand odd/even centers for palindromes.', whyUse: 'Zero substring allocations.', steps: ['Place `l` and `r`.', 'Compare characters while moving pointers.'] },
    { rank: 5, name: 'Variable Sliding Window', tier: 'Optimal', time: 'O(n)', space: 'O(k)', idea: 'Expand right pointer `r` and shrink left `l` whenever window validity breaks.', whyUse: 'Solves substring window & replacement problems in linear time.', steps: ['Add `s[r]` to window map.', 'Shrink `l` while invalid.', 'Update best window.'] },
    { rank: 6, name: 'Rolling Hash / KMP / DP Table', tier: 'Alternative', time: 'O(n) / O(n·m)', space: 'O(m)', idea: 'Use LPS prefix-function (KMP), Rabin-Karp hashing, or 2D DP for pattern matching.', whyUse: 'Handles exact/wildcard pattern matching without backtracking.', steps: ['Precompute prefix/DP table.', 'Match characters incrementally.'] },
  ],

  '2D Arrays': (title) => [
    { rank: 1, name: 'Auxiliary Copy Matrix', tier: 'Brute Force', time: 'O(R·C)', space: 'O(R·C)', idea: `Clone the matrix for "${title}" so reads never clash with in-place writes.`, whyUse: 'Avoids side-effect bugs on first attempt.', steps: ['Copy grid.', 'Read original, write clone.'] },
    { rank: 2, name: 'Row & Column Marker Sets', tier: 'Better', time: 'O(R·C)', space: 'O(R + C)', idea: 'Track flagged rows and columns in two small arrays/sets instead of a full R×C copy.', whyUse: 'Cuts space from O(R·C) down to O(R + C).', steps: ['Record row/col flags.', 'Apply updates in pass 2.'] },
    { rank: 3, name: '4-Boundary Simulation (Top/Bottom/Left/Right)', tier: 'Optimal', time: 'O(R·C)', space: 'O(1)', idea: 'Shrink four boundary pointers layer by layer for spiral/diagonal/ring traversals.', whyUse: 'Clean O(1) space traversal.', steps: ['Loop `top <= bottom && left <= right`.', 'Shrink each boundary after its pass.'] },
    { rank: 4, name: 'Transpose + Reverse Rows (In-Place Rotation)', tier: 'Optimal', time: 'O(n²)', space: 'O(1)', idea: 'Swap `(r, c)` with `(c, r)` then reverse each row for 90° rotation.', whyUse: 'Zero extra matrix allocation.', steps: ['Transpose upper triangle.', 'Reverse each row.'] },
    { rank: 5, name: 'Grid DFS / Flood Fill', tier: 'Optimal', time: 'O(R·C)', space: 'O(R·C)', idea: 'Explore 4 orthogonal neighbors recursively marking visited cells.', whyUse: 'Ideal for islands, word search, and surrounded regions.', steps: ['Check bounds + visited.', 'Recurse in 4 directions.'] },
    { rank: 6, name: 'First Row & Col In-Place Sentinel', tier: 'Optimal', time: 'O(R·C)', space: 'O(1)', idea: 'Reuse row 0 and col 0 as marker flags to achieve strict O(1) extra space.', whyUse: 'Optimal space upgrade for Set Matrix Zeroes.', steps: ['Record row0/col0 flags.', 'Mark interior cells in row0/col0.', 'Zero out from flags.'] },
  ],
};

function buildGenericTopicApproaches(topic: string, title: string): ApproachOption[] {
  const fn = TOPIC_TEMPLATES[topic];
  if (fn) return fn(title);

  return [
    { rank: 1, name: 'Exhaustive Brute Force', tier: 'Brute Force', time: 'O(n²) / O(2^n)', space: 'O(1) / O(n)', idea: `Enumerate all candidate states for "${title}" directly from the problem definition.`, whyUse: 'Confirms you understand all constraints and edge cases.', steps: ['Write straightforward nested/recursive search.', 'Verify on sample inputs.'] },
    { rank: 2, name: 'Sort / Preprocess First', tier: 'Better', time: 'O(n log n)', space: 'O(n)', idea: `Order the elements in "${topic}" so greedy choices or binary searches become valid.`, whyUse: 'Eliminates redundant comparisons on unsorted inputs.', steps: ['Sort input by key metric.', 'Scan once from left to right.'] },
    { rank: 3, name: 'Hashing / Memoization Cache', tier: 'Better', time: 'O(n)', space: 'O(n)', idea: 'Store visited states, frequencies, or subproblem results in a Map/Set.', whyUse: 'Eliminates repeated lookups or overlapping recursive calls.', steps: ['Define cache key.', 'Check cache before computing.', 'Store computed value.'] },
    { rank: 4, name: `${topic} Core Data Structure`, tier: 'Optimal', time: 'O(n) / O(n log n)', space: 'O(n)', idea: `Apply the signature ${topic} tool (e.g., pointers, heap, stack/queue, traversal, or DP table).`, whyUse: 'Matches the exact structural invariant of the problem.', steps: [`Initialize ${topic} structure.`, 'Process elements maintaining invariant.'] },
    { rank: 5, name: 'Iterative / Bottom-Up Refinement', tier: 'Optimal', time: 'Optimal', space: 'Reduced', idea: 'Convert recursion to an explicit stack, queue, or bottom-up loop to eliminate stack overflow risk.', whyUse: 'Production-safe memory profile for large constraints.', steps: ['Replace recursive call stack with loop + explicit state.'] },
    { rank: 6, name: 'Space-Optimized / In-Place Optimal', tier: 'Optimal', time: 'Optimal', space: 'O(1) / Minimal', idea: 'Compress auxiliary arrays/tables down to rolling variables or in-place pointer updates.', whyUse: 'Top interview follow-up for minimal memory footprint.', steps: ['Identify which previous states are actually read.', 'Drop older storage.'] },
  ];
}

export function getApproachesForProblem(problem: Problem): ApproachOption[] {
  if (problem.approaches && problem.approaches.length >= 5) {
    return problem.approaches;
  }
  if (PROBLEM_APPROACHES[problem.id]) {
    return PROBLEM_APPROACHES[problem.id];
  }
  const topicLabel =
    problem.topicId === 'arrays'
      ? 'Arrays'
      : problem.topicId === 'strings'
      ? 'Strings'
      : problem.topicId;
  return buildGenericTopicApproaches(topicLabel, problem.title);
}

export function getApproachesForSheetQuestion(q: SheetQuestion): ApproachOption[] {
  if (q.approaches && q.approaches.length >= 5) return q.approaches;
  return buildGenericTopicApproaches(q.topic, q.title);
}
