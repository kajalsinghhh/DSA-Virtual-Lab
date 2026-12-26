import { UserProgressState } from '../types/dsa';
import { SEEDED_DOUBTS } from '../data/doubts';
import { getAccountByLoginId } from './auth';

const LEGACY_STORAGE_KEY = 'dsa_playlab_state_v1';
const USER_STORAGE_PREFIX = 'dsa_playlab_user_state_v2_';

export const todayDateKey = () => new Date().toISOString().slice(0, 10);

function daysAgoKey(daysAgo: number): string {
  return new Date(Date.now() - daysAgo * 86400 * 1000).toISOString().slice(0, 10);
}

export function createDefaultState(loginId?: string): UserProgressState {
  const account = loginId ? getAccountByLoginId(loginId) : undefined;
  return {
    name: account?.displayName || 'Alex Student',
    loginId: account?.loginId || loginId || 'alex',
    bio: account?.bio || 'Preparing for coding interviews with visual DSA mastery.',
    dailyGoal: account?.dailyGoal ?? 5,
    role: account?.role || 'student',
    theme: 'dark',
    solvedProblemIds: ['arr-find-peak-signal'],
    attemptedProblemIds: ['arr-find-peak-signal', 'arr-pair-sum-indices'],
    quizCompletedIds: ['arr-find-peak-signal'],
    missionCompletedIds: [],
    sheetSolvedIds: ['sheet-1'],
    sheetRevisionIds: [],
    dailySolvedCounts: {
      [daysAgoKey(4)]: 2,
      [daysAgoKey(3)]: 3,
      [daysAgoKey(2)]: 1,
      [daysAgoKey(1)]: 4,
      [todayDateKey()]: 1,
    },
    doubts: SEEDED_DOUBTS,
    xp: 210,
    streakDays: 3,
    lastActiveDate: todayDateKey(),
    minutesSpent: 48,
    totalAttempts: 3,
    successfulAttempts: 2,
    submissions: [
      {
        problemId: 'arr-find-peak-signal',
        language: 'javascript',
        passed: true,
        passedCount: 4,
        totalCount: 4,
        runtimeMs: 14,
        timestamp: new Date(Date.now() - 3600 * 1000 * 5).toISOString(),
      },
    ],
    topicStudyCounts: {
      arrays: 2,
    },
    customProblems: [],
    assignments: [
      {
        id: 'assign-arrays-starter',
        title: 'Week 1: Array Foundations',
        dueDate: '2026-12-30',
        problemIds: ['arr-pair-sum-indices', 'arr-compact-zeroes', 'arr-best-subarray-sum'],
        description: 'Complete the visualization walkthrough, concept check, and submit working solutions.',
        createdAt: '2026-12-20',
      },
    ],
    notifications: [
      {
        id: 'n-1',
        title: 'Welcome to DSA PlayLab!',
        message: 'Track your daily solved target, ask topic doubts, and explore 6 approaches per problem.',
        time: 'Just now',
        read: false,
        tone: 'purple',
      },
      {
        id: 'n-2',
        title: 'Daily Goal Active',
        message: 'Solve your daily coding problems to extend your learning streak.',
        time: '2h ago',
        read: false,
        tone: 'amber',
      },
    ],
    codeApiEndpoint: '',
    supabaseUrl: '',
    supabaseAnonKey: '',
  };
}

export const DEFAULT_USER_STATE: UserProgressState = createDefaultState('alex');

function storageKeyFor(loginId?: string): string {
  if (!loginId) return LEGACY_STORAGE_KEY;
  return `${USER_STORAGE_PREFIX}${loginId.toLowerCase()}`;
}

export function loadProgressState(loginId?: string): UserProgressState {
  const key = storageKeyFor(loginId);
  const base = createDefaultState(loginId);
  try {
    const raw = localStorage.getItem(key) ?? (loginId === 'alex' ? localStorage.getItem(LEGACY_STORAGE_KEY) : null);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    const merged: UserProgressState = {
      ...base,
      ...parsed,
      dailySolvedCounts: {
        ...base.dailySolvedCounts,
        ...(parsed.dailySolvedCounts || {}),
      },
      doubts: parsed.doubts && parsed.doubts.length > 0 ? parsed.doubts : SEEDED_DOUBTS,
    };

    const today = todayDateKey();
    if (merged.lastActiveDate !== today) {
      const yesterday = daysAgoKey(1);
      merged.streakDays = merged.lastActiveDate === yesterday ? merged.streakDays + 1 : 1;
      merged.lastActiveDate = today;
    }

    return merged;
  } catch {
    return base;
  }
}

export function saveProgressState(state: UserProgressState): void {
  try {
    localStorage.setItem(storageKeyFor(state.loginId), JSON.stringify(state));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function resetProgressState(loginId?: string): UserProgressState {
  localStorage.removeItem(storageKeyFor(loginId));
  return createDefaultState(loginId);
}
