import { Problem } from '../../types/dsa';

export const ARRAYS_PART_1: Problem[] = [
  {
    id: 'arr-pair-sum-indices',
    slug: 'pair-sum-indices',
    title: 'Pair Sum Indices',
    topicId: 'arrays',
    difficulty: 'Easy',
    patterns: ['Hashing Lookup', 'Array Scan'],
    tags: ['Hash Map', 'Single Pass', 'Interviews'],
    xpReward: 100,
    estimatedMinutes: 12,
    description:
      'Given an array of integers `nums` and an integer `target`, return the two distinct indices `[i, j]` (`i < j`) whose values add up to `target`. Exactly one valid pair is guaranteed to exist in every input, and you may not use the same index twice.',
    examples: [
      {
        input: 'nums = [2, 7, 11, 15], target = 9',
        output: '[0, 1]',
        explanation: 'nums[0] + nums[1] = 2 + 7 = 9.',
      },
      {
        input: 'nums = [4, 1, 9, 3], target = 7',
        output: '[0, 3]',
        explanation: 'nums[0] + nums[3] = 4 + 3 = 7.',
      },
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i], target <= 10^9',
      'Exactly one valid pair exists per test case',
    ],
    conceptExplanation:
      'Instead of checking every pair with two nested loops (which takes O(n²) steps), we remember numbers we have already walked past inside a Hash Map. For each new number `x`, we immediately ask: "Have I already seen `target - x`?" Because hash map lookup averages O(1), the whole search finishes in a single left-to-right pass.',
    conceptTakeaways: [
      'Turn pair-search ("find a + b = target") into complement lookup ("is target - b already seen?").',
      'Store value → index AFTER checking for the complement so an element never pairs with itself.',
      'Trades O(n) extra memory for a huge speedup from O(n²) down to O(n).',
    ],
    logicBreakdown: {
      whatIsAsked: 'Return the sorted pair of indices whose values add up to target.',
      approach: 'Maintain a hash map `seen` mapping each visited value to its index while scanning once from left to right.',
      whyItWorks:
        'When we reach the second element `b` of the true answer `(a, b)`, element `a = target - b` was already visited and saved in `seen`, so we discover the pair immediately.',
      walkthrough: [
        'Initialize an empty hash map `seen = {}`.',
        'At each index `i`, compute `need = target - nums[i]`.',
        'If `need` is already a key in `seen`, return `[seen[need], i]`.',
        'Otherwise store `seen[nums[i]] = i` and move `i` forward.',
      ],
    },
    complexity: {
      time: 'O(n)',
      timeExplanation: 'We inspect each element of `nums` at most once, with average O(1) hash map lookups and inserts.',
      space: 'O(n)',
      spaceExplanation: 'In the worst case, the hash map stores up to n - 1 entries before finding the pair on the last element.',
      exampleNote: 'For 10,000 elements, one pass uses ~10,000 checks instead of ~50,000,000 pair checks!',
    },
    codeSolutions: {
      javascript: `function pairSumIndices(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}`,
      python: `def pair_sum_indices(nums, target):
    seen = {}
    for i, value in enumerate(nums):
        need = target - value
        if need in seen:
            return [seen[need], i]
        seen[value] = i
    return []`,
      cpp: `vector<int> pairSumIndices(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < nums.size(); i++) {
        int need = target - nums[i];
        if (seen.count(need)) {
            return {seen[need], i};
        }
        seen[nums[i]] = i;
    }
    return {};
}`,
      java: `public int[] pairSumIndices(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int need = target - nums[i];
        if (seen.containsKey(need)) {
            return new int[] { seen.get(need), i };
        }
        seen.put(nums[i], i);
    }
    return new int[0];
}`,
    },
    variableNotes: [
      { name: 'seen', role: 'Hash map storing previously visited number → its array index.' },
      { name: 'i', role: 'Current scan index moving from 0 to nums.length - 1.' },
      { name: 'need', role: 'Complement value (target - nums[i]) required to complete the pair.' },
    ],
    whyUsed: [
      { item: 'new Map() / dict', why: 'Gives O(1) average lookup by value so we check if `need` exists instantly.', vsAlternative: 'Avoids nested `for` loops or `nums.indexOf(need)` which take O(n²).' },
      { item: 'seen.has(need) before seen.set()', why: 'Guarantees index `i` never pairs with itself when `nums[i] * 2 === target`.', vsAlternative: 'Pre-filling the map first would need extra index-equality checks.' },
      { item: 'target - nums[i]', why: 'Converts "find two unknowns" into a single exact key lookup.', vsAlternative: 'Testing all pairs costs n(n-1)/2 additions.' },
    ],
    starterCode: {
      javascript: `function pairSumIndices(nums, target) {
  // Return [i, j] with i < j where nums[i] + nums[j] === target
  
}`,
      python: `def pair_sum_indices(nums, target):
    # Return [i, j] with i < j where nums[i] + nums[j] == target
    pass`,
      cpp: `vector<int> pairSumIndices(vector<int>& nums, int target) {
    // Return {i, j} with i < j where nums[i] + nums[j] == target
    return {};
}`,
      java: `public int[] pairSumIndices(int[] nums, int target) {
    // Return new int[]{i, j} where nums[i] + nums[j] == target
    return new int[0];
}`,
    },
    functionName: 'pairSumIndices',
    testCases: [
      { id: 'tc1', name: 'Classic pair at start', inputDisplay: 'nums = [2, 7, 11, 15], target = 9', args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { id: 'tc2', name: 'Pair spanning array', inputDisplay: 'nums = [4, 1, 9, 3], target = 7', args: [[4, 1, 9, 3], 7], expected: [0, 3] },
      { id: 'tc3', name: 'Duplicate numbers', inputDisplay: 'nums = [5, 5, 2], target = 10', args: [[5, 5, 2], 10], expected: [0, 1] },
      { id: 'tc4', name: 'Negative integers', inputDisplay: 'nums = [-3, 4, 3, 90], target = 0', args: [[-3, 4, 3, 90], 0], expected: [0, 2], hidden: true },
    ],
    steps: [
      {
        title: 'Initialize Hash Map',
        description: 'We start with an empty map `seen` and target = 9. Our input array is [3, 11, 6, 2, 7].',
        array: [3, 11, 6, 2, 7],
        pointers: [],
        variables: { target: 9, i: '-', need: '-' },
        structureView: { label: 'seen (value → index)', entries: [] },
        badge: { text: 'Ready to scan', tone: 'info' },
        codeLine: { javascript: 2, python: 2, cpp: 2, java: 2 },
      },
      {
        title: 'Visit index 0 (value 3)',
        description: 'Compute need = 9 - 3 = 6. Is 6 inside `seen`? No, so store 3 → 0 in the map.',
        array: [3, 11, 6, 2, 7],
        highlightIndices: [0],
        pointers: [{ index: 0, label: 'i', color: 'purple' }],
        variables: { target: 9, i: 0, 'nums[i]': 3, need: 6 },
        structureView: { label: 'seen (value → index)', entries: [{ key: '3', value: '0', highlight: true }] },
        badge: { text: '6 not found — stored 3 → 0', tone: 'info' },
        codeLine: { javascript: 8, python: 7, cpp: 8, java: 8 },
        predictionPrompt: {
          question: 'At i = 0 (nums[0] = 3, target = 9), what complement value do we look for in `seen`?',
          options: ['3', '6', '9', '12'],
          correctIndex: 1,
          hint: 'Subtract the current element from target: 9 - 3.',
        },
      },
      {
        title: 'Visit index 1 (value 11)',
        description: 'Compute need = 9 - 11 = -2. Is -2 inside `seen`? No, store 11 → 1.',
        array: [3, 11, 6, 2, 7],
        highlightIndices: [1],
        pointers: [{ index: 1, label: 'i', color: 'purple' }],
        variables: { target: 9, i: 1, 'nums[i]': 11, need: -2 },
        structureView: {
          label: 'seen (value → index)',
          entries: [
            { key: '3', value: '0' },
            { key: '11', value: '1', highlight: true },
          ],
        },
        badge: { text: '-2 not found — stored 11 → 1', tone: 'info' },
        codeLine: { javascript: 4, python: 4, cpp: 4, java: 4 },
      },
      {
        title: 'Visit index 2 (value 6) — Match!',
        description: 'Compute need = 9 - 6 = 3. Check `seen`: key 3 exists at index 0! Return [0, 2].',
        array: [3, 11, 6, 2, 7],
        foundIndices: [0, 2],
        arc: { from: 0, to: 2, label: '3 + 6 = 9', color: '#10B981' },
        pointers: [
          { index: 0, label: 'seen', color: 'emerald' },
          { index: 2, label: 'i', color: 'cyan' },
        ],
        variables: { target: 9, i: 2, 'nums[i]': 6, need: 3, answer: '[0, 2]' },
        structureView: {
          label: 'seen (value → index)',
          entries: [
            { key: '3', value: '0', highlight: true },
            { key: '11', value: '1' },
          ],
        },
        badge: { text: '3 + 6 = 9 ✓ Pair Found!', tone: 'success' },
        codeLine: { javascript: 6, python: 6, cpp: 6, java: 6 },
        predictionPrompt: {
          question: 'Now i = 2 and nums[2] = 6. What does the algorithm do next?',
          options: [
            'Store 6 → 2 and continue scanning',
            'Return [0, 2] immediately because 3 is in `seen`',
            'Return [2, 0] because i is checked first',
            'Skip index 2 because 6 is even',
          ],
          correctIndex: 1,
          hint: 'Check if need = 9 - 6 = 3 is already inside `seen`.',
        },
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Why do we check `seen` BEFORE inserting `nums[i]`?',
        options: [
          'To keep the hash map sorted',
          'So an element cannot pair with itself when nums[i] * 2 === target',
          'To save memory in the array',
          'Because JavaScript Maps cannot overwrite keys',
        ],
        correctIndex: 1,
        explanation: 'Checking first prevents using index `i` twice (e.g., target = 6 and nums[i] = 3).',
      },
      {
        id: 'q2',
        question: 'What is the average time complexity of the Hash Map approach?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctIndex: 2,
        explanation: 'We perform one linear scan with average O(1) lookup/insertion per element.',
      },
      {
        id: 'q3',
        question: 'What does the map store as its KEY and VALUE?',
        options: [
          'index → value',
          'value → index',
          'target → complement',
          'sum → count',
        ],
        correctIndex: 1,
        explanation: 'We look up by complement value, and need its index back to construct [seen[need], i].',
      },
    ],
  },

  {
    id: 'arr-find-peak-signal',
    slug: 'find-peak-signal',
    title: 'Highest Signal Reading',
    topicId: 'arrays',
    difficulty: 'Easy',
    patterns: ['Linear Scan', 'Running Best'],
    tags: ['Fundamentals', 'Warmup'],
    xpReward: 60,
    estimatedMinutes: 6,
    description:
      'A sensor logs signal strengths inside a non-empty integer array `readings`. Return the maximum value recorded in the array without calling built-in sorting helpers.',
    examples: [
      { input: 'readings = [14, 29, 8, 42, 19]', output: '42', explanation: '42 at index 3 is strictly larger than all other elements.' },
      { input: 'readings = [-12, -5, -20, -3]', output: '-3', explanation: 'Among negative numbers, -3 is the greatest.' },
    ],
    constraints: ['1 <= readings.length <= 10^5', '-10^9 <= readings[i] <= 10^9'],
    conceptExplanation:
      'Tracking a "running champion" is the foundational array invariant. Start by assuming index 0 is the highest reading, then challenge it against every remaining element. After the scan ends, the invariant guarantees no larger element was missed.',
    conceptTakeaways: [
      'Initialize `best` to `readings[0]`, never `0`, so all-negative arrays still work.',
      'Scanning once without sorting keeps time O(n) instead of O(n log n).',
    ],
    logicBreakdown: {
      whatIsAsked: 'Find the single largest integer inside an unsorted array.',
      approach: 'Initialize `best = readings[0]` and iterate from index 1 onward, replacing `best` whenever a larger reading appears.',
      whyItWorks: 'Loop invariant: after checking index `i`, `best` holds the maximum among `readings[0..i]`.',
      walkthrough: [
        'Assume the first reading is the current maximum.',
        'Walk `i` from 1 to length - 1.',
        'Whenever `readings[i] > best`, update `best = readings[i]`.',
        'Return `best` after the final index.',
      ],
    },
    complexity: {
      time: 'O(n)',
      timeExplanation: 'Every element after index 0 is examined once.',
      space: 'O(1)',
      spaceExplanation: 'Only two scalar variables (`best` and `i`) are allocated.',
    },
    codeSolutions: {
      javascript: `function maxSignalReading(readings) {
  let best = readings[0];
  for (let i = 1; i < readings.length; i++) {
    if (readings[i] > best) {
      best = readings[i];
    }
  }
  return best;
}`,
      python: `def max_signal_reading(readings):
    best = readings[0]
    for i in range(1, len(readings)):
        if readings[i] > best:
            best = readings[i]
    return best`,
      cpp: `int maxSignalReading(vector<int>& readings) {
    int best = readings[0];
    for (int i = 1; i < readings.size(); i++) {
        if (readings[i] > best) {
            best = readings[i];
        }
    }
    return best;
}`,
      java: `public int maxSignalReading(int[] readings) {
    int best = readings[0];
    for (int i = 1; i < readings.length; i++) {
        if (readings[i] > best) {
            best = readings[i];
        }
    }
    return best;
}`,
    },
    variableNotes: [
      { name: 'best', role: 'Largest reading observed so far.' },
      { name: 'i', role: 'Current index being compared against best.' },
    ],
    whyUsed: [
      { item: 'best = readings[0]', why: 'Uses an actual array element as the starting champion so negative-only arrays work.', vsAlternative: 'Starting at `0` fails on `[-12, -5, -20]` by returning `0`.' },
      { item: 'Single for-loop scan', why: 'Finds the max in one O(n) pass with O(1) extra memory.', vsAlternative: 'Avoids calling `.sort()`, which costs O(n log n) and mutates order.' },
    ],
    starterCode: {
      javascript: `function maxSignalReading(readings) {
  // Return the largest number in readings
  
}`,
      python: `def max_signal_reading(readings):
    pass`,
      cpp: `int maxSignalReading(vector<int>& readings) {
    return 0;
}`,
      java: `public int maxSignalReading(int[] readings) {
    return 0;
}`,
    },
    functionName: 'maxSignalReading',
    testCases: [
      { id: 'tc1', name: 'Mixed positives', inputDisplay: 'readings = [14, 29, 8, 42, 19]', args: [[14, 29, 8, 42, 19]], expected: 42 },
      { id: 'tc2', name: 'All negatives', inputDisplay: 'readings = [-12, -5, -20, -3]', args: [[-12, -5, -20, -3]], expected: -3 },
      { id: 'tc3', name: 'Single reading', inputDisplay: 'readings = [7]', args: [[7]], expected: 7 },
      { id: 'tc4', name: 'Duplicate maximums', inputDisplay: 'readings = [10, 50, 50, 2]', args: [[10, 50, 50, 2]], expected: 50, hidden: true },
    ],
    steps: [
      {
        title: 'Seed Running Maximum',
        description: 'Start by assigning best = readings[0] = 14.',
        array: [14, 29, 8, 42, 19],
        foundIndices: [0],
        pointers: [{ index: 0, label: 'best', color: 'emerald' }],
        variables: { best: 14, i: '-' },
        badge: { text: 'Initial best = 14', tone: 'info' },
        codeLine: { javascript: 2, python: 2, cpp: 2, java: 2 },
      },
      {
        title: 'Compare index 1 (29 vs 14)',
        description: '29 > 14, so we promote 29 to be our new running maximum.',
        array: [14, 29, 8, 42, 19],
        compareIndices: [0, 1],
        foundIndices: [1],
        pointers: [{ index: 1, label: 'i / best', color: 'emerald' }],
        variables: { best: 29, i: 1, 'readings[i]': 29 },
        badge: { text: 'New best: 29!', tone: 'success' },
        codeLine: { javascript: 5, python: 5, cpp: 5, java: 5 },
      },
      {
        title: 'Compare index 2 (8 vs 29)',
        description: '8 is not greater than 29, so `best` stays 29.',
        array: [14, 29, 8, 42, 19],
        highlightIndices: [2],
        foundIndices: [1],
        pointers: [
          { index: 1, label: 'best', color: 'emerald' },
          { index: 2, label: 'i', color: 'purple' },
        ],
        variables: { best: 29, i: 2, 'readings[i]': 8 },
        badge: { text: '8 <= 29 — keep best', tone: 'info' },
        codeLine: { javascript: 4, python: 4, cpp: 4, java: 4 },
      },
      {
        title: 'Compare index 3 (42 vs 29)',
        description: '42 > 29, so `best` updates to 42.',
        array: [14, 29, 8, 42, 19],
        foundIndices: [3],
        pointers: [{ index: 3, label: 'i / best', color: 'emerald' }],
        variables: { best: 42, i: 3, 'readings[i]': 42 },
        badge: { text: 'New best: 42!', tone: 'success' },
        codeLine: { javascript: 5, python: 5, cpp: 5, java: 5 },
      },
      {
        title: 'Compare index 4 (19 vs 42) — Done',
        description: '19 <= 42. Loop finishes and returns 42.',
        array: [14, 29, 8, 42, 19],
        foundIndices: [3],
        highlightIndices: [4],
        pointers: [
          { index: 3, label: 'answer', color: 'emerald' },
          { index: 4, label: 'i', color: 'purple' },
        ],
        variables: { best: 42, i: 4, return: 42 },
        badge: { text: 'Maximum Found: 42 ✓', tone: 'success' },
        codeLine: { javascript: 8, python: 6, cpp: 8, java: 8 },
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Why would initializing `best = 0` fail on `[-12, -5, -20]`?',
        options: [
          'It would throw a syntax error',
          'It would wrongly return 0 instead of -5',
          'Negative numbers cannot be compared with >',
          'It would cause an infinite loop',
        ],
        correctIndex: 1,
        explanation: 'Zero is larger than every negative element, even though zero never appears in the array.',
      },
      {
        id: 'q2',
        question: 'How much extra memory does this scan use?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctIndex: 0,
        explanation: 'Only constant extra variables (`best` and `i`) are needed.',
      },
      {
        id: 'q3',
        question: 'Why avoid sorting just to find the maximum?',
        options: [
          'Sorting takes O(n log n) instead of O(n)',
          'Sorting cannot handle negative numbers',
          'Sorting only works on strings',
          'Sorting modifies nothing',
        ],
        correctIndex: 0,
        explanation: 'A single linear scan is asymptotically faster and leaves the input array intact.',
      },
    ],
  },

  {
    id: 'arr-compact-zeroes',
    slug: 'compact-zeroes',
    title: 'Compact Zero Markers',
    topicId: 'arrays',
    difficulty: 'Easy',
    patterns: ['Two Pointers', 'In-Place Swap'],
    tags: ['In-Place', 'Stable Order'],
    xpReward: 110,
    estimatedMinutes: 12,
    description:
      'Given an integer array `nums`, move all `0` values to the end while preserving the relative order of all non-zero elements. Modify the array in place and return it.',
    examples: [
      { input: 'nums = [0, 3, 0, 12, 5]', output: '[3, 12, 5, 0, 0]', explanation: '3, 12, and 5 stay in their exact original order.' },
      { input: 'nums = [0, 0, 1]', output: '[1, 0, 0]' },
    ],
    constraints: ['1 <= nums.length <= 10^4', 'Do not allocate a copy of the array'],
    conceptExplanation:
      'Think of two workers sweeping across the array. The `write` pointer marks the next slot where a non-zero belongs, while the `read` pointer scouts ahead. Every time `read` finds a non-zero value, it swaps with `write` and advances `write`.',
    conceptTakeaways: [
      'Everything strictly to the left of `write` is guaranteed to be non-zero in original order.',
      'Everything between `write` and `read` is guaranteed to be zeroes.',
    ],
    logicBreakdown: {
      whatIsAsked: 'Partition non-zero elements to the front stably and push zeroes to the back in O(1) space.',
      approach: 'Use slow pointer `write = 0` and fast pointer `read = 0..n-1`. Swap when `nums[read] !== 0`.',
      whyItWorks: 'Because `read` visits non-zero elements from left to right and places each at `write++`, relative order is automatically preserved.',
      walkthrough: [
        'Start `write = 0`.',
        'Scan `read` across every index.',
        'If `nums[read] !== 0`, swap `nums[write]` and `nums[read]`, then increment `write`.',
        'Return the compacted array.',
      ],
    },
    complexity: {
      time: 'O(n)',
      timeExplanation: 'Both pointers advance forward at most n times.',
      space: 'O(1)',
      spaceExplanation: 'All swaps happen directly inside the input array.',
    },
    codeSolutions: {
      javascript: `function compactZeroes(nums) {
  let write = 0;
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      [nums[write], nums[read]] = [nums[read], nums[write]];
      write++;
    }
  }
  return nums;
}`,
      python: `def compact_zeroes(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1
    return nums`,
      cpp: `vector<int> compactZeroes(vector<int>& nums) {
    int write = 0;
    for (int read = 0; read < nums.size(); read++) {
        if (nums[read] != 0) {
            swap(nums[write], nums[read]);
            write++;
        }
    }
    return nums;
}`,
      java: `public int[] compactZeroes(int[] nums) {
    int write = 0;
    for (int read = 0; read < nums.length; read++) {
        if (nums[read] != 0) {
            int temp = nums[write];
            nums[write] = nums[read];
            nums[read] = temp;
            write++;
        }
    }
    return nums;
}`,
    },
    variableNotes: [
      { name: 'write', role: 'Next available position at the front for a non-zero element.' },
      { name: 'read', role: 'Fast scanner examining every element once.' },
    ],
    whyUsed: [
      { item: 'Two Pointers (write & read)', why: 'Separates non-zeroes and zeroes in-place in O(1) memory while preserving relative order.', vsAlternative: 'Creating a second array uses O(n) extra space; `.splice()` inside a loop costs O(n²).' },
      { item: 'Destructuring swap [a, b] = [b, a]', why: 'Exchanges two slots cleanly in place without copying the array.', vsAlternative: 'Deleting and pushing changes indices unpredictably.' },
    ],
    starterCode: {
      javascript: `function compactZeroes(nums) {
  // Move all zeroes to the end in-place and return nums
  
}`,
      python: `def compact_zeroes(nums):
    pass`,
      cpp: `vector<int> compactZeroes(vector<int>& nums) {
    return nums;
}`,
      java: `public int[] compactZeroes(int[] nums) {
    return nums;
}`,
    },
    functionName: 'compactZeroes',
    testCases: [
      { id: 'tc1', name: 'Mixed zeroes', inputDisplay: 'nums = [0, 3, 0, 12, 5]', args: [[0, 3, 0, 12, 5]], expected: [3, 12, 5, 0, 0] },
      { id: 'tc2', name: 'Leading zeroes', inputDisplay: 'nums = [0, 0, 1]', args: [[0, 0, 1]], expected: [1, 0, 0] },
      { id: 'tc3', name: 'No zeroes', inputDisplay: 'nums = [4, 2, 9]', args: [[4, 2, 9]], expected: [4, 2, 9] },
      { id: 'tc4', name: 'All zeroes', inputDisplay: 'nums = [0, 0, 0]', args: [[0, 0, 0]], expected: [0, 0, 0], hidden: true },
    ],
    steps: [
      {
        title: 'Start Both Pointers at 0',
        description: 'Input [0, 3, 0, 12, 5]. Both `write` and `read` begin at index 0.',
        array: [0, 3, 0, 12, 5],
        pointers: [
          { index: 0, label: 'w / r', color: 'cyan' },
        ],
        variables: { write: 0, read: 0 },
        badge: { text: 'nums[0] is 0 — skip swap', tone: 'info' },
        codeLine: { javascript: 2, python: 2, cpp: 2, java: 2 },
      },
      {
        title: 'read = 1 sees 3 — Swap!',
        description: '3 is non-zero. Swap index 0 and index 1, then increment `write` to 1.',
        array: [3, 0, 0, 12, 5],
        swappedIndices: [0, 1],
        arc: { from: 0, to: 1, label: 'swap', color: '#8B5CF6' },
        pointers: [
          { index: 1, label: 'write', color: 'amber' },
          { index: 1, label: 'read', color: 'cyan' },
        ],
        variables: { write: 1, read: 1 },
        badge: { text: 'Swapped 3 into slot 0', tone: 'success' },
        codeLine: { javascript: 5, python: 5, cpp: 5, java: 6 },
        predictionPrompt: {
          question: 'When `read = 3` encounters value 12 in `[3, 0, 0, 12, 5]` while `write = 1`, which two indices swap?',
          options: ['Indices 0 and 3', 'Indices 1 and 3', 'Indices 2 and 3', 'No swap happens'],
          correctIndex: 1,
          hint: 'We always swap `write` (1) with `read` (3).',
        },
      },
      {
        title: 'read = 2 sees 0 — Skip',
        description: 'Value is 0, so `write` stays pinned at index 1 while `read` advances.',
        array: [3, 0, 0, 12, 5],
        highlightIndices: [2],
        pointers: [
          { index: 1, label: 'write', color: 'amber' },
          { index: 2, label: 'read', color: 'cyan' },
        ],
        variables: { write: 1, read: 2 },
        badge: { text: 'Zero skipped — write stays at 1', tone: 'warning' },
        codeLine: { javascript: 4, python: 4, cpp: 4, java: 4 },
      },
      {
        title: 'read = 3 sees 12 — Swap with write (1)',
        description: 'Swap indices 1 and 3. Now `[3, 12, 0, 0, 5]`, and `write` becomes 2.',
        array: [3, 12, 0, 0, 5],
        swappedIndices: [1, 3],
        arc: { from: 1, to: 3, label: 'swap', color: '#8B5CF6' },
        pointers: [
          { index: 2, label: 'write', color: 'amber' },
          { index: 3, label: 'read', color: 'cyan' },
        ],
        variables: { write: 2, read: 3 },
        badge: { text: 'Swapped 12 into slot 1', tone: 'success' },
        codeLine: { javascript: 5, python: 5, cpp: 5, java: 6 },
      },
      {
        title: 'read = 4 sees 5 — Final Swap!',
        description: 'Swap indices 2 and 4 to finish with `[3, 12, 5, 0, 0]`.',
        array: [3, 12, 5, 0, 0],
        foundIndices: [0, 1, 2],
        swappedIndices: [2, 4],
        arc: { from: 2, to: 4, label: 'swap', color: '#10B981' },
        pointers: [
          { index: 3, label: 'write', color: 'amber' },
          { index: 4, label: 'read', color: 'cyan' },
        ],
        variables: { write: 3, read: 4 },
        badge: { text: 'Compacted In-Place ✓', tone: 'success' },
        codeLine: { javascript: 9, python: 7, cpp: 9, java: 11 },
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What invariant holds for all indices `< write`?',
        options: [
          'They contain only zeroes',
          'They contain non-zero elements in their original relative order',
          'They are sorted in ascending order',
          'They have not been inspected yet',
        ],
        correctIndex: 1,
        explanation: 'Every time a non-zero is found left-to-right, it is placed directly at `write++`.',
      },
      {
        id: 'q2',
        question: 'What is the space complexity of the two-pointer swap approach?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctIndex: 0,
        explanation: 'No auxiliary array is created; swaps mutate `nums` in place.',
      },
      {
        id: 'q3',
        question: 'What happens if the input has zero zeroes (e.g., [4, 2, 9])?',
        options: [
          'It crashes with out-of-bounds',
          'write equals read at every step and the array stays [4, 2, 9]',
          'The array becomes reversed',
          'The last element turns into 0',
        ],
        correctIndex: 1,
        explanation: 'Every element is non-zero, so self-swaps leave the array unchanged.',
      },
    ],
  },

  {
    id: 'arr-best-subarray-sum',
    slug: 'best-subarray-sum',
    title: 'Best Subarray Sum (Kadane)',
    topicId: 'arrays',
    difficulty: 'Medium',
    patterns: ['Kadane / Greedy', 'Dynamic Subarray'],
    tags: ['Kadane', 'Classic Interview'],
    xpReward: 150,
    estimatedMinutes: 16,
    description:
      'Given an integer array `nums` representing daily profit or loss changes, find the contiguous non-empty subarray with the largest total sum and return that sum.',
    examples: [
      { input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5]', output: '6', explanation: 'Subarray [4, -1, 2, 1] sums to 6.' },
      { input: 'nums = [-5, -2, -8]', output: '-2', explanation: 'Must pick at least one element, so [-2] is best.' },
    ],
    constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    conceptExplanation:
      'At every index, ask one crisp question: "Should I extend the previous running streak, or start fresh right here?" If the running total behind me is negative, carrying it forward only drags my new total down — so resetting to `nums[i]` is always better.',
    conceptTakeaways: [
      'Kadane’s rule: `current = Math.max(nums[i], current + nums[i])`.',
      'Always update `best = Math.max(best, current)` so peaks before a drop are never lost.',
    ],
    logicBreakdown: {
      whatIsAsked: 'Compute the maximum sum among all contiguous subarrays of length ≥ 1.',
      approach: 'Maintain `current` (best sum ending at index `i`) and `best` (best sum anywhere so far).',
      whyItWorks: 'Optimal substructure: any maximum subarray ending at `i` either starts at `i` or appends `nums[i]` to the maximum subarray ending at `i - 1`.',
      walkthrough: [
        'Initialize both `current` and `best` to `nums[0]`.',
        'For each index `i` from 1 onward, set `current = max(nums[i], current + nums[i])`.',
        'Update `best = max(best, current)`.',
        'Return `best`.',
      ],
    },
    complexity: {
      time: 'O(n)',
      timeExplanation: 'Single forward pass doing constant work per index.',
      space: 'O(1)',
      spaceExplanation: 'Only two scalar variables (`current` and `best`) are tracked.',
    },
    codeSolutions: {
      javascript: `function bestSubarraySum(nums) {
  let current = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
}`,
      python: `def best_subarray_sum(nums):
    current = nums[0]
    best = nums[0]
    for x in nums[1:]:
        current = max(x, current + x)
        best = max(best, current)
    return best`,
      cpp: `int bestSubarraySum(vector<int>& nums) {
    int current = nums[0];
    int best = nums[0];
    for (int i = 1; i < nums.size(); i++) {
        current = max(nums[i], current + nums[i]);
        best = max(best, current);
    }
    return best;
}`,
      java: `public int bestSubarraySum(int[] nums) {
    int current = nums[0];
    int best = nums[0];
    for (int i = 1; i < nums.length; i++) {
        current = Math.max(nums[i], current + nums[i]);
        best = Math.max(best, current);
    }
    return best;
}`,
    },
    variableNotes: [
      { name: 'current', role: 'Maximum subarray sum ending specifically at index i.' },
      { name: 'best', role: 'Global maximum subarray sum found so far.' },
    ],
    whyUsed: [
      { item: 'Math.max(nums[i], current + nums[i])', why: 'Decides in O(1) whether extending a negative prefix hurts us or starting fresh at `nums[i]` is better.', vsAlternative: 'Checking every `(start, end)` subarray pair requires O(n²) or O(n³) time.' },
      { item: 'Separate `best` variable', why: 'Preserves the highest peak even if later negative numbers shrink `current`.', vsAlternative: 'Returning `current` at the end would miss peaks in the middle.' },
    ],
    starterCode: {
      javascript: `function bestSubarraySum(nums) {
  // Return the maximum sum of any contiguous non-empty subarray
  
}`,
      python: `def best_subarray_sum(nums):
    pass`,
      cpp: `int bestSubarraySum(vector<int>& nums) {
    return 0;
}`,
      java: `public int bestSubarraySum(int[] nums) {
    return 0;
}`,
    },
    functionName: 'bestSubarraySum',
    testCases: [
      { id: 'tc1', name: 'Classic mixed array', inputDisplay: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5]', args: [[-2, 1, -3, 4, -1, 2, 1, -5]], expected: 6 },
      { id: 'tc2', name: 'All negative', inputDisplay: 'nums = [-5, -2, -8]', args: [[-5, -2, -8]], expected: -2 },
      { id: 'tc3', name: 'Single element', inputDisplay: 'nums = [9]', args: [[9]], expected: 9 },
      { id: 'tc4', name: 'All positive', inputDisplay: 'nums = [2, 3, 4, 1]', args: [[2, 3, 4, 1]], expected: 10, hidden: true },
    ],
    steps: [
      {
        title: 'Seed current & best',
        description: 'Begin at index 0 with [-2, 1, -3, 4, -1, 2, 1]. Both `current` and `best` start at -2.',
        array: [-2, 1, -3, 4, -1, 2, 1],
        highlightIndices: [0],
        pointers: [{ index: 0, label: 'i', color: 'purple' }],
        variables: { current: -2, best: -2 },
        badge: { text: 'current = -2, best = -2', tone: 'info' },
        codeLine: { javascript: 2, python: 2, cpp: 2, java: 2 },
      },
      {
        title: 'i = 1 (value 1) — Restart!',
        description: 'Compare starting fresh (1) vs extending (-2 + 1 = -1). Restarting wins! current = 1, best = 1.',
        array: [-2, 1, -3, 4, -1, 2, 1],
        foundIndices: [1],
        pointers: [{ index: 1, label: 'i', color: 'emerald' }],
        variables: { current: 1, best: 1, extend: -1, restart: 1 },
        badge: { text: 'Restart streak at 1', tone: 'success' },
        codeLine: { javascript: 5, python: 5, cpp: 5, java: 5 },
      },
      {
        title: 'i = 2 (value -3) — Dip to -2',
        description: 'Extending gives 1 + (-3) = -2, better than -3 alone. `best` remains 1.',
        array: [-2, 1, -3, 4, -1, 2, 1],
        highlightIndices: [2],
        pointers: [{ index: 2, label: 'i', color: 'amber' }],
        variables: { current: -2, best: 1 },
        badge: { text: 'current dipped to -2 (best stays 1)', tone: 'warning' },
        codeLine: { javascript: 5, python: 5, cpp: 5, java: 5 },
      },
      {
        title: 'i = 3 (value 4) — Fresh Streak!',
        description: '4 > (-2 + 4 = 2), so drop the negative past and restart at 4. best becomes 4!',
        array: [-2, 1, -3, 4, -1, 2, 1],
        foundIndices: [3],
        pointers: [{ index: 3, label: 'start', color: 'emerald' }],
        variables: { current: 4, best: 4 },
        badge: { text: 'New streak started at 4!', tone: 'success' },
        codeLine: { javascript: 6, python: 6, cpp: 6, java: 6 },
      },
      {
        title: 'i = 4 (value -1) — Absorb Small Dip',
        description: 'Extending gives 4 + (-1) = 3 (still positive!). Keep extending.',
        array: [-2, 1, -3, 4, -1, 2, 1],
        foundIndices: [3, 4],
        pointers: [{ index: 4, label: 'i', color: 'cyan' }],
        variables: { current: 3, best: 4 },
        badge: { text: 'current = 3 — still positive!', tone: 'info' },
        codeLine: { javascript: 5, python: 5, cpp: 5, java: 5 },
      },
      {
        title: 'i = 5 (value 2) — Climb to 5',
        description: '3 + 2 = 5 beats previous best 4!',
        array: [-2, 1, -3, 4, -1, 2, 1],
        foundIndices: [3, 4, 5],
        pointers: [{ index: 5, label: 'i', color: 'emerald' }],
        variables: { current: 5, best: 5 },
        badge: { text: 'New best: 5!', tone: 'success' },
        codeLine: { javascript: 6, python: 6, cpp: 6, java: 6 },
      },
      {
        title: 'i = 6 (value 1) — Peak Sum 6!',
        description: '5 + 1 = 6! Winning subarray [4, -1, 2, 1] achieves maximum sum 6.',
        array: [-2, 1, -3, 4, -1, 2, 1],
        foundIndices: [3, 4, 5, 6],
        pointers: [
          { index: 3, label: 'L', color: 'emerald' },
          { index: 6, label: 'R', color: 'emerald' },
        ],
        variables: { current: 6, best: 6, answer: 6 },
        badge: { text: 'Best Subarray Sum = 6 ✓', tone: 'success' },
        codeLine: { javascript: 8, python: 7, cpp: 8, java: 8 },
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'When does Kadane’s algorithm abandon the previous running subarray?',
        options: [
          'Whenever the current element is negative',
          'Whenever the previous running sum `current` is negative',
          'Every 3 elements',
          'Only when the array ends',
        ],
        correctIndex: 1,
        explanation: 'A negative `current` reduces `current + nums[i]` below `nums[i]` itself, so restarting is strictly better.',
      },
      {
        id: 'q2',
        question: 'Why must we track `best` separately from `current`?',
        options: [
          'Because `current` might drop later after already achieving the global peak',
          'To store the length of the array',
          'Because JavaScript forbids returning `current`',
          'To avoid division by zero',
        ],
        correctIndex: 0,
        explanation: 'At the end of the array, `current` only reflects subarrays ending at the last index.',
      },
      {
        id: 'q3',
        question: 'What is the time complexity of Kadane’s algorithm compared to brute force?',
        options: [
          'O(n) vs O(n²)',
          'O(n log n) vs O(n³)',
          'O(1) vs O(n)',
          'O(n²) vs O(n²)',
        ],
        correctIndex: 0,
        explanation: 'Kadane solves in a single pass instead of evaluating all O(n²) subarray pairs.',
      },
    ],
  },

  {
    id: 'arr-max-water-frame',
    slug: 'max-water-frame',
    title: 'Maximum Water Frame',
    topicId: 'arrays',
    difficulty: 'Medium',
    patterns: ['Two Pointers', 'Greedy Shrink'],
    tags: ['Two Pointers', 'Optimization'],
    xpReward: 160,
    estimatedMinutes: 16,
    description:
      'You are given an array `heights` where each value represents the height of a vertical glass wall at index `i`. Choose two indices `left < right` that form a frame holding the maximum amount of water, where area = `(right - left) * Math.min(heights[left], heights[right])`.',
    examples: [
      { input: 'heights = [1, 8, 6, 2, 5, 4, 8, 3, 7]', output: '49', explanation: 'Indices 1 (height 8) and 8 (height 7) give width 7 × min(8, 7) = 49.' },
      { input: 'heights = [4, 3, 2, 1, 4]', output: '16', explanation: 'Indices 0 and 4 give width 4 × height 4 = 16.' },
    ],
    constraints: ['2 <= heights.length <= 10^5', '0 <= heights[i] <= 10^4'],
    conceptExplanation:
      'Start as wide as possible with `left = 0` and `right = n - 1`. Water level is capped by the SHORTER wall. Moving the taller wall inward shrinks width without ever raising that cap — so the only move that can possibly improve area is stepping past the shorter wall.',
    conceptTakeaways: [
      'Area is always limited by `min(heights[left], heights[right])`.',
      'Always advance whichever pointer sits on the shorter wall.',
    ],
    logicBreakdown: {
      whatIsAsked: 'Maximize `(right - left) * min(heights[left], heights[right])`.',
      approach: 'Two converging pointers starting at both ends of the array.',
      whyItWorks: 'Every pair using the shorter wall with an inner index has strictly less width and at most the same height cap, so we safely eliminate all of them in O(1).',
      walkthrough: [
        'Set `left = 0`, `right = n - 1`, `best = 0`.',
        'Compute `area = (right - left) * min(heights[left], heights[right])` and update `best`.',
        'If `heights[left] < heights[right]`, increment `left`; otherwise decrement `right`.',
        'Stop when `left >= right`.',
      ],
    },
    complexity: {
      time: 'O(n)',
      timeExplanation: 'Each iteration moves either `left` right or `right` left, closing the gap in n - 1 steps.',
      space: 'O(1)',
      spaceExplanation: 'No extra data structures are needed.',
    },
    codeSolutions: {
      javascript: `function maxWaterFrame(heights) {
  let left = 0;
  let right = heights.length - 1;
  let best = 0;
  while (left < right) {
    const h = Math.min(heights[left], heights[right]);
    const area = (right - left) * h;
    best = Math.max(best, area);
    if (heights[left] < heights[right]) {
      left++;
    } else {
      right--;
    }
  }
  return best;
}`,
      python: `def max_water_frame(heights):
    left, right = 0, len(heights) - 1
    best = 0
    while left < right:
        h = min(heights[left], heights[right])
        best = max(best, (right - left) * h)
        if heights[left] < heights[right]:
            left += 1
        else:
            right -= 1
    return best`,
      cpp: `int maxWaterFrame(vector<int>& heights) {
    int left = 0, right = heights.size() - 1, best = 0;
    while (left < right) {
        int h = min(heights[left], heights[right]);
        best = max(best, (right - left) * h);
        if (heights[left] < heights[right]) left++;
        else right--;
    }
    return best;
}`,
      java: `public int maxWaterFrame(int[] heights) {
    int left = 0, right = heights.length - 1, best = 0;
    while (left < right) {
        int h = Math.min(heights[left], heights[right]);
        best = Math.max(best, (right - left) * h);
        if (heights[left] < heights[right]) left++;
        else right--;
    }
    return best;
}`,
    },
    variableNotes: [
      { name: 'left', role: 'Left wall index moving rightward.' },
      { name: 'right', role: 'Right wall index moving leftward.' },
      { name: 'h', role: 'Limiting shorter wall height.' },
      { name: 'best', role: 'Largest water area discovered so far.' },
    ],
    whyUsed: [
      { item: 'Math.min(heights[left], heights[right])', why: 'Water always overflows above the shorter wall, so the minimum height caps the container.', vsAlternative: 'Using the taller wall would overestimate capacity.' },
      { item: 'Advance the shorter pointer', why: 'Narrowing width can only yield a bigger area if we replace the shorter bottleneck wall.', vsAlternative: 'Testing every `(left, right)` pair takes O(n²) instead of O(n).' },
    ],
    starterCode: {
      javascript: `function maxWaterFrame(heights) {
  // Use two pointers to maximize (right - left) * min(heights[left], heights[right])
  
}`,
      python: `def max_water_frame(heights):
    pass`,
      cpp: `int maxWaterFrame(vector<int>& heights) {
    return 0;
}`,
      java: `public int maxWaterFrame(int[] heights) {
    return 0;
}`,
    },
    functionName: 'maxWaterFrame',
    testCases: [
      { id: 'tc1', name: 'Classic heights', inputDisplay: 'heights = [1, 8, 6, 2, 5, 4, 8, 3, 7]', args: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49 },
      { id: 'tc2', name: 'Symmetric walls', inputDisplay: 'heights = [4, 3, 2, 1, 4]', args: [[4, 3, 2, 1, 4]], expected: 16 },
      { id: 'tc3', name: 'Two walls only', inputDisplay: 'heights = [5, 2]', args: [[5, 2]], expected: 2 },
      { id: 'tc4', name: 'Contains zero wall', inputDisplay: 'heights = [0, 7, 3, 7, 0]', args: [[0, 7, 3, 7, 0]], expected: 14, hidden: true },
    ],
    steps: [
      {
        title: 'Place Pointers at Both Ends',
        description: 'Array [2, 8, 4, 6, 3, 7]. Width = 5, min(2, 7) = 2 → area = 10.',
        array: [2, 8, 4, 6, 3, 7],
        compareIndices: [0, 5],
        arc: { from: 0, to: 5, label: 'w=5 × 2 = 10', color: '#38BDF8' },
        pointers: [
          { index: 0, label: 'L', color: 'cyan' },
          { index: 5, label: 'R', color: 'purple' },
        ],
        variables: { left: 0, right: 5, width: 5, area: 10, best: 10 },
        badge: { text: 'Area = 10 (left is shorter)', tone: 'info' },
        codeLine: { javascript: 8, python: 6, cpp: 5, java: 5 },
        predictionPrompt: {
          question: 'With heights[L] = 2 and heights[R] = 7, which pointer should move next?',
          options: ['Move L right (L++)', 'Move R left (R--)', 'Move both inward', 'Stop immediately'],
          correctIndex: 0,
          hint: 'The shorter wall (2) limits the water level, so discard it to search for a taller wall.',
        },
      },
      {
        title: 'Step L to index 1 (height 8) — Huge Area!',
        description: 'Now width = 4, min(8, 7) = 7 → area = 28! New best = 28.',
        array: [2, 8, 4, 6, 3, 7],
        foundIndices: [1, 5],
        arc: { from: 1, to: 5, label: 'w=4 × 7 = 28', color: '#10B981' },
        pointers: [
          { index: 1, label: 'L', color: 'emerald' },
          { index: 5, label: 'R', color: 'emerald' },
        ],
        variables: { left: 1, right: 5, width: 4, area: 28, best: 28 },
        badge: { text: 'New Best Area = 28!', tone: 'success' },
        codeLine: { javascript: 8, python: 6, cpp: 5, java: 5 },
      },
      {
        title: 'R is shorter (7 < 8) — Move R to 4',
        description: 'Width = 3, min(8, 3) = 3 → area = 9. `best` stays 28.',
        array: [2, 8, 4, 6, 3, 7],
        compareIndices: [1, 4],
        pointers: [
          { index: 1, label: 'L', color: 'cyan' },
          { index: 4, label: 'R', color: 'purple' },
        ],
        variables: { left: 1, right: 4, width: 3, area: 9, best: 28 },
        badge: { text: 'Area = 9 (best stays 28)', tone: 'warning' },
        codeLine: { javascript: 12, python: 10, cpp: 7, java: 7 },
      },
      {
        title: 'Move R to 3 (height 6)',
        description: 'Width = 2, min(8, 6) = 6 → area = 12. Best stays 28.',
        array: [2, 8, 4, 6, 3, 7],
        compareIndices: [1, 3],
        pointers: [
          { index: 1, label: 'L', color: 'cyan' },
          { index: 3, label: 'R', color: 'purple' },
        ],
        variables: { left: 1, right: 3, width: 2, area: 12, best: 28 },
        badge: { text: 'Area = 12 (best stays 28)', tone: 'info' },
        codeLine: { javascript: 12, python: 10, cpp: 7, java: 7 },
      },
      {
        title: 'Move R to 2 (height 4) — Finish',
        description: 'Width = 1, min(8, 4) = 4 → area = 4. Pointers meet next; answer is 28!',
        array: [2, 8, 4, 6, 3, 7],
        foundIndices: [1, 5],
        pointers: [
          { index: 1, label: 'best L', color: 'emerald' },
          { index: 5, label: 'best R', color: 'emerald' },
        ],
        variables: { left: 1, right: 2, area: 4, best: 28 },
        badge: { text: 'Maximum Water Area = 28 ✓', tone: 'success' },
        codeLine: { javascript: 15, python: 11, cpp: 9, java: 9 },
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Why do we move the shorter pointer instead of the taller one?',
        options: [
          'Moving the taller pointer shrinks width without allowing a higher water line',
          'Because the shorter pointer is always at index 0',
          'To keep the array sorted',
          'Because area depends only on the taller wall',
        ],
        correctIndex: 0,
        explanation: 'The water level cannot exceed the shorter wall, so discarding the taller wall can only reduce area.',
      },
      {
        id: 'q2',
        question: 'What is the time complexity of the two-pointer solution?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        correctIndex: 0,
        explanation: 'Pointers move monotonically toward each other across at most n - 1 steps.',
      },
      {
        id: 'q3',
        question: 'If `heights = [5, 2]`, what area is formed?',
        options: ['10', '5', '2', '3'],
        correctIndex: 2,
        explanation: 'Width = 1 - 0 = 1, min(5, 2) = 2, so area = 1 × 2 = 2.',
      },
    ],
  },
];
