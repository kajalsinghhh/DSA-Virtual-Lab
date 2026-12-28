import { UserProgressState } from '../types/dsa';
import { SEEDED_DOUBTS } from '../data/doubts';
import { getAccountByLoginId } from './auth';

const LEGACY_STORAGE_KEY = 'dsa_playlab_state_v1';
const USER_STORAGE_PREFIX = 'dsa_playlab_user_state_v2_';

export const todayDateKey = () => new Date().toISOString().slice(0, 10);

export function daysAgoKey(daysAgo: number): string {
  return new Date(Date.now() - daysAgo * 86400 * 1000).toISOString().slice(0, 10);
}

export function createDefaultState(loginId?: string): UserProgressState {
  const account = loginId && loginId !== 'guest' ? getAccountByLoginId(loginId) : undefined;
  const resolvedLoginId = account?.loginId || loginId || 'guest';
  return {
    name: account?.displayName || (resolvedLoginId === 'guest' ? 'Guest Learner' : resolvedLoginId),
    loginId: resolvedLoginId,
    bio: account?.bio || 'New learner starting my interactive DSA journey from scratch.',
    dailyGoal: account?.dailyGoal ?? 5,
    role: account?.role || 'student',
    theme: 'dark',
    solvedProblemIds: [],
    attemptedProblemIds: [],
    quizCompletedIds: [],
    missionCompletedIds: [],
    sheetSolvedIds: [],
    sheetRevisionIds: [],
    dailySolvedCounts: {},
    doubts: SEEDED_DOUBTS,
    xp: 0,
    streakDays: 0,
    lastActiveDate: '',
    minutesSpent: 0,
    totalAttempts: 0,
    successfulAttempts: 0,
    submissions: [],
    topicStudyCounts: {},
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

export const DEFAULT_USER_STATE: UserProgressState = createDefaultState('guest');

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
    const isUntouchedLegacySeed =
      parsed.xp === 210 &&
      parsed.streakDays === 3 &&
      parsed.totalAttempts === 3 &&
      Array.isArray(parsed.solvedProblemIds) &&
      parsed.solvedProblemIds.length === 1 &&
      parsed.solvedProblemIds[0] === 'arr-find-peak-signal';
    if (isUntouchedLegacySeed) {
      localStorage.removeItem(key);
      if (loginId === 'alex') localStorage.removeItem(LEGACY_STORAGE_KEY);
      return base;
    }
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
    const yesterday = daysAgoKey(1);
    if (merged.lastActiveDate && merged.lastActiveDate !== today && merged.lastActiveDate !== yesterday) {
      merged.streakDays = 0;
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
