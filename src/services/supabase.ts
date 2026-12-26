/**
 * Supabase Integration Readiness Layer (Phase 7)
 *
 * DSA PlayLab persists progress locally in localStorage out of the box so the app
 * works immediately without external credentials. When you are ready to connect
 * authentication, teacher dashboards, and multi-device sync, configure your
 * Supabase project URL & anon key inside Profile & Settings (or .env variables).
 *
 * Recommended Supabase Schema:
 * - profiles (id uuid PK, display_name text, role text CHECK (role IN ('student','teacher')), xp int, streak_days int)
 * - problems (id text PK, title text, topic_id text, difficulty text, content jsonb, created_by uuid)
 * - submissions (id uuid PK, user_id uuid, problem_id text, language text, passed bool, runtime_ms int, created_at timestamptz)
 * - assignments (id uuid PK, teacher_id uuid, title text, due_date date, problem_ids text[], description text)
 */

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

export function isSupabaseConfigured(cfg: SupabaseConfig): boolean {
  return Boolean(cfg.url.trim().startsWith('https://') && cfg.anonKey.trim().length > 20);
}
