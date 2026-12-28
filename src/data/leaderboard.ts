import { UserProgressState } from '../types/dsa';
import { getLevelInfo } from './badges';
import { loadAccounts } from '../services/auth';
import { loadProgressState } from '../services/storage';

export interface LeaderboardEntry {
  id: string;
  name: string;
  handle: string;
  xp: number;
  solved: number;
  streak: number;
  level: number;
  avatarInitials: string;
  accent: string;
  role?: 'student' | 'teacher';
  isCurrentUser?: boolean;
}

const ACCENT_PALETTE = [
  '#7C3AED',
  '#06B6D4',
  '#10B981',
  '#F59E0B',
  '#EC4899',
  '#3B82F6',
  '#6366F1',
  '#14B8A6',
];

export function makeInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'DS';
  return parts
    .map((p) => p[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function pickAccent(key: string): string {
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return ACCENT_PALETTE[hash % ACCENT_PALETTE.length];
}

const DEMO_ACCOUNT_IDS = new Set(['alex', 'teacher']);

/**
 * Builds the real leaderboard strictly from real registered accounts with activity
 * plus the active in-memory user state. Excludes untouched demo accounts and has
 * zero fake/mock learners.
 */
export function buildLocalLeaderboard(activeState: UserProgressState): LeaderboardEntry[] {
  const accounts = loadAccounts();
  const byId = new Map<string, LeaderboardEntry>();
  const activeKey = (activeState.loginId || 'guest').toLowerCase();

  for (const acc of accounts) {
    const idKey = acc.loginId.toLowerCase();
    const isCurrent = idKey === activeKey;
    const prog = isCurrent ? activeState : loadProgressState(acc.loginId);
    const hasActivity = prog.xp > 0 || prog.solvedProblemIds.length > 0;

    // Never show untouched seeded demo accounts (e.g. Prof. Sharma / Alex) to fresh visitors
    if (!isCurrent && DEMO_ACCOUNT_IDS.has(idKey) && !hasActivity) {
      continue;
    }

    const name = isCurrent ? activeState.name : acc.displayName;
    const role = isCurrent ? activeState.role : acc.role;

    byId.set(idKey, {
      id: idKey,
      name: isCurrent ? `${name} (You)` : name,
      handle: `@${idKey}`,
      xp: prog.xp,
      solved: prog.solvedProblemIds.length,
      streak: prog.streakDays,
      level: getLevelInfo(prog.xp).level,
      avatarInitials: makeInitials(name),
      accent: isCurrent ? '#7C3AED' : pickAccent(acc.loginId),
      role,
      isCurrentUser: isCurrent,
    });
  }

  // Ensure the active user is always included even if not yet listed in accounts
  if (!byId.has(activeKey)) {
    byId.set(activeKey, {
      id: activeKey,
      name: `${activeState.name} (You)`,
      handle: `@${activeKey}`,
      xp: activeState.xp,
      solved: activeState.solvedProblemIds.length,
      streak: activeState.streakDays,
      level: getLevelInfo(activeState.xp).level,
      avatarInitials: makeInitials(activeState.name),
      accent: '#7C3AED',
      role: activeState.role,
      isCurrentUser: true,
    });
  }

  return [...byId.values()].sort(
    (a, b) =>
      b.xp - a.xp ||
      b.solved - a.solved ||
      b.streak - a.streak ||
      a.name.localeCompare(b.name)
  );
}
