import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Cloud,
  Crown,
  Database,
  Flame,
  RefreshCw,
  Search,
  Star,
  Trophy,
  UserPlus,
} from 'lucide-react';
import { buildLocalLeaderboard, LeaderboardEntry } from '../data/leaderboard';
import {
  fetchGlobalLeaderboard,
  isSupabaseConfigured,
  syncLeaderboardScore,
} from '../services/supabase';
import { useApp } from '../context/AppContext';

type SortKey = 'xp' | 'solved' | 'streak';

export const LeaderboardPage: React.FC = () => {
  const { state, levelInfo, navigate, setAuthModalOpen } = useApp();
  const [sortKey, setSortKey] = useState<SortKey>('xp');
  const [query, setQuery] = useState('');
  const [globalEntries, setGlobalEntries] = useState<LeaderboardEntry[] | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [syncError, setSyncError] = useState('');

  const supabaseCfg = useMemo(
    () => ({ url: state.supabaseUrl, anonKey: state.supabaseAnonKey }),
    [state.supabaseUrl, state.supabaseAnonKey]
  );
  const hasSupabase = isSupabaseConfigured(supabaseCfg);

  const activeLoginId = state.loginId || 'student';

  const loadGlobal = useCallback(async () => {
    if (!hasSupabase) return;
    setSyncing(true);
    setSyncError('');
    await syncLeaderboardScore(supabaseCfg, {
      loginId: activeLoginId,
      name: state.name,
      role: state.role,
      xp: state.xp,
      solved: state.solvedProblemIds.length,
      streak: state.streakDays,
      level: levelInfo.level,
    });
    const res = await fetchGlobalLeaderboard(supabaseCfg, activeLoginId);
    if (res.ok) {
      setGlobalEntries(res.entries);
    } else {
      setGlobalEntries(null);
      setSyncError(res.error);
    }
    setSyncing(false);
  }, [
    hasSupabase,
    supabaseCfg,
    activeLoginId,
    state.name,
    state.role,
    state.xp,
    state.solvedProblemIds.length,
    state.streakDays,
    levelInfo.level,
  ]);

  useEffect(() => {
    if (hasSupabase) {
      void loadGlobal();
    } else {
      setGlobalEntries(null);
      setSyncError('');
    }
  }, [hasSupabase, loadGlobal]);

  const baseEntries = useMemo<LeaderboardEntry[]>(() => {
    if (hasSupabase && globalEntries && globalEntries.length > 0) {
      return globalEntries;
    }
    return buildLocalLeaderboard(state);
  }, [hasSupabase, globalEntries, state]);

  const sortedEntries = useMemo(() => {
    const list = [...baseEntries].sort((a, b) => {
      if (sortKey === 'solved') {
        return b.solved - a.solved || b.xp - a.xp || b.streak - a.streak;
      }
      if (sortKey === 'streak') {
        return b.streak - a.streak || b.xp - a.xp || b.solved - a.solved;
      }
      return b.xp - a.xp || b.solved - a.solved || b.streak - a.streak;
    });
    return list;
  }, [baseEntries, sortKey]);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sortedEntries;
    return sortedEntries.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.handle.toLowerCase().includes(q)
    );
  }, [sortedEntries, query]);

  const topThree = sortedEntries.slice(0, 3);
  const myRank = Math.max(1, sortedEntries.findIndex((e) => e.isCurrentUser) + 1);
  const isGlobalLive = hasSupabase && globalEntries !== null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
              <Trophy className="w-7 h-7 text-amber-400" />
              Real Leaderboard
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                isGlobalLive
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                  : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35'
              }`}
            >
              {isGlobalLive ? <Cloud className="w-3.5 h-3.5" /> : <Database className="w-3.5 h-3.5" />}
              {isGlobalLive ? 'Global Live (Supabase)' : 'Real Accounts (This Device)'}
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            {isGlobalLive
              ? 'Synced across all connected learners in real time — zero mock users.'
              : 'Showing only real accounts saved on this device — zero fake/mock users. Connect Supabase in Settings for class-wide global rankings.'}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {hasSupabase && (
            <button
              onClick={() => void loadGlobal()}
              disabled={syncing}
              className="px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/15 text-xs font-semibold text-slate-200 hover:bg-white/10 inline-flex items-center gap-1.5 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
              {syncing ? 'Syncing...' : 'Sync Now'}
            </button>
          )}
          <div className="px-4 py-2 rounded-2xl bg-violet-500/15 border border-violet-400/30 text-sm font-bold text-white">
            Your Rank: <span className="text-cyan-300">#{myRank}</span> of {sortedEntries.length}
          </div>
        </div>
      </div>

      {/* Sync error banner (honest feedback) */}
      {syncError && (
        <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 px-4 py-3 text-xs text-amber-200 flex items-center justify-between gap-3 flex-wrap">
          <span>{syncError} Showing real local device rankings meanwhile.</span>
          <button
            onClick={() => navigate({ page: 'profile' })}
            className="font-bold text-amber-300 underline"
          >
            Check Supabase Settings
          </button>
        </div>
      )}

      {/* Multi-device setup callout when running local-only */}
      {!hasSupabase && (
        <div className="glass-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 border border-cyan-500/20">
          <div className="space-y-0.5 text-xs">
            <div className="font-bold text-white">Want a live multi-device classroom leaderboard?</div>
            <div className="text-slate-400">
              Create additional student accounts on this PC to compare immediately, or connect your free Supabase project URL & key for global live rankings.
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setAuthModalOpen(true)}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/[0.07] border border-white/15 text-slate-200 hover:bg-white/10 inline-flex items-center gap-1.5"
            >
              <UserPlus className="w-3.5 h-3.5" />
              Switch / Add Account
            </button>
            <button
              onClick={() => navigate({ page: 'profile' })}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-white btn-primary inline-flex items-center gap-1.5"
            >
              Connect Supabase
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Real Podium (dynamic columns so no fake empty cards) */}
      <div
        className={`grid gap-4 ${
          topThree.length === 1
            ? 'grid-cols-1 max-w-md'
            : topThree.length === 2
            ? 'grid-cols-1 sm:grid-cols-2'
            : 'grid-cols-1 sm:grid-cols-3'
        }`}
      >
        {topThree.map((entry, idx) => {
          const colors = [
            'from-amber-400/25 to-orange-500/10 border-amber-400/40',
            'from-slate-300/20 to-slate-500/5 border-slate-300/30',
            'from-orange-500/20 to-amber-700/10 border-orange-400/30',
          ];
          return (
            <div
              key={entry.id}
              className={`rounded-2xl p-5 border bg-gradient-to-br text-center space-y-2 ${colors[idx]}`}
            >
              <Crown
                className={`w-6 h-6 mx-auto ${
                  idx === 0 ? 'text-amber-300' : idx === 1 ? 'text-slate-200' : 'text-orange-300'
                }`}
              />
              <div
                className="w-12 h-12 rounded-full mx-auto flex items-center justify-center font-extrabold text-white text-sm shadow-lg"
                style={{ backgroundColor: entry.accent }}
              >
                {entry.avatarInitials}
              </div>
              <div className="text-base font-extrabold text-white">{entry.name}</div>
              <div className="text-xs text-slate-400">
                {entry.handle} · Level {entry.level}
                {entry.role === 'teacher' ? ' · Teacher' : ''}
              </div>
              <div className="text-lg font-extrabold text-amber-300">
                {entry.xp.toLocaleString()} XP
              </div>
              <div className="text-[11px] text-slate-400">
                {entry.solved} solved · {entry.streak}d streak
              </div>
            </div>
          );
        })}
      </div>

      {/* Toolbar: Search + Sort */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search real learners..."
            className="w-full h-9 pl-9 pr-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-400"
          />
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-slate-400 mr-1">Sort by:</span>
          {([
            { id: 'xp', label: 'XP' },
            { id: 'solved', label: 'Solved' },
            { id: 'streak', label: 'Streak' },
          ] as Array<{ id: SortKey; label: string }>).map((opt) => (
            <button
              key={opt.id}
              onClick={() => setSortKey(opt.id)}
              className={`px-3 py-1.5 rounded-lg font-semibold border transition-colors ${
                sortKey === opt.id
                  ? 'bg-violet-600 border-violet-400 text-white'
                  : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Full Real Rankings Table */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <th className="px-4 py-3.5 w-16">Rank</th>
                <th className="px-4 py-3.5">Learner</th>
                <th className="px-4 py-3.5 hidden sm:table-cell">Solved</th>
                <th className="px-4 py-3.5 hidden sm:table-cell">Streak</th>
                <th className="px-4 py-3.5">Level</th>
                <th className="px-4 py-3.5 text-right">XP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {filteredEntries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-400 text-sm">
                    No registered learners match "{query}".
                  </td>
                </tr>
              ) : (
                filteredEntries.map((e) => {
                  const actualRank = sortedEntries.findIndex((item) => item.id === e.id) + 1;
                  return (
                    <tr
                      key={e.id}
                      className={
                        e.isCurrentUser
                          ? 'bg-violet-500/20 border-l-4 border-l-violet-400'
                          : 'hover:bg-white/[0.03]'
                      }
                    >
                      <td className="px-4 py-3.5 font-mono font-bold text-slate-300">
                        #{actualRank}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                            style={{ backgroundColor: e.accent }}
                          >
                            {e.avatarInitials}
                          </div>
                          <div>
                            <div className="font-bold text-white flex items-center gap-2">
                              <span>{e.name}</span>
                              {e.role === 'teacher' && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold">
                                  Teacher
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-400">{e.handle}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 hidden sm:table-cell text-slate-200">{e.solved}</td>
                      <td className="px-4 py-3.5 hidden sm:table-cell">
                        <span className="inline-flex items-center gap-1 text-orange-300 text-xs font-semibold">
                          <Flame className="w-3.5 h-3.5" />
                          {e.streak}d
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-violet-300 font-semibold">Lv {e.level}</td>
                      <td className="px-4 py-3.5 text-right font-bold text-amber-300">
                        <span className="inline-flex items-center justify-end gap-1">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          {e.xp.toLocaleString()}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Start earning XP CTA when current user is still at 0 */}
      {state.xp === 0 && (
        <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/25 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-emerald-100">
            <strong className="text-emerald-300">Ready to climb the board?</strong> Solve any problem or pass a Learning Check quiz to earn your first XP and start your streak!
          </div>
          <button
            onClick={() => navigate({ page: 'practice' })}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white btn-primary inline-flex items-center gap-1.5"
          >
            Solve First Problem
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
