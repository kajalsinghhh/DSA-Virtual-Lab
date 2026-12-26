import React from 'react';
import {
  Award,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Code2,
  Flame,
  Shield,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DSA_TOPICS } from '../data/topics';
import { BADGES } from '../data/badges';
import { CircularProgress } from '../components/visuals/CircularProgress';

const ICON_MAP = {
  trophy: Trophy,
  code: Code2,
  star: Star,
  flame: Flame,
  zap: Zap,
  target: Target,
  shield: Shield,
  award: Award,
};

export const ProgressPage: React.FC = () => {
  const { state, allProblems, unlockedBadgeIds, navigate, todaySolvedCount } = useApp();

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.now() - (6 - i) * 86400 * 1000);
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString('en-US', { weekday: 'short' });
    return { key, label, count: state.dailySolvedCounts[key] || 0 };
  });

  const accuracy =
    state.totalAttempts > 0
      ? Math.round((state.successfulAttempts / state.totalAttempts) * 100)
      : 0;

  const overallPct =
    allProblems.length > 0
      ? Math.round((state.solvedProblemIds.length / allProblems.length) * 100)
      : 0;

  const topicStats = DSA_TOPICS.map((t) => {
    const list = allProblems.filter((p) => p.topicId === t.id);
    const solved = list.filter((p) => state.solvedProblemIds.includes(p.id)).length;
    const pct = list.length ? Math.round((solved / list.length) * 100) : 0;
    return { topic: t, total: list.length, solved, pct };
  });

  const strongAreas = topicStats.filter((s) => s.solved > 0).sort((a, b) => b.pct - a.pct).slice(0, 3);
  const weakAreas = topicStats.filter((s) => s.pct < 50 && s.total > 0).slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">My Progress Dashboard</h1>
        <p className="text-sm text-slate-400 mt-1">
          Track your verified accuracy, topic mastery, learning streak, and unlocked achievements.
        </p>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/35 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white">{state.totalAttempts}</div>
            <div className="text-xs text-slate-400">Total Attempts</div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/35 flex items-center justify-center">
            <Trophy className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white">
              {state.solvedProblemIds.length}{' '}
              <span className="text-sm text-slate-400 font-normal">/ {allProblems.length}</span>
            </div>
            <div className="text-xs text-slate-400">Problems Solved</div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
          <CircularProgress percentage={accuracy} size={56} strokeWidth={6} colorFrom="#38BDF8" colorTo="#10B981" />
          <div>
            <div className="text-2xl font-extrabold text-white">{accuracy}%</div>
            <div className="text-xs text-slate-400">Submission Accuracy</div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-violet-500/20 border border-violet-400/35 flex items-center justify-center">
            <Clock className="w-6 h-6 text-violet-300" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white">{state.minutesSpent}m</div>
            <div className="text-xs text-slate-400">Time Spent Learning</div>
          </div>
        </div>
      </div>

      {/* Daily Solve Tracker (Last 7 Days) */}
      <div className="glass-card rounded-2xl p-5 space-y-4 border border-emerald-500/20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-base font-bold text-white">
            <CalendarCheck2 className="w-5 h-5 text-emerald-400" />
            Daily Question Solve Tracker
          </div>
          <span className="text-xs font-bold text-emerald-300">
            Today: {todaySolvedCount} / {state.dailyGoal} Goal
          </span>
        </div>

        <div className="grid grid-cols-7 gap-3 items-end h-32 pt-2">
          {last7Days.map((d) => {
            const pct = Math.min(100, Math.round((d.count / Math.max(1, state.dailyGoal)) * 100));
            return (
              <div key={d.key} className="flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-[11px] font-mono font-bold text-white">{d.count}</span>
                <div className="w-full max-w-[36px] flex-1 bg-white/[0.06] rounded-xl flex items-end overflow-hidden">
                  <div
                    className="w-full rounded-xl bg-gradient-to-t from-violet-600 via-cyan-400 to-emerald-400 transition-all duration-500"
                    style={{ height: `${Math.max(pct, d.count > 0 ? 14 : 4)}%` }}
                  />
                </div>
                <span className="text-[11px] text-slate-400">{d.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Overview + Topic Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 glass-card rounded-2xl p-5 flex flex-col items-center justify-center gap-4">
          <h2 className="text-base font-bold text-white self-start">Overall Mastery</h2>
          <CircularProgress
            percentage={overallPct}
            size={150}
            strokeWidth={14}
            colorFrom="#38BDF8"
            colorTo="#8B5CF6"
            label={`${overallPct}%`}
          />
          <div className="w-full grid grid-cols-2 gap-3 text-center">
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
              <div className="text-lg font-extrabold text-orange-400">{state.streakDays} Days</div>
              <div className="text-[11px] text-slate-400">Active Streak</div>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
              <div className="text-lg font-extrabold text-cyan-300">{state.quizCompletedIds.length}</div>
              <div className="text-[11px] text-slate-400">Quizzes Passed</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 glass-card rounded-2xl p-5 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-cyan-400" />
            Topic-wise Progress
          </h2>

          <div className="space-y-3">
            {topicStats.map(({ topic, total, solved, pct }) => (
              <div key={topic.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <button
                    onClick={() => navigate({ page: 'topic', topicId: topic.id })}
                    className="font-semibold text-slate-200 hover:text-violet-300 transition-colors"
                  >
                    {topic.title}
                  </button>
                  <span className="font-mono text-slate-400">
                    {solved}/{total} ({pct}%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-white/[0.08] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.max(pct, solved > 0 ? 8 : 2)}%`,
                      background: `linear-gradient(90deg, ${topic.accentFrom}, ${topic.accentTo})`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Strong vs Weak Areas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card rounded-2xl p-5 space-y-3">
          <h3 className="text-sm font-bold text-emerald-300">Strong Areas</h3>
          {strongAreas.length === 0 ? (
            <p className="text-xs text-slate-400">Solve your first problem to reveal strengths!</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {strongAreas.map((s) => (
                <span key={s.topic.id} className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-semibold text-emerald-200">
                  {s.topic.title} · {s.pct}%
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="glass-card rounded-2xl p-5 space-y-3">
          <h3 className="text-sm font-bold text-amber-300">Recommended Focus Areas</h3>
          <div className="flex flex-wrap gap-2">
            {weakAreas.map((s) => (
              <button
                key={s.topic.id}
                onClick={() => navigate({ page: 'topic', topicId: s.topic.id })}
                className="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-xs font-semibold text-amber-200 hover:bg-amber-500/25 transition-colors"
              >
                {s.topic.title} →
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* All Achievements */}
      <div className="glass-card rounded-2xl p-5 space-y-4">
        <h2 className="text-base font-bold text-white">
          Achievements ({unlockedBadgeIds.length} / {BADGES.length} Unlocked)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {BADGES.map((b) => {
            const Icon = ICON_MAP[b.icon];
            const unlocked = unlockedBadgeIds.includes(b.id);
            return (
              <div
                key={b.id}
                className={`rounded-2xl p-4 border text-center space-y-2 transition-all ${
                  unlocked
                    ? 'bg-violet-500/15 border-violet-400/40'
                    : 'bg-white/[0.02] border-white/10 opacity-50'
                }`}
              >
                <div
                  className="w-11 h-11 mx-auto rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: unlocked ? `${b.color}28` : 'rgba(255,255,255,0.06)' }}
                >
                  <Icon className="w-5 h-5" style={{ color: unlocked ? b.color : '#64748B' }} />
                </div>
                <div className="text-xs font-bold text-white">{b.name}</div>
                <div className="text-[10.5px] text-slate-400">{b.requirementText}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
