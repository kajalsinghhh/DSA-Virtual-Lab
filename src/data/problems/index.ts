import { Problem, TopicId } from '../../types/dsa';
import { ARRAYS_PART_1 } from './arraysPart1';
import { ARRAYS_PART_2 } from './arraysPart2';
import { OTHER_TOPIC_PROBLEMS } from './otherTopics';
import { SHRADHA_SHEET_INTERACTIVE_PROBLEMS } from './shradhaSheetProblems';
import { PACK_ARRAYS } from './packArrays';
import { PACK_STRINGS } from './packStrings';
import { PACK_SEARCHING_SORTING } from './packSearchingSorting';
import { PACK_LINKED_LISTS } from './packLinkedLists';
import { PACK_STACKS_QUEUES } from './packStacksQueues';
import { PACK_RECURSION } from './packRecursion';
import { PACK_TREES } from './packTrees';
import { PACK_GRAPHS } from './packGraphs';
import { PACK_DP } from './packDP';
import { PACK_HASHING } from './packHashing';

/**
 * Unified Problem Registry
 * Scalable architecture designed for 1,000+ problems organized by topic, difficulty, and pattern.
 * Ships with 50+ verified interactive problems per topic across all 10 DSA categories.
 */
export const CORE_PROBLEMS: Problem[] = [
  ...ARRAYS_PART_1,
  ...ARRAYS_PART_2,
  ...SHRADHA_SHEET_INTERACTIVE_PROBLEMS,
  ...OTHER_TOPIC_PROBLEMS,
  ...PACK_ARRAYS,
  ...PACK_STRINGS,
  ...PACK_SEARCHING_SORTING,
  ...PACK_LINKED_LISTS,
  ...PACK_STACKS_QUEUES,
  ...PACK_RECURSION,
  ...PACK_TREES,
  ...PACK_GRAPHS,
  ...PACK_DP,
  ...PACK_HASHING,
];

export const ARRAY_PROBLEM_IDS = CORE_PROBLEMS.filter((p) => p.topicId === 'arrays').map((p) => p.id);

export function getAllProblems(customProblems: Problem[] = []): Problem[] {
  return [...CORE_PROBLEMS, ...customProblems];
}

export function getProblemById(id: string, customProblems: Problem[] = []): Problem | undefined {
  return getAllProblems(customProblems).find((p) => p.id === id);
}

export function getProblemsByTopic(topicId: TopicId, customProblems: Problem[] = []): Problem[] {
  return getAllProblems(customProblems).filter((p) => p.topicId === topicId);
}

export function getAllPatterns(customProblems: Problem[] = []): string[] {
  const set = new Set<string>();
  getAllProblems(customProblems).forEach((p) => p.patterns.forEach((pat) => set.add(pat)));
  return Array.from(set).sort();
}
