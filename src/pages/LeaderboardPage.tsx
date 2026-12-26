import React, { useMemo } from 'react';
import { Crown, Flame, Star, Trophy } from 'lucide-react';
import { SEEDED_LEADERBOARD, LeaderboardEntry } from '../data/leaderboard';
import { useApp } from '../context/AppContext';

export const LeaderboardPage: React.FC = () => {
  const { state, levelInfo } = useApp();

  const entries = useMemo<LeaderboardEntry[]>(() => {
    const initials = state.name
      .split(' ')
      .map((s) => s[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const me: LeaderboardEntry = {
      id: 'current-user',
      name: `${state.name} (You)`,
      handle: '@you',
      xp: state.xp,
      solved: state.solvedProblemIds.length,
      streak: state.streakDays,
      level: levelInfo.level,
      avatarInitials: initials || 'ME',
      accent: '#7C3AED',
      isCurrentUser: true,
    };

    return [...SEEDED_LEADERBOARD, me].sort((a, b) => b.xp - a.xp);
  }, [state, levelInfo.level]);

  const topThree = entries.slice(0, 3);
  const myRank = entries.findIndex((e) => e.isCurrentUser) + 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
            <Trophy className="w-7 h-7 text-amber-400" />
            Leaderboard
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Your live rank updates automatically as you earn XP from verified code & quizzes.
          </p>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-violet-500/15 border border-violet-400/30 text-sm font-bold text-white">
          Your Rank: <span className="text-cyan-300">#{myRank}</span> of {entries.length}
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
              <Crown className={`w-6 h-6 mx-auto ${idx === 0 ? 'text-amber-300' : idx === 1 ? 'text-slate-200' : 'text-orange-300'}`} />
              <div
                className="w-12 h-12 rounded-full mx-auto flex items-center justify-center font-extrabold text-white text-sm shadow-lg"
                style={{ backgroundColor: entry.accent }}
              >
                {entry.avatarInitials}
              </div>
              <div className="text-base font-extrabold text-white">{entry.name}</div>
              <div className="text-xs text-slate-400">{entry.handle} · Level {entry.level}</div>
              <div className="text-lg font-extrabold text-amber-300">
                {entry.xp.toLocaleString()} XP
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Rankings Table */}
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
              {entries.map((e, idx) => (
                <tr
                  key={e.id}
                  className={
                    e.isCurrentUser
                      ? 'bg-violet-500/20 border-l-4 border-l-violet-400'
                      : 'hover:bg-white/[0.03]'
                  }
                >
                  <td className="px-4 py-3.5 font-mono font-bold text-slate-300">#{idx + 1}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                        style={{ backgroundColor: e.accent }}
                      >
                        {e.avatarInitials}
                      </div>
                      <div>
                        <div className="font-bold text-white">{e.name}</div>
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
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
