import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CalendarCheck2,
  CheckCircle2,
  Code2,
  Crown,
  Flame,
  Lightbulb,
  Rocket,
  Shield,
  Star,
  Target,
  Timer,
  Trophy,
  Zap,
} from 'lucide-react';
import heroTutorImg from '../assets/hero-tutor.jpg';
import challengePeakImg from '../assets/challenge-peak.jpg';
import { useApp } from '../context/AppContext';
import { DSA_TOPICS, TOTAL_LIBRARY_CAPACITY } from '../data/topics';
import { BADGES } from '../data/badges';
import { MISSIONS } from '../data/missions';
import { TopicIllustration } from '../components/visuals/TopicIllustration';
import { SparklineChart } from '../components/visuals/SparklineChart';
import { CircularProgress } from '../components/visuals/CircularProgress';
import { DifficultyBadge } from '../components/ui/Badge';
import { VoiceButton } from '../components/voice/VoiceButton';

const BADGE_ICON_MAP = {
  trophy: Trophy,
  code: Code2,
  star: Star,
  flame: Flame,
  zap: Zap,
  target: Target,
  shield: Shield,
  award: Award,
};

const LEARNING_TIPS = [
  'Try visualizing the problem with a small 5-element array before writing a single line of code!',
  'Ask yourself: "Can a Hash Map turn this nested O(n²) lookup into O(1)?"',
  'Always trace edge cases: empty array, single element, duplicates, and all-negative values.',
  'When two pointers converge inward, clearly state the invariant for why discarding one side is safe.',
];

