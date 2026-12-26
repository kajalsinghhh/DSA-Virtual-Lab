import { BadgeItem, UserProgressState } from '../types/dsa';

export const BADGES: BadgeItem[] = [
  {
    id: 'first-solve',
    name: 'DSA Beginner',
    description: 'Solve your very first DSA problem and pass all test cases.',
    icon: 'trophy',
    color: '#F59E0B',
    requirementText: 'Solve 1 problem',
  },
  {
    id: 'array-explorer',
    name: 'Array Explorer',
    description: 'Complete 3 problems inside the Arrays learning module.',
    icon: 'code',
    color: '#8B5CF6',
    requirementText: 'Solve 3 Array problems',
  },
  {
    id: 'problem-solver',
    name: 'Problem Solver',
    description: 'Solve 5 problems across any topics.',
    icon: 'star',
    color: '#10B981',
    requirementText: 'Solve 5 problems',
  },
  {
    id: 'streak-starter',
    name: 'Streak Keeper',
    description: 'Maintain an active coding streak of 3 or more days.',
    icon: 'flame',
    color: '#F97316',
    requirementText: '3+ day streak',
  },
  {
    id: 'quiz-master',
    name: 'Concept Scholar',
    description: 'Pass 3 Learning Check concept quizzes.',
    icon: 'shield',
    color: '#38BDF8',
    requirementText: 'Complete 3 quizzes',
  },
  {
    id: 'mission-agent',
    name: 'Mission Agent',
    description: 'Complete an Interactive Mission Mode challenge.',
    icon: 'target',
    color: '#EC4899',
    requirementText: 'Complete 1 mission',
  },
  {
    id: 'array-master',
    name: 'Array Champion',
    description: 'Solve 8 or more problems in the Arrays module.',
    icon: 'award',
    color: '#6366F1',
    requirementText: 'Solve 8 Array problems',
  },
  {
    id: 'xp-hunter',
    name: 'XP Hunter',
    description: 'Accumulate 1,000+ total XP through verified learning.',
    icon: 'zap',
    color: '#FACC15',
    requirementText: 'Earn 1,000 XP',
  },
];

export function computeUnlockedBadges(
  state: UserProgressState,
  arrayProblemIds: string[]
): string[] {
  const unlocked: string[] = [];
  const solvedCount = state.solvedProblemIds.length;
  const solvedArrays = state.solvedProblemIds.filter((id) => arrayProblemIds.includes(id)).length;

  if (solvedCount >= 1) unlocked.push('first-solve');
  if (solvedArrays >= 3) unlocked.push('array-explorer');
  if (solvedCount >= 5) unlocked.push('problem-solver');
  if (state.streakDays >= 3) unlocked.push('streak-starter');
  if (state.quizCompletedIds.length >= 3) unlocked.push('quiz-master');
  if (state.missionCompletedIds.length >= 1) unlocked.push('mission-agent');
  if (solvedArrays >= 8) unlocked.push('array-master');
  if (state.xp >= 1000) unlocked.push('xp-hunter');
  return unlocked;
}

export function getLevelInfo(xp: number): {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPct: number;
} {
  const step = 500;
  const level = Math.floor(xp / step) + 1;
  const titles = [
    'Code Novice',
    'Logic Builder',
    'Pattern Scout',
    'Algo Apprentice',
    'DSA Champion',
    'Interview Tactician',
    'System Architect',
    'Grandmaster',
  ];
  const title = titles[Math.min(level - 1, titles.length - 1)];
  const currentLevelXp = xp % step;
  const progressPct = Math.min(100, Math.round((currentLevelXp / step) * 100));
  return { level, title, currentLevelXp, nextLevelXp: step, progressPct };
}
