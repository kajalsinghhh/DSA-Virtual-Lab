import { Problem } from '../../types/dsa';

export const ARRAYS_PART_2: Problem[] = [
  {
    id: 'arr-rotate-right-k',
    slug: 'rotate-right-k',
    title: 'Rotate Array Right by K',
    topicId: 'arrays',
    difficulty: 'Medium',
    patterns: ['In-Place Swap', 'Three Reversals'],
    tags: ['Rotation', 'O(1) Space'],
    xpReward: 140,
    estimatedMinutes: 14,
    description:
      'Given an array `nums` and a non-negative integer `k`, rotate the array elements to the right by `k` steps in place and return the resulting array.',
    examples: [
      { input: 'nums = [1, 2, 3, 4, 5, 6, 7], k = 3', output: '[5, 6, 7, 1, 2, 3, 4]' },
      { input: 'nums = [10, 20, 30], k = 4', output: '[30, 10, 20]', explanation: 'k % 3 = 1 right shift.' },
    ],
    constraints: ['1 <= nums.length <= 10^5', '0 <= k <= 10^9'],
    conceptExplanation:
      'Shifting one step at a time takes O(n × k) work. Instead, remember the elegant Three-Reversal trick: reverse the entire array, reverse the first `k` elements, then reverse the remaining `n - k` elements. Every element lands in its exact rotated position in O(n) time and O(1) space.',
    conceptTakeaways: [
      'Always reduce `k = k % nums.length` to avoid redundant full rotations.',
      'Three in-place reversals avoid allocating a duplicate array.',
    ],
    logicBreakdown: {
      whatIsAsked: 'Shift every element right by `k` cyclic steps.',
      approach: 'Normalize `k = k % n`, then reverse `[0..n-1]`, `[0..k-1]`, and `[k..n-1]`.',
      whyItWorks: 'Reversing moves the trailing `k` items to the front in backward order; reversing each half restores their original relative order.',
      walkthrough: [
        'Compute `k = k % nums.length`; if `k === 0`, return immediately.',
        'Reverse the whole array `[0, n-1]`.',
        'Reverse the front segment `[0, k-1]`.',
        'Reverse the back segment `[k, n-1]`.',
      ],
    },
    complexity: {
      time: 'O(n)',
      timeExplanation: 'Each element is swapped at most twice across the three reversals.',
      space: 'O(1)',
      spaceExplanation: 'Only a couple of index pointers are used.',
    },
    codeSolutions: {
      javascript: `function rotateRight(nums, k) {
  const n = nums.length;
  k = k % n;
  const reverse = (l, r) => {
    while (l < r) {
      [nums[l], nums[r]] = [nums[r], nums[l]];
      l++;
      r--;
    }
  };
  reverse(0, n - 1);
  reverse(0, k - 1);
  reverse(k, n - 1);
  return nums;
}`,
      python: `def rotate_right(nums, k):
    n = len(nums)
    k %= n
    def rev(l, r):
        while l < r:
            nums[l], nums[r] = nums[r], nums[l]
            l += 1; r -= 1
    rev(0, n - 1)
    rev(0, k - 1)
    rev(k, n - 1)
    return nums`,
      cpp: `vector<int> rotateRight(vector<int>& nums, int k) {
    int n = nums.size();
    k %= n;
    reverse(nums.begin(), nums.end());
    reverse(nums.begin(), nums.begin() + k);
    reverse(nums.begin() + k, nums.end());
    return nums;
}`,
      java: `public int[] rotateRight(int[] nums, int k) {
    int n = nums.length;
    k %= n;
    reverse(nums, 0, n - 1);
    reverse(nums, 0, k - 1);
    reverse(nums, k, n - 1);
    return nums;
}
private void reverse(int[] nums, int l, int r) {
    while (l < r) {
        int tmp = nums[l];
        nums[l++] = nums[r];
        nums[r--] = tmp;
    }
}`,
    },
    variableNotes: [
      { name: 'k', role: 'Effective right shift after modulo `n`.' },
      { name: 'l / r', role: 'Swapping endpoints inside the reverse helper.' },
    ],
    starterCode: {
      javascript: `function rotateRight(nums, k) {
  // Rotate nums to the right by k steps in place and return nums
  
}`,
      python: `def rotate_right(nums, k):
    pass`,
      cpp: `vector<int> rotateRight(vector<int>& nums, int k) {
    return nums;
}`,
      java: `public int[] rotateRight(int[] nums, int k) {
    return nums;
}`,
    },
    functionName: 'rotateRight',
    testCases: [
      { id: 'tc1', name: 'Rotate by 3', inputDisplay: 'nums = [1,2,3,4,5,6,7], k = 3', args: [[1, 2, 3, 4, 5, 6, 7], 3], expected: [5, 6, 7, 1, 2, 3, 4] },
      { id: 'tc2', name: 'k larger than n', inputDisplay: 'nums = [10,20,30], k = 4', args: [[10, 20, 30], 4], expected: [30, 10, 20] },
      { id: 'tc3', name: 'k equals 0', inputDisplay: 'nums = [1,2,3], k = 0', args: [[1, 2, 3], 0], expected: [1, 2, 3], hidden: true },
    ],
    steps: [
      {
        title: 'Initial Array (k = 2)',
        description: 'Start with [1, 2, 3, 4, 5] and k = 2. Expected result: [4, 5, 1, 2, 3].',
        array: [1, 2, 3, 4, 5],
        pointers: [
          { index: 3, label: 'tail', color: 'amber' },
          { index: 4, label: 'tail', color: 'amber' },
        ],
        variables: { n: 5, k: 2, stage: 'start' },
        badge: { text: 'Goal: move [4, 5] to front', tone: 'info' },
        codeLine: { javascript: 3, python: 3, cpp: 3, java: 3 },
      },
      {
        title: 'Step 1: Reverse Entire Array',
        description: 'Reverse [0..4] → [5, 4, 3, 2, 1]. Notice [5, 4] are now at the front!',
        array: [5, 4, 3, 2, 1],
        swappedIndices: [0, 1, 2, 3, 4],
        variables: { stage: 'reverse(0, 4)' },
        badge: { text: 'Full reverse done', tone: 'info' },
        codeLine: { javascript: 11, python: 8, cpp: 4, java: 4 },
      },
      {
        title: 'Step 2: Reverse First k (0..1)',
        description: 'Reverse [5, 4] → [4, 5]. First part is now in exact final order.',
        array: [4, 5, 3, 2, 1],
        foundIndices: [0, 1],
        arc: { from: 0, to: 1, label: 'reverse', color: '#10B981' },
        variables: { stage: 'reverse(0, 1)' },
        badge: { text: '[4, 5] restored!', tone: 'success' },
        codeLine: { javascript: 12, python: 9, cpp: 5, java: 5 },
      },
      {
        title: 'Step 3: Reverse Remaining (2..4)',
        description: 'Reverse [3, 2, 1] → [1, 2, 3]. Rotation complete: [4, 5, 1, 2, 3]!',
        array: [4, 5, 1, 2, 3],
        foundIndices: [0, 1, 2, 3, 4],
        arc: { from: 2, to: 4, label: 'reverse', color: '#8B5CF6' },
        variables: { stage: 'complete' },
        badge: { text: 'Rotated In-Place ✓', tone: 'success' },
        codeLine: { javascript: 14, python: 11, cpp: 7, java: 7 },
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Why do we compute `k = k % nums.length` first?',
        options: [
          'Rotating by n brings the array right back to its original order',
          'To sort the array before rotating',
          'Because modulo handles negative numbers automatically',
          'To reduce space complexity',
        ],
        correctIndex: 0,
        explanation: 'Every full cycle of n rotations is a no-op, so only the remainder matters.',
      },
      {
        id: 'q2',
        question: 'How many reversals are needed to rotate an array right by k in place?',
        options: ['1', '2', '3', 'k'],
        correctIndex: 2,
        explanation: 'Whole array, then [0..k-1], then [k..n-1].',
      },
      {
        id: 'q3',
        question: 'What is the space complexity of the three-reversal approach?',
        options: ['O(1)', 'O(k)', 'O(n)', 'O(n log n)'],
        correctIndex: 0,
        explanation: 'All swaps happen directly inside `nums`.',
      },
    ],
  },

  {
    id: 'arr-product-without-self',
    slug: 'product-without-self',
    title: 'Product Except Current Index',
    topicId: 'arrays',
    difficulty: 'Medium',
    patterns: ['Prefix Sum', 'Prefix & Suffix'],
    tags: ['Prefix/Suffix', 'No Division'],
    xpReward: 165,
    estimatedMinutes: 18,
    description:
      'Given an integer array `nums`, return a new array `answer` such that `answer[i]` equals the product of every element in `nums` EXCEPT `nums[i]`. Do not use the division operator.',
    examples: [
      { input: 'nums = [1, 2, 3, 4]', output: '[24, 12, 8, 6]' },
      { input: 'nums = [2, 0, 4, 3]', output: '[0, 24, 0, 0]', explanation: 'Division fails on zeroes, but prefix × suffix handles them cleanly!' },
    ],
    constraints: ['2 <= nums.length <= 10^5', 'Do not use division'],
    conceptExplanation:
      'For any index `i`, everything except `nums[i]` splits cleanly into two groups: the product of everything to the LEFT (`prefix`), and the product of everything to the RIGHT (`suffix`). Two quick passes fill `answer` with zero division bugs.',
    conceptTakeaways: [
      'Pass 1 stores left prefix products into `answer[i]`.',
      'Pass 2 multiplies each `answer[i]` by the running right suffix product.',
    ],
    logicBreakdown: {
      whatIsAsked: 'Compute product of all elements excluding index `i` without dividing.',
      approach: 'Build left products forward into `answer`, then multiply right products backward.',
      whyItWorks: '`answer[i] = (nums[0] * ... * nums[i-1]) * (nums[i+1] * ... * nums[n-1])`.',
      walkthrough: [
        'Create `answer` filled with 1s.',
        'Scan left-to-right keeping `prefix = 1`: set `answer[i] = prefix`, then `prefix *= nums[i]`.',
        'Scan right-to-left keeping `suffix = 1`: set `answer[i] *= suffix`, then `suffix *= nums[i]`.',
        'Return `answer`.',
      ],
    },
    complexity: {
      time: 'O(n)',
      timeExplanation: 'Two independent linear passes.',
      space: 'O(1) extra',
      spaceExplanation: 'Excluding the required output array, only `prefix` and `suffix` scalars are stored.',
    },
    codeSolutions: {
      javascript: `function productExceptSelf(nums) {
  const n = nums.length;
  const answer = new Array(n).fill(1);
  let prefix = 1;
  for (let i = 0; i < n; i++) {
    answer[i] = prefix;
    prefix *= nums[i];
  }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    answer[i] *= suffix;
    suffix *= nums[i];
  }
  return answer;
}`,
      python: `def product_except_self(nums):
    n = len(nums)
    answer = [1] * n
    prefix = 1
    for i in range(n):
        answer[i] = prefix
        prefix *= nums[i]
    suffix = 1
    for i in range(n - 1, -1, -1):
        answer[i] *= suffix
        suffix *= nums[i]
    return answer`,
      cpp: `vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();
    vector<int> answer(n, 1);
    int prefix = 1;
    for (int i = 0; i < n; i++) {
        answer[i] = prefix;
        prefix *= nums[i];
    }
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        answer[i] *= suffix;
        suffix *= nums[i];
    }
    return answer;
}`,
      java: `public int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] answer = new int[n];
    Arrays.fill(answer, 1);
    int prefix = 1;
    for (int i = 0; i < n; i++) {
        answer[i] = prefix;
        prefix *= nums[i];
    }
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        answer[i] *= suffix;
        suffix *= nums[i];
    }
    return answer;
}`,
    },
    variableNotes: [
      { name: 'prefix', role: 'Running product of all elements strictly left of i.' },
      { name: 'suffix', role: 'Running product of all elements strictly right of i.' },
      { name: 'answer', role: 'Output array combining prefix and suffix products.' },
    ],
    starterCode: {
      javascript: `function productExceptSelf(nums) {
  // Return array where answer[i] is product of all elements except nums[i]
  
}`,
      python: `def product_except_self(nums):
    pass`,
      cpp: `vector<int> productExceptSelf(vector<int>& nums) {
    return {};
}`,
      java: `public int[] productExceptSelf(int[] nums) {
    return new int[0];
}`,
    },
    functionName: 'productExceptSelf',
    testCases: [
      { id: 'tc1', name: 'Basic array', inputDisplay: 'nums = [1, 2, 3, 4]', args: [[1, 2, 3, 4]], expected: [24, 12, 8, 6] },
      { id: 'tc2', name: 'Contains zero', inputDisplay: 'nums = [2, 0, 4, 3]', args: [[2, 0, 4, 3]], expected: [0, 24, 0, 0] },
      { id: 'tc3', name: 'Two zeroes', inputDisplay: 'nums = [0, 5, 0, 2]', args: [[0, 5, 0, 2]], expected: [0, 0, 0, 0], hidden: true },
    ],
    steps: [
      {
        title: 'Input Array',
        description: 'We will build `answer` for nums = [1, 2, 3, 4] using a prefix pass then a suffix pass.',
        array: [1, 2, 3, 4],
        variables: { prefix: 1, answer: '[1, 1, 1, 1]' },
        badge: { text: 'Initialize answer with 1s', tone: 'info' },
        codeLine: { javascript: 3, python: 3, cpp: 3, java: 4 },
      },
      {
        title: 'Prefix Pass Complete',
        description: 'Each slot now holds the product of elements to its LEFT: [1, 1, 2, 6].',
        array: [1, 1, 2, 6],
        highlightIndices: [0, 1, 2, 3],
        variables: { pass: 'prefix done', answer: '[1, 1, 2, 6]' },
        badge: { text: 'Left products stored', tone: 'info' },
        codeLine: { javascript: 7, python: 7, cpp: 7, java: 8 },
      },
      {
        title: 'Suffix Pass: Multiply i = 2 (× 4)',
        description: 'At i = 3, suffix was 1 → 6. At i = 2, suffix is 4 → 2 × 4 = 8.',
        array: [1, 1, 8, 6],
        foundIndices: [2, 3],
        pointers: [{ index: 2, label: 'i', color: 'cyan' }],
        variables: { suffix: 12, 'answer[2]': 8 },
        badge: { text: 'answer[2] = 2 × 4 = 8', tone: 'success' },
        codeLine: { javascript: 11, python: 11, cpp: 11, java: 12 },
      },
      {
        title: 'Suffix Pass Complete!',
        description: 'i = 1 gets 1 × 12 = 12; i = 0 gets 1 × 24 = 24. Final result: [24, 12, 8, 6].',
        array: [24, 12, 8, 6],
        foundIndices: [0, 1, 2, 3],
        variables: { answer: '[24, 12, 8, 6]' },
        badge: { text: 'Done without division ✓', tone: 'success' },
        codeLine: { javascript: 14, python: 13, cpp: 14, java: 15 },
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Why does naive total-product division break on `[2, 0, 4, 3]`?',
        options: [
          'Dividing by zero is undefined',
          'Arrays cannot contain zero',
          'Division takes O(n²) time',
          'Prefix products fail on zero',
        ],
        correctIndex: 0,
        explanation: 'Zero breaks totalProduct / nums[i], whereas prefix × suffix handles single or multiple zeroes accurately.',
      },
      {
        id: 'q2',
        question: 'What is `answer[2]` after ONLY the prefix pass on `[1, 2, 3, 4]`?',
        options: ['1', '2', '6', '12'],
        correctIndex: 1,
        explanation: 'Elements strictly left of index 2 are 1 and 2, so 1 × 2 = 2.',
      },
      {
        id: 'q3',
        question: 'What is the time complexity of the two-pass prefix/suffix algorithm?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'],
        correctIndex: 0,
        explanation: 'One left-to-right pass plus one right-to-left pass equals 2n = O(n).',
      },
    ],
  },

  {
    id: 'arr-window-max-sum',
    slug: 'window-max-sum',
    title: 'Max Fixed Window Sum',
    topicId: 'arrays',
    difficulty: 'Easy',
    patterns: ['Sliding Window', 'Running Aggregate'],
    tags: ['Sliding Window', 'Fixed Size'],
    xpReward: 100,
    estimatedMinutes: 10,
    description:
      'Given an array of integers `nums` and a window size `k`, return the maximum possible sum of any contiguous subarray of length exactly `k`.',
    examples: [
      { input: 'nums = [2, 1, 5, 1, 3, 2], k = 3', output: '9', explanation: 'Window [5, 1, 3] has sum 9.' },
      { input: 'nums = [4, 2, 1, 7], k = 2', output: '8', explanation: 'Window [1, 7] has sum 8.' },
    ],
    constraints: ['1 <= k <= nums.length <= 10^5'],
    conceptExplanation:
      'Two neighboring windows of size `k` share `k - 1` identical elements! Instead of re-summing everything, slide the window one step right: add the newly entering element and subtract the exiting element on the left.',
    conceptTakeaways: [
      'Window update takes O(1): `windowSum += nums[i] - nums[i - k]`.',
      'Reduces brute force O(n × k) down to O(n).',
    ],
    logicBreakdown: {
      whatIsAsked: 'Find the highest sum across all windows of length `k`.',
      approach: 'Compute the sum of the first `k` items, then slide right subtracting `nums[i - k]` and adding `nums[i]`.',
      whyItWorks: 'Maintaining the incremental sum keeps `windowSum` exact after every shift in constant time.',
      walkthrough: [
        'Sum `nums[0..k-1]` into `windowSum` and copy into `best`.',
        'Loop `i` from `k` to `n - 1`.',
        'Update `windowSum += nums[i] - nums[i - k]`.',
        'Update `best = Math.max(best, windowSum)`.',
      ],
    },
    complexity: {
      time: 'O(n)',
      timeExplanation: 'Each element enters and exits the window at most once.',
      space: 'O(1)',
      spaceExplanation: 'Only two scalar sums are maintained.',
    },
    codeSolutions: {
      javascript: `function maxWindowSum(nums, k) {
  let windowSum = 0;
  for (let i = 0; i < k; i++) {
    windowSum += nums[i];
  }
  let best = windowSum;
  for (let i = k; i < nums.length; i++) {
    windowSum += nums[i] - nums[i - k];
    best = Math.max(best, windowSum);
  }
  return best;
}`,
      python: `def max_window_sum(nums, k):
    window_sum = sum(nums[:k])
    best = window_sum
    for i in range(k, len(nums)):
        window_sum += nums[i] - nums[i - k]
        best = max(best, window_sum)
    return best`,
      cpp: `int maxWindowSum(vector<int>& nums, int k) {
    int windowSum = 0;
    for (int i = 0; i < k; i++) windowSum += nums[i];
    int best = windowSum;
    for (int i = k; i < nums.size(); i++) {
        windowSum += nums[i] - nums[i - k];
        best = max(best, windowSum);
    }
    return best;
}`,
      java: `public int maxWindowSum(int[] nums, int k) {
    int windowSum = 0;
    for (int i = 0; i < k; i++) windowSum += nums[i];
    int best = windowSum;
    for (int i = k; i < nums.length; i++) {
        windowSum += nums[i] - nums[i - k];
        best = Math.max(best, windowSum);
    }
    return best;
}`,
    },
    variableNotes: [
      { name: 'windowSum', role: 'Exact sum of the active length-k window.' },
      { name: 'best', role: 'Highest window sum encountered.' },
    ],
    starterCode: {
      javascript: `function maxWindowSum(nums, k) {
  // Return maximum sum of any contiguous subarray of length k
  
}`,
      python: `def max_window_sum(nums, k):
    pass`,
      cpp: `int maxWindowSum(vector<int>& nums, int k) {
    return 0;
}`,
      java: `public int maxWindowSum(int[] nums, int k) {
    return 0;
}`,
    },
    functionName: 'maxWindowSum',
    testCases: [
      { id: 'tc1', name: 'k = 3 classic', inputDisplay: 'nums = [2,1,5,1,3,2], k = 3', args: [[2, 1, 5, 1, 3, 2], 3], expected: 9 },
      { id: 'tc2', name: 'k = 2', inputDisplay: 'nums = [4,2,1,7], k = 2', args: [[4, 2, 1, 7], 2], expected: 8 },
      { id: 'tc3', name: 'Negatives', inputDisplay: 'nums = [-4,-1,-3,-2], k = 2', args: [[-4, -1, -3, -2], 2], expected: -4, hidden: true },
    ],
    steps: [
      {
        title: 'First Window [2, 1, 5]',
        description: 'Sum the initial k = 3 elements: 2 + 1 + 5 = 8.',
        array: [2, 1, 5, 1, 3, 2],
        highlightIndices: [0, 1, 2],
        pointers: [
          { index: 0, label: 'L', color: 'cyan' },
          { index: 2, label: 'R', color: 'purple' },
        ],
        variables: { windowSum: 8, best: 8 },
        badge: { text: 'Initial sum = 8', tone: 'info' },
        codeLine: { javascript: 6, python: 3, cpp: 4, java: 4 },
      },
      {
        title: 'Slide to [1, 5, 1]',
        description: 'Subtract 2, add 1 → 8 - 2 + 1 = 7. Best remains 8.',
        array: [2, 1, 5, 1, 3, 2],
        highlightIndices: [1, 2, 3],
        pointers: [
          { index: 1, label: 'L', color: 'cyan' },
          { index: 3, label: 'R', color: 'purple' },
        ],
        variables: { removed: 2, added: 1, windowSum: 7, best: 8 },
        badge: { text: 'windowSum = 7', tone: 'warning' },
        codeLine: { javascript: 8, python: 5, cpp: 6, java: 6 },
      },
      {
        title: 'Slide to [5, 1, 3] — New Best!',
        description: 'Subtract 1, add 3 → 7 - 1 + 3 = 9! New best = 9.',
        array: [2, 1, 5, 1, 3, 2],
        foundIndices: [2, 3, 4],
        pointers: [
          { index: 2, label: 'L', color: 'emerald' },
          { index: 4, label: 'R', color: 'emerald' },
        ],
        variables: { removed: 1, added: 3, windowSum: 9, best: 9 },
        badge: { text: 'New Best Sum: 9!', tone: 'success' },
        codeLine: { javascript: 9, python: 6, cpp: 7, java: 7 },
      },
      {
        title: 'Slide to [1, 3, 2] — Done',
        description: 'Subtract 5, add 2 → 9 - 5 + 2 = 6. Best stays 9!',
        array: [2, 1, 5, 1, 3, 2],
        foundIndices: [2, 3, 4],
        dimIndices: [0, 1, 5],
        variables: { windowSum: 6, best: 9 },
        badge: { text: 'Max Window Sum = 9 ✓', tone: 'success' },
        codeLine: { javascript: 11, python: 7, cpp: 9, java: 9 },
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'When sliding a window of size k to end at index `i`, which index leaves the window?',
        options: ['i - 1', 'i - k', 'i + k', '0'],
        correctIndex: 1,
        explanation: 'The window spans `[i - k + 1, i]`, so the element that just exited is `i - k`.',
      },
      {
        id: 'q2',
        question: 'How fast is updating `windowSum` per slide?',
        options: ['O(1)', 'O(k)', 'O(n)', 'O(log n)'],
        correctIndex: 0,
        explanation: 'Just one subtraction and one addition.',
      },
      {
        id: 'q3',
        question: 'What complexity do we beat by avoiding nested loops?',
        options: ['O(n × k)', 'O(n² log n)', 'O(2^n)', 'O(k²)'],
        correctIndex: 0,
        explanation: 'Re-summing each window from scratch costs k operations per slide.',
      },
    ],
  },

  {
    id: 'arr-stock-best-profit',
    slug: 'stock-best-profit',
    title: 'Single-Trade Max Profit',
    topicId: 'arrays',
    difficulty: 'Easy',
    patterns: ['Greedy Scan', 'Running Min'],
    tags: ['Greedy', 'Classic Interview'],
    xpReward: 100,
    estimatedMinutes: 10,
    description:
      'Given an array `prices` where `prices[i]` is the price of a share on day `i`, choose one day to buy and a later day to sell to maximize profit. Return `0` if no profit is possible.',
    examples: [
      { input: 'prices = [7, 1, 5, 3, 6, 4]', output: '5', explanation: 'Buy at price 1 (day 1), sell at price 6 (day 4): profit = 5.' },
      { input: 'prices = [9, 6, 4, 2]', output: '0', explanation: 'Prices only drop, so no profitable trade exists.' },
    ],
    constraints: ['1 <= prices.length <= 10^5', '0 <= prices[i] <= 10^4'],
    conceptExplanation:
      'If you decide to sell today, your best possible buy day had to be the LOWEST price seen on any earlier day. Track `minPrice` as you scan left to right, and test `price - minPrice` at every step.',
    conceptTakeaways: [
      'Enforces chronological order automatically because `minPrice` only comes from earlier indices.',
      'Solves in one pass with O(1) memory.',
    ],
    logicBreakdown: {
      whatIsAsked: 'Maximize `prices[j] - prices[i]` with `i < j`, or return 0.',
      approach: 'Track lowest price seen so far (`minPrice`) and best profit (`maxProfit`).',
      whyItWorks: 'Every possible sell day pairs optimally with the cheapest day before it.',
      walkthrough: [
        'Initialize `minPrice = Infinity` and `maxProfit = 0`.',
        'For each `price`, update `minPrice = min(minPrice, price)`.',
        'Update `maxProfit = max(maxProfit, price - minPrice)`.',
        'Return `maxProfit`.',
      ],
    },
    complexity: {
      time: 'O(n)',
      timeExplanation: 'Single forward traversal.',
      space: 'O(1)',
      spaceExplanation: 'Only two scalar variables are tracked.',
    },
    codeSolutions: {
      javascript: `function maxTradeProfit(prices) {
  let minPrice = Infinity;
  let maxProfit = 0;
  for (const price of prices) {
    if (price < minPrice) minPrice = price;
    maxProfit = Math.max(maxProfit, price - minPrice);
  }
  return maxProfit;
}`,
      python: `def max_trade_profit(prices):
    min_price = float('inf')
    max_profit = 0
    for price in prices:
        min_price = min(min_price, price)
        max_profit = max(max_profit, price - min_price)
    return max_profit`,
      cpp: `int maxTradeProfit(vector<int>& prices) {
    int minPrice = INT_MAX, maxProfit = 0;
    for (int p : prices) {
        minPrice = min(minPrice, p);
        maxProfit = max(maxProfit, p - minPrice);
    }
    return maxProfit;
}`,
      java: `public int maxTradeProfit(int[] prices) {
    int minPrice = Integer.MAX_VALUE, maxProfit = 0;
    for (int p : prices) {
        minPrice = Math.min(minPrice, p);
        maxProfit = Math.max(maxProfit, p - minPrice);
    }
    return maxProfit;
}`,
    },
    variableNotes: [
      { name: 'minPrice', role: 'Cheapest buying day seen strictly up to today.' },
      { name: 'maxProfit', role: 'Best profit achieved across all valid buy-sell pairs.' },
    ],
    starterCode: {
      javascript: `function maxTradeProfit(prices) {
  // Return maximum profit from one buy followed by one sell
  
}`,
      python: `def max_trade_profit(prices):
    pass`,
      cpp: `int maxTradeProfit(vector<int>& prices) {
    return 0;
}`,
      java: `public int maxTradeProfit(int[] prices) {
    return 0;
}`,
    },
    functionName: 'maxTradeProfit',
    testCases: [
      { id: 'tc1', name: 'Profit of 5', inputDisplay: 'prices = [7,1,5,3,6,4]', args: [[7, 1, 5, 3, 6, 4]], expected: 5 },
      { id: 'tc2', name: 'Strictly decreasing', inputDisplay: 'prices = [9,6,4,2]', args: [[9, 6, 4, 2]], expected: 0 },
      { id: 'tc3', name: 'Single day', inputDisplay: 'prices = [5]', args: [[5]], expected: 0, hidden: true },
    ],
    steps: [
      {
        title: 'Day 0: Price 7',
        description: 'Set minPrice = 7, maxProfit = 0.',
        array: [7, 1, 5, 3, 6, 4],
        highlightIndices: [0],
        pointers: [{ index: 0, label: 'min', color: 'cyan' }],
        variables: { minPrice: 7, maxProfit: 0 },
        badge: { text: 'Initial minPrice = 7', tone: 'info' },
        codeLine: { javascript: 5, python: 5, cpp: 4, java: 4 },
      },
      {
        title: 'Day 1: New Low Price 1',
        description: '1 < 7, so update minPrice to 1!',
        array: [7, 1, 5, 3, 6, 4],
        highlightIndices: [1],
        pointers: [{ index: 1, label: 'buy', color: 'amber' }],
        variables: { minPrice: 1, maxProfit: 0 },
        badge: { text: 'New cheapest buy = 1', tone: 'warning' },
        codeLine: { javascript: 5, python: 5, cpp: 4, java: 4 },
      },
      {
        title: 'Day 2: Price 5 → Profit 4',
        description: 'Selling at 5 gives 5 - 1 = 4 profit!',
        array: [7, 1, 5, 3, 6, 4],
        compareIndices: [1, 2],
        arc: { from: 1, to: 2, label: '+4', color: '#38BDF8' },
        pointers: [
          { index: 1, label: 'buy', color: 'amber' },
          { index: 2, label: 'day', color: 'cyan' },
        ],
        variables: { minPrice: 1, profit: 4, maxProfit: 4 },
        badge: { text: 'Profit updated to 4', tone: 'info' },
        codeLine: { javascript: 6, python: 6, cpp: 5, java: 5 },
      },
      {
        title: 'Day 4: Price 6 → Best Profit 5!',
        description: 'Selling at 6 gives 6 - 1 = 5! Maximum profit achieved.',
        array: [7, 1, 5, 3, 6, 4],
        foundIndices: [1, 4],
        arc: { from: 1, to: 4, label: 'profit +5', color: '#10B981' },
        pointers: [
          { index: 1, label: 'buy', color: 'emerald' },
          { index: 4, label: 'sell', color: 'emerald' },
        ],
        variables: { minPrice: 1, maxProfit: 5 },
        badge: { text: 'Best Profit = 5 ✓', tone: 'success' },
        codeLine: { javascript: 8, python: 7, cpp: 7, java: 7 },
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Why can’t we simply return `max(prices) - min(prices)`?',
        options: [
          'The highest price might appear BEFORE the lowest price',
          'max() is O(n²)',
          'min() ignores the first index',
          'Profit can be negative',
        ],
        correctIndex: 0,
        explanation: 'You cannot sell on a day earlier than the day you bought.',
      },
      {
        id: 'q2',
        question: 'What should be returned for `[9, 6, 4, 2]`?',
        options: ['-2', '0', '2', '7'],
        correctIndex: 1,
        explanation: 'When no trade yields a gain, you do not trade and return 0.',
      },
      {
        id: 'q3',
        question: 'What is the space complexity?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
        correctIndex: 0,
        explanation: 'We only track `minPrice` and `maxProfit`.',
      },
    ],
  },

  {
    id: 'arr-merge-sorted-pair',
    slug: 'merge-sorted-pair',
    title: 'Merge Two Sorted Lists',
    topicId: 'arrays',
    difficulty: 'Easy',
    patterns: ['Two Pointers', 'Merge Step'],
    tags: ['Merge Sort Core', 'Two Arrays'],
    xpReward: 110,
    estimatedMinutes: 12,
    description:
      'Given two ascending sorted integer arrays `a` and `b`, merge them into a single sorted array and return it without calling a general sort function.',
    examples: [
      { input: 'a = [1, 4, 7], b = [2, 3, 8]', output: '[1, 2, 3, 4, 7, 8]' },
      { input: 'a = [], b = [5, 9]', output: '[5, 9]' },
    ],
    constraints: ['0 <= a.length, b.length <= 10^4', 'Both input arrays are sorted ascending'],
    conceptExplanation:
      'Think of two sorted card stacks face up. The smallest remaining card overall MUST be on top of one of the two stacks. Pick the smaller top card, place it in the output, and advance that stack’s pointer.',
    conceptTakeaways: [
      'Core building block behind Merge Sort.',
      'After one stack runs out, simply append the remaining tail of the other stack.',
    ],
    logicBreakdown: {
      whatIsAsked: 'Combine two sorted arrays into one sorted array in linear time.',
      approach: 'Maintain pointers `i` in `a` and `j` in `b`, repeatedly pushing the smaller element.',
      whyItWorks: 'Both inputs are sorted, so comparing only their current fronts always yields the global minimum remaining value.',
      walkthrough: [
        'Start `i = 0`, `j = 0`, `result = []`.',
        'While both pointers are in range, push the smaller of `a[i]` and `b[j]` and advance that pointer.',
        'Append any leftover tail from `a` or `b`.',
      ],
    },
    complexity: {
      time: 'O(n + m)',
      timeExplanation: 'Each element from both arrays is appended exactly once.',
      space: 'O(n + m)',
      spaceExplanation: 'Stores the merged output array.',
    },
    codeSolutions: {
      javascript: `function mergeSortedPair(a, b) {
  const result = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i++]);
    } else {
      result.push(b[j++]);
    }
  }
  while (i < a.length) result.push(a[i++]);
  while (j < b.length) result.push(b[j++]);
  return result;
}`,
      python: `def merge_sorted_pair(a, b):
    result = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i]); i += 1
        else:
            result.append(b[j]); j += 1
    result.extend(a[i:])
    result.extend(b[j:])
    return result`,
      cpp: `vector<int> mergeSortedPair(vector<int>& a, vector<int>& b) {
    vector<int> result;
    int i = 0, j = 0;
    while (i < a.size() && j < b.size()) {
        if (a[i] <= b[j]) result.push_back(a[i++]);
        else result.push_back(b[j++]);
    }
    while (i < a.size()) result.push_back(a[i++]);
    while (j < b.size()) result.push_back(b[j++]);
    return result;
}`,
      java: `public int[] mergeSortedPair(int[] a, int[] b) {
    int[] result = new int[a.length + b.length];
    int i = 0, j = 0, k = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) result[k++] = a[i++];
        else result[k++] = b[j++];
    }
    while (i < a.length) result[k++] = a[i++];
    while (j < b.length) result[k++] = b[j++];
    return result;
}`,
    },
    variableNotes: [
      { name: 'i / j', role: 'Front pointers inside arrays a and b.' },
      { name: 'result', role: 'Combined sorted output array.' },
    ],
    starterCode: {
      javascript: `function mergeSortedPair(a, b) {
  // Merge two sorted arrays into one sorted array
  
}`,
      python: `def merge_sorted_pair(a, b):
    pass`,
      cpp: `vector<int> mergeSortedPair(vector<int>& a, vector<int>& b) {
    return {};
}`,
      java: `public int[] mergeSortedPair(int[] a, int[] b) {
    return new int[0];
}`,
    },
    functionName: 'mergeSortedPair',
    testCases: [
      { id: 'tc1', name: 'Interleaved sorted', inputDisplay: 'a=[1,4,7], b=[2,3,8]', args: [[1, 4, 7], [2, 3, 8]], expected: [1, 2, 3, 4, 7, 8] },
      { id: 'tc2', name: 'One empty', inputDisplay: 'a=[], b=[5,9]', args: [[], [5, 9]], expected: [5, 9] },
      { id: 'tc3', name: 'Duplicates', inputDisplay: 'a=[2,2,5], b=[2,4]', args: [[2, 2, 5], [2, 4]], expected: [2, 2, 2, 4, 5], hidden: true },
    ],
    steps: [
      {
        title: 'Compare Heads (1 vs 2)',
        description: 'Output starts empty. Comparing a[0]=1 and b[0]=2 → pick 1!',
        array: [1, 4, 7, '|', 2, 3, 8],
        compareIndices: [0, 4],
        pointers: [
          { index: 0, label: 'i', color: 'cyan' },
          { index: 4, label: 'j', color: 'purple' },
        ],
        variables: { result: '[1]' },
        badge: { text: '1 <= 2 → push 1', tone: 'success' },
        codeLine: { javascript: 6, python: 6, cpp: 5, java: 5 },
      },
      {
        title: 'Compare (4 vs 2)',
        description: '2 < 4 → push 2 and advance j.',
        array: [1, 4, 7, '|', 2, 3, 8],
        compareIndices: [1, 4],
        pointers: [
          { index: 1, label: 'i', color: 'cyan' },
          { index: 4, label: 'j', color: 'purple' },
        ],
        variables: { result: '[1, 2]' },
        badge: { text: '2 < 4 → push 2', tone: 'info' },
        codeLine: { javascript: 8, python: 8, cpp: 6, java: 6 },
      },
      {
        title: 'Compare (4 vs 3)',
        description: '3 < 4 → push 3. Then 4 < 8 and 7 < 8 follow, ending with tail 8!',
        array: [1, 4, 7, '|', 2, 3, 8],
        compareIndices: [1, 5],
        pointers: [
          { index: 1, label: 'i', color: 'cyan' },
          { index: 5, label: 'j', color: 'purple' },
        ],
        variables: { result: '[1, 2, 3]' },
        badge: { text: '3 < 4 → push 3', tone: 'info' },
        codeLine: { javascript: 8, python: 8, cpp: 6, java: 6 },
      },
      {
        title: 'Merged Output Ready!',
        description: 'Remaining elements 4, 7, and 8 are appended cleanly in order.',
        array: [1, 2, 3, 4, 7, 8],
        foundIndices: [0, 1, 2, 3, 4, 5],
        variables: { result: '[1, 2, 3, 4, 7, 8]' },
        badge: { text: 'Merged in O(n + m) ✓', tone: 'success' },
        codeLine: { javascript: 13, python: 11, cpp: 10, java: 10 },
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Why do we need the two extra `while` loops at the end?',
        options: [
          'One input array usually runs out before the other',
          'To remove duplicates',
          'To reverse the output',
          'To handle negative numbers',
        ],
        correctIndex: 0,
        explanation: 'The leftover elements from the non-empty array are already sorted and larger than everything pushed so far.',
      },
      {
        id: 'q2',
        question: 'What is the time complexity of merging arrays of size n and m?',
        options: ['O(n + m)', 'O(n × m)', 'O((n + m) log(n + m))', 'O(log n)'],
        correctIndex: 0,
        explanation: 'Every element is touched once.',
      },
      {
        id: 'q3',
        question: 'Which famous sorting algorithm relies on this exact merge step?',
        options: ['Bubble Sort', 'Merge Sort', 'Insertion Sort', 'Selection Sort'],
        correctIndex: 1,
        explanation: 'Merge Sort splits recursively and merges sorted halves using this linear procedure.',
      },
    ],
  },

  {
    id: 'arr-missing-badge-number',
    slug: 'missing-badge-number',
    title: 'Find the Missing ID',
    topicId: 'arrays',
    difficulty: 'Easy',
    patterns: ['Prefix Sum', 'Math Formula'],
    tags: ['Gauss Sum', 'O(1) Space'],
    xpReward: 95,
    estimatedMinutes: 8,
    description:
      'An array `ids` contains `n` distinct integers chosen from the range `0..n`. Exactly one integer in that range is missing. Return the missing integer in O(n) time and O(1) space.',
    examples: [
      { input: 'ids = [3, 0, 1]', output: '2', explanation: 'n = 3, range is 0..3; 2 is missing.' },
      { input: 'ids = [0, 1]', output: '2' },
    ],
    constraints: ['1 <= ids.length <= 10^5', 'All values are unique in 0..n'],
    conceptExplanation:
      'Gauss’s formula gives the exact expected sum of `0..n` as `n * (n + 1) / 2`. Subtract the actual sum of the array — whatever remains MUST be the single missing number!',
    conceptTakeaways: [
      'Avoid sorting or hash sets by exploiting the mathematical sum invariant.',
      'Alternative trick: XOR every index `0..n` with every array value.',
    ],
    logicBreakdown: {
      whatIsAsked: 'Return the unique absent value in `0..n`.',
      approach: 'Compute `expected = n * (n + 1) / 2`, subtract the array sum.',
      whyItWorks: 'Every present number cancels out between expected and actual sums.',
      walkthrough: [
        'Compute `expected = n * (n + 1) / 2`.',
        'Sum all elements inside `ids`.',
        'Return `expected - actualSum`.',
      ],
    },
    complexity: {
      time: 'O(n)',
      timeExplanation: 'Single pass to sum the elements.',
      space: 'O(1)',
      spaceExplanation: 'Only scalar arithmetic is used.',
    },
    codeSolutions: {
      javascript: `function findMissingId(ids) {
  const n = ids.length;
  const expected = (n * (n + 1)) / 2;
  let actual = 0;
  for (const id of ids) {
    actual += id;
  }
  return expected - actual;
}`,
      python: `def find_missing_id(ids):
    n = len(ids)
    expected = n * (n + 1) // 2
    return expected - sum(ids)`,
      cpp: `int findMissingId(vector<int>& ids) {
    int n = ids.size();
    int expected = n * (n + 1) / 2;
    int actual = 0;
    for (int id : ids) actual += id;
    return expected - actual;
}`,
      java: `public int findMissingId(int[] ids) {
    int n = ids.length;
    int expected = n * (n + 1) / 2;
    int actual = 0;
    for (int id : ids) actual += id;
    return expected - actual;
}`,
    },
    variableNotes: [
      { name: 'expected', role: 'Gauss sum of complete range 0..n.' },
      { name: 'actual', role: 'Sum of all numbers present in ids.' },
    ],
    starterCode: {
      javascript: `function findMissingId(ids) {
  // Return the missing integer from 0..ids.length
  
}`,
      python: `def find_missing_id(ids):
    pass`,
      cpp: `int findMissingId(vector<int>& ids) {
    return 0;
}`,
      java: `public int findMissingId(int[] ids) {
    return 0;
}`,
    },
    functionName: 'findMissingId',
    testCases: [
      { id: 'tc1', name: 'Missing middle', inputDisplay: 'ids = [3, 0, 1]', args: [[3, 0, 1]], expected: 2 },
      { id: 'tc2', name: 'Missing top', inputDisplay: 'ids = [0, 1]', args: [[0, 1]], expected: 2 },
      { id: 'tc3', name: 'Missing zero', inputDisplay: 'ids = [4, 2, 1, 3]', args: [[4, 2, 1, 3]], expected: 0, hidden: true },
    ],
    steps: [
      {
        title: 'Compute Expected Sum',
        description: 'For ids = [3, 0, 1], n = 3. Expected sum 0+1+2+3 = 3×4/2 = 6.',
        array: [3, 0, 1],
        variables: { n: 3, expected: 6, actual: 0 },
        badge: { text: 'Expected = 6', tone: 'info' },
        codeLine: { javascript: 3, python: 3, cpp: 3, java: 3 },
      },
      {
        title: 'Accumulate Actual Sum',
        description: 'Summing [3, 0, 1] gives actual = 4.',
        array: [3, 0, 1],
        highlightIndices: [0, 1, 2],
        variables: { expected: 6, actual: 4 },
        badge: { text: 'Actual sum = 4', tone: 'info' },
        codeLine: { javascript: 6, python: 4, cpp: 5, java: 5 },
      },
      {
        title: 'Subtract to Reveal Missing ID',
        description: '6 - 4 = 2! The missing badge ID is 2.',
        array: [3, 0, 1, '?→2'],
        foundIndices: [3],
        variables: { expected: 6, actual: 4, missing: 2 },
        badge: { text: 'Missing ID = 2 ✓', tone: 'success' },
        codeLine: { javascript: 8, python: 4, cpp: 6, java: 6 },
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is `expected` sum for an array of length n = 5 containing values from 0..5?',
        options: ['10', '15', '20', '25'],
        correctIndex: 1,
        explanation: '5 × 6 / 2 = 15.',
      },
      {
        id: 'q2',
        question: 'Which alternative bitwise operation also solves this in O(n) / O(1) without risking integer overflow?',
        options: ['Bitwise AND', 'Bitwise XOR', 'Bitwise NOT', 'Left Shift'],
        correctIndex: 1,
        explanation: 'Since a ^ a = 0, XORing all values with 0..n leaves only the missing number.',
      },
      {
        id: 'q3',
        question: 'If `ids = [1, 2, 3]`, which number is missing?',
        options: ['0', '2', '4', '1'],
        correctIndex: 0,
        explanation: 'n = 3 so range is 0..3; 0 is absent.',
      },
    ],
  },
];