export const DashboardPage: React.FC = () => {
  const { state, allProblems, navigate, unlockedBadgeIds, levelInfo, todaySolvedCount } = useApp();
  const [secondsLeft, setSecondsLeft] = useState(5 * 60);
  const [tipIndex, setTipIndex] = useState(0);

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.now() - (6 - i) * 86400 * 1000);
    const key = d.toISOString().slice(0, 10);
    const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2);
    return { key, dayLabel, count: state.dailySolvedCounts[key] || 0 };
  });
  const dailyPct = Math.min(100, Math.round((todaySolvedCount / Math.max(1, state.dailyGoal)) * 100));

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 5 * 60));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const solvedCount = state.solvedProblemIds.length;
  const totalLiveProblems = allProblems.length;
  const completionPct =
    totalLiveProblems > 0 ? Math.round((solvedCount / totalLiveProblems) * 100) : 0;

  const dailyMission = MISSIONS[0];

  return (
    <div className="space-y-6">
      {/* Main Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="keep-dark relative overflow-hidden rounded-3xl border border-violet-500/30 shadow-2xl min-h-[215px] flex items-center"
      >
        <img
          src={heroTutorImg}
          alt="DSA PlayLab friendly AI coding tutor surrounded by binary tree and code visualizations"
          className="absolute inset-0 w-full h-full object-cover object-[78%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D22] via-[#0E1130]/90 to-transparent" />

        <div className="relative z-10 p-6 sm:p-8 lg:p-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-[11px] font-semibold text-violet-200">
            <Rocket className="w-3.5 h-3.5 text-cyan-300" />
            Learn DSA. Visualize Logic. Play. Code. Master Interviews.
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-white leading-[1.12] tracking-tight">
            Welcome to Your{' '}
            <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
              DSA
            </span>{' '}
            Learning Journey!
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-lg leading-relaxed">
            Understand algorithms visually, practice coding, and become interview-ready.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => navigate({ page: 'topic', topicId: 'arrays' })}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white btn-primary"
            >
              Start Learning
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate({ page: 'visual-lab' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-violet-100 bg-white/10 hover:bg-white/15 border border-white/15 backdrop-blur-sm transition-colors"
            >
              Open Visual Lab
            </button>
            <button
              onClick={() => navigate({ page: 'apna-sheet' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-cyan-200 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 backdrop-blur-sm transition-colors"
            >
              375 DSA Sheet
            </button>
            <VoiceButton
              label="dashboard-welcome"
              buttonText="Voice Guide"
              text={`Welcome back ${state.name}! Today you have solved ${todaySolvedCount} out of your daily goal of ${state.dailyGoal} problems. Click Start Learning to explore Arrays, open the 375 DSA Sheet, or launch Visual Lab to see algorithms step by step.`}
              className="py-2.5 px-4 text-sm"
            />
          </div>
        </div>
      </motion.section>

      {/* 5 KPI Stat Cards Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Problems Solved */}
        <button
          onClick={() => navigate({ page: 'progress' })}
          className="glass-card glass-card-hover rounded-2xl p-4 text-left relative overflow-hidden"
        >
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-400/35 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
            <span className="text-[11px] font-bold text-emerald-400">
              {solvedCount}/{totalLiveProblems}
            </span>
          </div>
          <div className="mt-3 text-2xl font-extrabold text-white">{solvedCount}</div>
          <div className="text-xs text-slate-400">Problems Solved</div>
          <SparklineChart
            id="solved"
            data={solvedCount === 0 ? [0, 0, 0, 0, 0, 0] : [0, 1, 1, 2, 2, solvedCount]}
            color="#10B981"
            className="w-full h-7 mt-1"
          />
        </button>

        {/* Learning Streak */}
        <button
          onClick={() => navigate({ page: 'challenges' })}
          className="glass-card glass-card-hover rounded-2xl p-4 text-left relative overflow-hidden"
        >
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-full bg-orange-500/20 border border-orange-400/35 flex items-center justify-center">
              <Flame className="w-5 h-5 text-orange-400" />
            </div>
            <span className="text-[11px] font-bold text-amber-300">
              {state.streakDays > 0 ? 'Active' : 'Start today'}
            </span>
          </div>
          <div className="mt-3 text-2xl font-extrabold text-white">
            {state.streakDays} {state.streakDays === 1 ? 'Day' : 'Days'}
          </div>
          <div className="text-xs text-slate-400">Learning Streak</div>
          <SparklineChart
            id="streak"
            data={state.streakDays === 0 ? [0, 0, 0, 0, 0, 0] : [0, 1, 1, 2, 2, state.streakDays]}
            color="#F59E0B"
            className="w-full h-7 mt-1"
          />
        </button>

        {/* Current Level */}
        <button
          onClick={() => navigate({ page: 'progress' })}
          className="glass-card glass-card-hover rounded-2xl p-4 text-left flex flex-col justify-between"
        >
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-full bg-violet-500/20 border border-violet-400/35 flex items-center justify-center">
              <Crown className="w-5 h-5 text-violet-300" />
            </div>
            <span className="text-[11px] font-semibold text-violet-300">
              {levelInfo.progressPct}%
            </span>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-extrabold text-white">Level {levelInfo.level}</div>
            <div className="text-xs text-slate-400">{levelInfo.title}</div>
          </div>
          <div className="w-full h-2 mt-3 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-500"
              style={{ width: `${levelInfo.progressPct}%` }}
            />
          </div>
        </button>

        {/* Total XP */}
        <button
          onClick={() => navigate({ page: 'leaderboard' })}
          className="glass-card glass-card-hover rounded-2xl p-4 text-left relative overflow-hidden"
        >
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-400/35 flex items-center justify-center">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            </div>
            <span className="text-[11px] font-bold text-amber-300">XP</span>
          </div>
          <div className="mt-3 text-2xl font-extrabold text-white">
            {state.xp.toLocaleString()}{' '}
            <span className="text-xs font-semibold text-slate-400">XP</span>
          </div>
          <div className="text-xs text-slate-400">Total Experience</div>
          <SparklineChart
            id="xp"
            data={state.xp === 0 ? [0, 0, 0, 0, 0, 0] : [0, 50, 100, 150, 200, state.xp]}
            color="#FBBF24"
            className="w-full h-7 mt-1"
          />
        </button>

        {/* Course Complete Ring */}
        <button
          onClick={() => navigate({ page: 'learn' })}
          className="glass-card glass-card-hover rounded-2xl p-4 flex items-center gap-4 text-left"
        >
          <CircularProgress
            percentage={completionPct}
            size={66}
            strokeWidth={7}
            colorFrom="#38BDF8"
            colorTo="#8B5CF6"
          />
          <div>
            <div className="text-xl font-extrabold text-white">{completionPct}%</div>
            <div className="text-xs text-slate-400 leading-snug">
              Course Complete
            </div>
            <div className="text-[10px] text-violet-300 mt-1">
              {TOTAL_LIBRARY_CAPACITY.toLocaleString()}+ library capacity
            </div>
          </div>
        </button>
      </section>

      {/* Main Content Split: 10 Topic Cards + Right Side Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Explore DSA Topics */}
        <section className="xl:col-span-9 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
              <Rocket className="w-5 h-5 text-violet-400" />
              Explore DSA Topics
            </h2>
            <button
              onClick={() => navigate({ page: 'learn' })}
              className="text-xs font-semibold text-violet-300 hover:text-white inline-flex items-center gap-1 transition-colors"
            >
              View All Topics
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5 gap-3.5">
            {DSA_TOPICS.map((topic, i) => {
              const topicProblems = allProblems.filter((p) => p.topicId === topic.id);
              const solvedInTopic = topicProblems.filter((p) =>
                state.solvedProblemIds.includes(p.id)
              ).length;
              const pct =
                topicProblems.length > 0
                  ? Math.round((solvedInTopic / topicProblems.length) * 100)
                  : 0;

              return (
                <motion.div
                  key={topic.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="glass-card glass-card-hover rounded-2xl p-3.5 flex flex-col justify-between group"
                >
                  <div>
                    <div
                      onClick={() => navigate({ page: 'topic', topicId: topic.id })}
                      className="keep-dark cursor-pointer rounded-xl bg-[#0A0E20]/80 border border-white/5 p-2 mb-3 flex items-center justify-center group-hover:border-violet-400/35 transition-colors"
                    >
                      <TopicIllustration topicId={topic.id} className="w-full h-20" />
                    </div>

                    <div className="flex items-start justify-between gap-1">
                      <h3 className="text-[14px] font-bold text-white leading-snug">
                        {topic.title}
                      </h3>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 min-h-[30px]">
                      {topic.shortDesc}
                    </p>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-slate-200">{pct}%</span>
                      <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${Math.max(pct, solvedInTopic > 0 ? 12 : 4)}%`,
                            background: `linear-gradient(90deg, ${topic.accentFrom}, ${topic.accentTo})`,
                          }}
                        />
                      </div>
                      <DifficultyBadge difficulty={topic.difficulty} className="px-2 py-0 text-[10px]" />
                    </div>

                    <div className="text-[10px] text-slate-400">
                      {solvedInTopic}/{topicProblems.length} solved · {topic.targetCapacity} cap
                    </div>

                    <button
                      onClick={() => navigate({ page: 'topic', topicId: topic.id })}
                      className="w-full py-2 rounded-xl text-xs font-bold text-white btn-primary inline-flex items-center justify-center gap-1"
                    >
                      Explore
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Right Side Panel */}
        <aside className="xl:col-span-3 space-y-4">
          {/* Daily Solved Question Tracker */}
          <div className="glass-card rounded-2xl p-4 space-y-3 border border-emerald-500/25">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-sm font-bold text-white">
                <CalendarCheck2 className="w-4 h-4 text-emerald-400" />
                Daily Solve Tracker
              </div>
              <span className="text-xs font-extrabold text-emerald-300">
                {todaySolvedCount} / {state.dailyGoal} today
              </span>
            </div>

            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500"
                style={{ width: `${dailyPct}%` }}
              />
            </div>

            <div className="grid grid-cols-7 gap-1.5 pt-1">
              {last7Days.map((d) => {
                const h = Math.min(36, Math.max(6, d.count * 8));
                return (
                  <div key={d.key} className="flex flex-col items-center gap-1" title={`${d.key}: ${d.count} solved`}>
                    <div className="h-10 w-full flex items-end justify-center">
                      <div
                        className={`w-full max-w-[16px] rounded-t-md ${
                          d.count > 0 ? 'bg-gradient-to-t from-violet-500 to-emerald-400' : 'bg-white/10'
                        }`}
                        style={{ height: `${h}px` }}
                      />
                    </div>
                    <span className="text-[9.5px] font-mono text-slate-400">{d.dayLabel}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Today's Challenge Card */}
          <div className="glass-card rounded-2xl overflow-hidden border border-violet-500/25">
            <div className="keep-dark relative h-28 overflow-hidden">
              <img
                src={challengePeakImg}
                alt="Summit peak representing today's coding challenge"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10152D] via-[#10152D]/50 to-transparent" />
              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/15 text-[11px] font-bold text-white">
                <Target className="w-3.5 h-3.5 text-rose-400" />
                Today&apos;s Challenge
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <div className="text-sm font-bold text-white">{dailyMission.title}</div>
                <p className="text-[11.5px] text-slate-400 mt-0.5 leading-snug">
                  {dailyMission.description}
                </p>
              </div>
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.05] border border-white/10">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Timer className="w-4 h-4 text-violet-400" />
                  <span>Target Pace</span>
                </div>
                <span className="font-mono text-sm font-bold text-white">
                  {mm}:{ss}
                </span>
              </div>
              <button
                onClick={() => navigate({ page: 'problem', problemId: dailyMission.problemId })}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-white btn-primary inline-flex items-center justify-center gap-1.5"
              >
                Start Challenge
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Achievements Preview */}
          <div className="glass-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">Your Achievements</h3>
              <button
                onClick={() => navigate({ page: 'progress' })}
                className="text-[11px] font-semibold text-violet-300 hover:text-white"
              >
                View All →
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {BADGES.slice(0, 3).map((b) => {
                const Icon = BADGE_ICON_MAP[b.icon];
                const unlocked = unlockedBadgeIds.includes(b.id);
                return (
                  <div
                    key={b.id}
                    className={`rounded-xl p-2.5 text-center border transition-all ${
                      unlocked
                        ? 'bg-violet-500/15 border-violet-400/40'
                        : 'bg-white/[0.03] border-white/10 opacity-50'
                    }`}
                    title={b.description}
                  >
                    <div
                      className="w-9 h-9 mx-auto rounded-xl flex items-center justify-center mb-1.5"
                      style={{
                        backgroundColor: unlocked ? `${b.color}28` : 'rgba(255,255,255,0.06)',
                      }}
                    >
                      <Icon className="w-4 h-4" style={{ color: unlocked ? b.color : '#64748B' }} />
                    </div>
                    <div className="text-[10.5px] font-semibold text-white leading-tight">
                      {b.name}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Learning Tip Card */}
          <div className="glass-card rounded-2xl p-4 flex items-start gap-3">
            <img
              src={heroTutorImg}
              alt="Tutor avatar"
              className="w-11 h-11 rounded-xl object-cover object-[72%_42%] border border-violet-400/40 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1">
                  Learning Tip
                  <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                </span>
                <button
                  onClick={() => setTipIndex((i) => (i + 1) % LEARNING_TIPS.length)}
                  className="text-[10px] font-semibold text-violet-300 hover:text-white"
                >
                  Next
                </button>
              </div>
              <p className="text-[11.5px] text-slate-300 mt-1 leading-relaxed">
                {LEARNING_TIPS[tipIndex]}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
