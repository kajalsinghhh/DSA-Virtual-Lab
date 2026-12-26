import { UserAccount } from '../types/dsa';

const ACCOUNTS_KEY = 'dsa_playlab_accounts_v1';
const SESSION_KEY = 'dsa_playlab_active_user_v1';

function hashPassword(raw: string): string {
  // Deterministic lightweight client-side hash for local demo accounts
  let hash = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `h_${(hash >>> 0).toString(16)}`;
}

const SEEDED_ACCOUNTS: UserAccount[] = [
  {
    id: 'usr-alex',
    loginId: 'alex',
    passwordHash: hashPassword('demo123'),
    displayName: 'Alex Student',
    role: 'student',
    dailyGoal: 5,
    bio: 'Preparing for campus coding interviews and mastering Arrays & DP.',
    createdAt: '2026-12-20',
  },
  {
    id: 'usr-prof',
    loginId: 'teacher',
    passwordHash: hashPassword('teach123'),
    displayName: 'Prof. Sharma',
    role: 'teacher',
    dailyGoal: 5,
    bio: 'DSA Instructor guiding cohort students through interactive visualizations.',
    createdAt: '2026-12-20',
  },
];

export function loadAccounts(): UserAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(SEEDED_ACCOUNTS));
      return SEEDED_ACCOUNTS;
    }
    const parsed = JSON.parse(raw) as UserAccount[];
    return parsed.length > 0 ? parsed : SEEDED_ACCOUNTS;
  } catch {
    return SEEDED_ACCOUNTS;
  }
}

function saveAccounts(accounts: UserAccount[]): void {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage quota issues
  }
}

export function getActiveLoginId(): string | null {
  try {
    return localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

export function setActiveLoginId(loginId: string | null): void {
  try {
    if (loginId) localStorage.setItem(SESSION_KEY, loginId.toLowerCase());
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore
  }
}

export function getAccountByLoginId(loginId: string): UserAccount | undefined {
  const norm = loginId.trim().toLowerCase();
  return loadAccounts().find((a) => a.loginId.toLowerCase() === norm);
}

export function authenticateUser(
  loginId: string,
  password: string
): { ok: true; account: UserAccount } | { ok: false; error: string } {
  const norm = loginId.trim().toLowerCase();
  if (!norm || !password) {
    return { ok: false, error: 'Please enter both Login ID and Password.' };
  }
  const accounts = loadAccounts();
  const found = accounts.find((a) => a.loginId.toLowerCase() === norm);
  if (!found) {
    return { ok: false, error: `No account found for "${loginId}". Try registering or use demo account "alex" / "demo123".` };
  }
  if (found.passwordHash !== hashPassword(password)) {
    return { ok: false, error: 'Incorrect password. Please try again.' };
  }
  setActiveLoginId(found.loginId);
  return { ok: true, account: found };
}

export function registerAccount(params: {
  loginId: string;
  password: string;
  displayName: string;
  role: 'student' | 'teacher';
  dailyGoal?: number;
}): { ok: true; account: UserAccount } | { ok: false; error: string } {
  const norm = params.loginId.trim().toLowerCase();
  if (norm.length < 3) {
    return { ok: false, error: 'Login ID must be at least 3 characters (email or username).' };
  }
  if (params.password.length < 4) {
    return { ok: false, error: 'Password must be at least 4 characters.' };
  }
  const accounts = loadAccounts();
  if (accounts.some((a) => a.loginId.toLowerCase() === norm)) {
    return { ok: false, error: `Login ID "${params.loginId}" is already registered. Sign in instead.` };
  }
  const created: UserAccount = {
    id: `usr-${Date.now()}`,
    loginId: norm,
    passwordHash: hashPassword(params.password),
    displayName: params.displayName.trim() || params.loginId.trim(),
    role: params.role,
    dailyGoal: params.dailyGoal ?? 5,
    bio: params.role === 'teacher' ? 'DSA Mentor & Instructor' : 'Building daily DSA consistency!',
    createdAt: new Date().toISOString().slice(0, 10),
  };
  saveAccounts([...accounts, created]);
  setActiveLoginId(created.loginId);
  return { ok: true, account: created };
}

export function updateAccountDetails(
  loginId: string,
  patch: Partial<Pick<UserAccount, 'displayName' | 'role' | 'dailyGoal' | 'bio'>> & {
    newPassword?: string;
  }
): UserAccount | null {
  const accounts = loadAccounts();
  const norm = loginId.toLowerCase();
  let updatedAccount: UserAccount | null = null;
  const next = accounts.map((acc) => {
    if (acc.loginId.toLowerCase() !== norm) return acc;
    updatedAccount = {
      ...acc,
      displayName: patch.displayName ?? acc.displayName,
      role: patch.role ?? acc.role,
      dailyGoal: patch.dailyGoal ?? acc.dailyGoal,
      bio: patch.bio ?? acc.bio,
      passwordHash:
        patch.newPassword && patch.newPassword.length >= 4
          ? hashPassword(patch.newPassword)
          : acc.passwordHash,
    };
    return updatedAccount;
  });
  saveAccounts(next);
  return updatedAccount;
}
