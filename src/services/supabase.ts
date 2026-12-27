/**
 * Supabase Integration Readiness Layer (Phase 7)
 *
 * DSA PlayLab persists progress locally in localStorage out of the box so the app
 * works immediately without external credentials. When you connect a Supabase
 * project URL & anon key inside Profile & Settings, the Leaderboard can sync
 * real scores across all students and devices.
 *
 * Recommended Supabase Schema for Live Global Leaderboard:
 *   create table public.leaderboard (
 *     login_id text primary key,
 *     display_name text not null,
 *     role text not null default 'student' check (role in ('student', 'teacher')),
 *     xp int not null default 0,
 *     solved int not null default 0,
 *     streak int not null default 0,
 *     level int not null default 1,
 *     updated_at timestamptz not null default now()
 *   );
 */

import { LeaderboardEntry, makeInitials, pickAccent } from '../data/leaderboard';

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

interface SupabaseLeaderboardRow {
  login_id: string;
  display_name: string;
  role?: 'student' | 'teacher';
  xp: number;
  solved: number;
  streak: number;
  level: number;
}

export function isSupabaseConfigured(cfg: SupabaseConfig): boolean {
  return Boolean(cfg.url.trim().startsWith('https://') && cfg.anonKey.trim().length > 20);
}

function normalizeBaseUrl(url: string): string {
  return url.trim().replace(/\/+$/, '');
}

export async function syncLeaderboardScore(
  cfg: SupabaseConfig,
  entry: {
    loginId: string;
    name: string;
    role: 'student' | 'teacher';
    xp: number;
    solved: number;
    streak: number;
    level: number;
  }
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!isSupabaseConfigured(cfg)) {
    return { ok: false, error: 'Supabase is not configured.' };
  }
  try {
    const res = await fetch(`${normalizeBaseUrl(cfg.url)}/rest/v1/leaderboard?on_conflict=login_id`, {
      method: 'POST',
      headers: {
        apikey: cfg.anonKey.trim(),
        Authorization: `Bearer ${cfg.anonKey.trim()}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal',
      },
      body: JSON.stringify({
        login_id: entry.loginId.toLowerCase(),
        display_name: entry.name,
        role: entry.role,
        xp: entry.xp,
        solved: entry.solved,
        streak: entry.streak,
        level: entry.level,
        updated_at: new Date().toISOString(),
      }),
    });
    if (!res.ok) {
      return { ok: false, error: `Supabase sync failed (HTTP ${res.status}). Check leaderboard table & RLS policies.` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Network error syncing score.' };
  }
}

export async function fetchGlobalLeaderboard(
  cfg: SupabaseConfig,
  currentLoginId: string
): Promise<{ ok: true; entries: LeaderboardEntry[] } | { ok: false; error: string }> {
  if (!isSupabaseConfigured(cfg)) {
    return { ok: false, error: 'Supabase is not configured.' };
  }
  try {
    const res = await fetch(
      `${normalizeBaseUrl(cfg.url)}/rest/v1/leaderboard?select=login_id,display_name,role,xp,solved,streak,level&order=xp.desc,solved.desc,streak.desc&limit=100`,
      {
        headers: {
          apikey: cfg.anonKey.trim(),
          Authorization: `Bearer ${cfg.anonKey.trim()}`,
        },
      }
    );
    if (!res.ok) {
      return { ok: false, error: `Could not load global rankings (HTTP ${res.status}).` };
    }
    const rows = (await res.json()) as SupabaseLeaderboardRow[];
    const normCurrent = currentLoginId.toLowerCase();
    const entries: LeaderboardEntry[] = rows.map((row) => {
      const id = row.login_id.toLowerCase();
      const isCurrentUser = id === normCurrent;
      return {
        id,
        name: isCurrentUser ? `${row.display_name} (You)` : row.display_name,
        handle: `@${id}`,
        xp: Number(row.xp) || 0,
        solved: Number(row.solved) || 0,
        streak: Number(row.streak) || 0,
        level: Number(row.level) || 1,
        avatarInitials: makeInitials(row.display_name),
        accent: isCurrentUser ? '#7C3AED' : pickAccent(id),
        role: row.role,
        isCurrentUser,
      };
    });
    return { ok: true, entries };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Network error loading leaderboard.' };
  }
}
