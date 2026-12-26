import { DoubtItem, TopicId } from '../types/dsa';
import { getTopicById } from './topics';

export const SEEDED_DOUBTS: DoubtItem[] = [
  {
    id: 'd-arr-1',
    topicId: 'arrays',
    authorName: 'Riya K.',
    authorRole: 'student',
    question: 'Why do we check `seen.has(need)` BEFORE inserting `nums[i]` into the Hash Map in Pair Sum?',
    answer:
      'If `target = 8` and `nums[i] = 4`, inserting `4` before checking would match `nums[i]` with itself (`[i, i]`). Checking first guarantees two distinct indices!',
    status: 'answered',
    createdAt: '2026-12-22',
  },
  {
    id: 'd-arr-2',
    topicId: 'arrays',
    authorName: 'Kabir M.',
    authorRole: 'student',
    question: 'When should I use Two Pointers vs Sliding Window on an Array problem?',
    answer:
      'Use Sliding Window when the problem asks about a contiguous subarray (sum, max length, fixed k). Use converging Two Pointers (`left`, `right`) when the array is sorted or comparing pair ends like Container With Most Water.',
    status: 'answered',
    createdAt: '2026-12-23',
  },
  {
    id: 'd-str-1',
    topicId: 'strings',
    authorName: 'Neha S.',
    authorRole: 'student',
    question: 'Why use a 26-element array instead of sorting characters to check Anagrams?',
    answer:
      'Sorting costs `O(n log n)`, whereas counting each character in a 26-slot array runs in linear `O(n)` time and `O(1)` space.',
    status: 'answered',
    createdAt: '2026-12-22',
  },
  {
    id: 'd-ss-1',
    topicId: 'searching-sorting',
    authorName: 'Arjun P.',
    authorRole: 'student',
    question: 'Why write `mid = l + Math.floor((r - l) / 2)` instead of `(l + r) / 2`?',
    answer:
      'In Java/C++, `l + r` can overflow 32-bit `INT_MAX` when indices are huge. `l + (r - l) / 2` computes the exact same midpoint safely without overflow.',
    status: 'answered',
    createdAt: '2026-12-21',
  },
  {
    id: 'd-ll-1',
    topicId: 'linked-lists',
    authorName: 'Sana T.',
    authorRole: 'student',
    question: 'What happens if I forget `next = curr.next` before `curr.next = prev` while reversing?',
    answer:
      'Overwriting `curr.next` immediately breaks the forward link to the rest of the list, making all remaining nodes unreachable!',
    status: 'answered',
    createdAt: '2026-12-22',
  },
  {
    id: 'd-sq-1',
    topicId: 'stacks-queues',
    authorName: 'Dev R.',
    authorRole: 'student',
    question: 'Why is a Stack better than counting `(` and `)` with an integer counter?',
    answer:
      'A single counter breaks on mixed bracket types like `([)]` where counts match (`1` each) yet the nesting order is invalid. A Stack enforces exact LIFO matching.',
    status: 'answered',
    createdAt: '2026-12-23',
  },
  {
    id: 'd-rec-1',
    topicId: 'recursion',
    authorName: 'Ishaan V.',
    authorRole: 'student',
    question: 'Which executes first in recursion — code before the recursive call or code after it?',
    answer:
      'Code BEFORE the recursive call executes while going DOWN the call stack (first). Code AFTER the recursive call executes while unwinding BACK UP (last).',
    status: 'answered',
    createdAt: '2026-12-21',
  },
  {
    id: 'd-tree-1',
    topicId: 'trees',
    authorName: 'Meera J.',
    authorRole: 'student',
    question: 'Why does Inorder traversal of a BST produce sorted numbers?',
    answer:
      'Inorder visits Left → Root → Right. Because every BST node guarantees `Left < Root < Right`, recursively visiting left first naturally outputs ascending order.',
    status: 'answered',
    createdAt: '2026-12-22',
  },
  {
    id: 'd-graph-1',
    topicId: 'graphs',
    authorName: 'Zaid K.',
    authorRole: 'student',
    question: 'When should I pick BFS over DFS in Graph problems?',
    answer:
      'Pick BFS (Queue) whenever you need the shortest path in an unweighted graph or level-by-level expansion. Pick DFS when exploring connected components, cycles, or topological ordering.',
    status: 'answered',
    createdAt: '2026-12-23',
  },
  {
    id: 'd-dp-1',
    topicId: 'dynamic-programming',
    authorName: 'Tanya B.',
    authorRole: 'student',
    question: 'How do I know if a problem needs Dynamic Programming instead of Greedy?',
    answer:
      'If a local optimal choice today can block a better global answer later (e.g. Coins `[1, 3, 4]` making `6`), Greedy fails — use DP to evaluate overlapping subproblems.',
    status: 'answered',
    createdAt: '2026-12-23',
  },
  {
    id: 'd-hash-1',
    topicId: 'hashing',
    authorName: 'Vikram D.',
    authorRole: 'student',
    question: 'When should I use `new Set()` vs `new Map()`?',
    answer:
      'Use a `Set` when you only care whether a value exists (`true`/`false`). Use a `Map` when you must attach extra data like its index or frequency count.',
    status: 'answered',
    createdAt: '2026-12-22',
  },
];

export function generateMentorDoubtReply(topicId: TopicId, question: string): string {
  const topic = getTopicById(topicId);
  const q = question.toLowerCase();

  if (q.includes('time') || q.includes('complexity') || q.includes('o(n')) {
    return `Great complexity question for ${topic?.title || topicId}! Start from the brute-force nested scan, identify repeated work, and apply ${topic?.patterns[0] || 'the core pattern'} to drop unnecessary inner loops. Check the Complexity Analysis & All Approaches tabs to compare all 6 trade-offs.`;
  }
  if (q.includes('why') || q.includes('use') || q.includes('map') || q.includes('pointer') || q.includes('stack')) {
    const tool = topic?.whyTools?.[0];
    if (tool) {
      return `We use ${tool.tool} because ${tool.why} (${tool.vsAlternative}). Watch the Step-by-Step Code Flow panel to see which line runs first, middle, and last!`;
    }
  }
  if (q.includes('first') || q.includes('last') || q.includes('order') || q.includes('step')) {
    return `Execution order always runs: (1) Edge-case guard & variable initialization FIRST, (2) Core loop/recursion advancing pointers or updating state in the MIDDLE, and (3) Final return value LAST. Open the "Code Flow (First → Last)" inspector inside any problem to trace each line aloud.`;
  }

  return `Great doubt on ${topic?.title || topicId}! Break it into 3 steps: (1) ${topic?.solveSteps?.[0] || 'Trace a small 4-element example by hand'}, (2) Check ${topic?.patterns?.slice(0, 2).join(' or ') || 'core patterns'}, and (3) Compare Brute Force vs Optimal inside the 6 Approaches tab. Your teacher can also add a custom follow-up note in Teacher Studio.`;
}
