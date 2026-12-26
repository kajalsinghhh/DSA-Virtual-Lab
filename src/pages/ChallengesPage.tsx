import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  Target,
  Trophy,
} from 'lucide-react';
import challengePeakImg from '../assets/challenge-peak.jpg';
import { MISSIONS } from '../data/missions';
import { useApp } from '../context/AppContext';
import { DifficultyBadge } from '../components/ui/Badge';
import { InteractiveMissionModal } from '../components/mission/InteractiveMissionModal';
import { Problem } from '../types/dsa';

export const ChallengesPage: React.FC = () => {
  const { allProblems, state, navigate } = useApp();
  const [activeMission, setActiveMission] = useState<{
    problem: Problem;
    missionId: string;
    xp: number;
  } | null>(null);

  const openMission = (problemId: string, missionId: string, xp: number) => {
    const found = allProblems.find((p) => p.id === problemId);
    if (found) setActiveMission({ problem: found, missionId, xp });
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="keep-dark relative overflow-hidden rounded-3xl border border-violet-500/30 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <img
          src={challengePeakImg}
          alt="Coding challenge summit"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D22] via-[#0F1330]/92 to-[#0A0D22]/60" />

        <div className="relative z-10 max-w-xl space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Trophy className="w-4 h-4" />
            Game-Based Missions
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            DSA Challenges & Interactive Missions
          </h1>
          <p className="text-sm text-slate-300">
            Predict algorithm steps, solve timed problems, and earn accuracy-based XP rewards!
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-4">
          <div className="px-4 py-3 rounded-2xl bg-black/45 border border-violet-400/30 text-center">
            <Flame className="w-5 h-5 text-orange-400 mx-auto" />
            <div className="text-xl font-extrabold text-white mt-0.5">{state.streakDays}</div>
            <div className="text-[10px] text-slate-300">Day Streak</div>
          </div>
          <div className="px-4 py-3 rounded-2xl bg-black/45 border border-amber-400/30 text-center">
            <Target className="w-5 h-5 text-amber-400 mx-auto" />
            <div className="text-xl font-extrabold text-white mt-0.5">
              {state.missionCompletedIds.length}/{MISSIONS.length}
            </div>
            <div className="text-[10px] text-slate-300">Completed</div>
          </div>
        </div>
      </div>

      {/* Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MISSIONS.map((m) => {
          const done = state.missionCompletedIds.includes(m.id);
          return (
            <div key={m.id} className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      m.type === 'interactive'
                        ? 'bg-pink-500/15 text-pink-300 border-pink-500/30'
                        : m.type === 'daily'
                        ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                        : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                    }`}
                  >
                    {m.goalLabel}
                  </span>
                  <DifficultyBadge difficulty={m.difficulty} />
                </div>

                <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                  {m.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">{m.description}</p>
              </div>

              <div className="space-y-3 pt-3 border-t border-white/10">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    {m.timeLimitMinutes} min pace
                  </span>
                  <span className="font-bold text-amber-300">Up to +{m.xpReward} XP</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openMission(m.problemId, m.id, m.xpReward)}
                    className="flex-1 py-2 rounded-xl text-xs font-bold text-white btn-primary inline-flex items-center justify-center gap-1"
                  >
                    <Target className="w-3.5 h-3.5" />
                    {done ? 'Replay Mission' : 'Start Mission'}
                  </button>
                  <button
                    onClick={() => navigate({ page: 'problem', problemId: m.problemId })}
                    className="px-3 py-2 rounded-xl text-xs font-semibold text-violet-200 bg-white/[0.06] hover:bg-white/10 border border-white/10 inline-flex items-center gap-1"
                  >
                    Code
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {activeMission && (
        <InteractiveMissionModal
          problem={activeMission.problem}
          missionId={activeMission.missionId}
          xpBonus={activeMission.xp}
          onClose={() => setActiveMission(null)}
        />
      )}
    </div>
  );
};
