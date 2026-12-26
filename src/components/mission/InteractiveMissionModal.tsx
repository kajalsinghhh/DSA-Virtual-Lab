import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Lightbulb,
  Target,
  Trophy,
  X,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { Problem } from '../../types/dsa';
import { useApp } from '../../context/AppContext';

interface InteractiveMissionModalProps {
  problem: Problem;
  missionId?: string;
  xpBonus?: number;
  onClose: () => void;
}

/**
 * DSA Interactive Mission Mode:
 * Students actively predict the next algorithm step, receive hints on mistakes,
 * inspect live array states, and earn XP based on actual accuracy.
 */
export const InteractiveMissionModal: React.FC<InteractiveMissionModalProps> = ({
  problem,
  missionId,
  xpBonus = 90,
  onClose,
}) => {
  const { completeMission } = useApp();

  const checkpoints = useMemo(() => {
    const withPrompts = problem.steps.filter((s) => s.predictionPrompt);
    if (withPrompts.length > 0) return withPrompts;
    // Fallback to problem's learning check quiz paired with visual array context
    return problem.quiz.slice(0, 3).map((q, idx) => ({
      ...(problem.steps[Math.min(idx, problem.steps.length - 1)] || problem.steps[0]),
      predictionPrompt: {
        question: q.question,
        options: q.options,
        correctIndex: q.correctIndex,
        hint: q.explanation,
      },
    }));
  }, [problem]);

  const [stepIdx, setStepIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = checkpoints[stepIdx];
  const prompt = current?.predictionPrompt!;
  const isCorrect = selected === prompt?.correctIndex;

  const earnedXp = Math.max(25, xpBonus - mistakes * 15);

  const handleChoose = (idx: number) => {
    if (selected === prompt.correctIndex) return;
    setSelected(idx);
    if (idx === prompt.correctIndex) {
      setCorrectCount((c) => c + 1);
      setShowHint(false);
    } else {
      setMistakes((m) => m + 1);
      setShowHint(true);
    }
  };

  const handleAdvance = () => {
    if (stepIdx >= checkpoints.length - 1) {
      setFinished(true);
      completeMission(missionId || `interactive-${problem.id}`, earnedXp);
    } else {
      setStepIdx((i) => i + 1);
      setSelected(null);
      setShowHint(false);
    }
  };

  const handleRestart = () => {
    setStepIdx(0);
    setSelected(null);
    setShowHint(false);
    setMistakes(0);
    setCorrectCount(0);
    setFinished(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-2xl rounded-3xl bg-[#0F132A] border border-violet-500/35 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-violet-600/25 to-indigo-600/15 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center shadow-glow-purple">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-violet-300">
                DSA Interactive Mission Mode
              </div>
              <div className="text-base font-extrabold text-white">{problem.title}</div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
            aria-label="Close mission"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {finished ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-xl">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-extrabold text-white">Mission Accomplished!</h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                You completed all {checkpoints.length} prediction checkpoints with{' '}
                <strong className="text-emerald-400">{mistakes} mistake{mistakes === 1 ? '' : 's'}</strong>.
                Rewards scale with accuracy!
              </p>

              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-violet-500/15 border border-violet-500/30">
                <span className="text-sm text-slate-300">Performance Reward:</span>
                <span className="text-xl font-extrabold text-amber-300">+{earnedXp} XP</span>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-semibold text-white"
                >
                  <RotateCcw className="w-4 h-4" />
                  Replay Mission
                </button>
                <button
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white btn-primary"
                >
                  Back to Problem →
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Progress */}
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Checkpoint {stepIdx + 1} of {checkpoints.length}</span>
                <span>Mistakes: <strong className="text-amber-300">{mistakes}</strong> · Est. Reward: <strong className="text-emerald-300">+{earnedXp} XP</strong></span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all"
                  style={{ width: `${((stepIdx + (isCorrect ? 1 : 0)) / checkpoints.length) * 100}%` }}
                />
              </div>

              {/* Array Snapshot */}
              <div className="rounded-2xl bg-[#080B19] border border-white/10 p-4">
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {current.array.map((val, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <div
                        className={`min-w-[44px] h-11 px-2 rounded-lg border flex items-center justify-center font-mono text-sm font-bold ${
                          current.foundIndices?.includes(i)
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                            : current.highlightIndices?.includes(i)
                            ? 'bg-violet-500/25 border-violet-400 text-white'
                            : 'bg-[#141936] border-white/15 text-slate-200'
                        }`}
                      >
                        {val}
                      </div>
                      <span className="text-[10px] font-mono text-slate-500 mt-1">{i}</span>
                    </div>
                  ))}
                </div>
                {current.variables && (
                  <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                    {Object.entries(current.variables).map(([k, v]) => (
                      <span
                        key={k}
                        className="px-2 py-0.5 rounded-md bg-white/[0.06] font-mono text-[11px] text-cyan-300"
                      >
                        {k} = {String(v)}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Prediction Question */}
              <div>
                <h4 className="text-base font-bold text-white leading-snug">
                  {prompt.question}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                  {prompt.options.map((opt, idx) => {
                    const chosen = selected === idx;
                    const right = idx === prompt.correctIndex;
                    let cls =
                      'bg-white/[0.05] border-white/15 text-slate-200 hover:bg-violet-500/15 hover:border-violet-400/50';
                    if (chosen && right) {
                      cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                    } else if (chosen && !right) {
                      cls = 'bg-rose-500/20 border-rose-400 text-rose-100';
                    }
                    return (
                      <button
                        key={opt}
                        onClick={() => handleChoose(idx)}
                        className={`p-3 rounded-xl border text-left text-sm font-medium transition-all ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Hint on Mistake */}
              {showHint && (
                <div className="rounded-xl p-3.5 bg-amber-500/15 border border-amber-400/35 flex items-start gap-2.5 text-amber-100 text-xs">
                  <Lightbulb className="w-4 h-4 shrink-0 text-amber-300 mt-0.5" />
                  <div>
                    <strong>Hint:</strong> {prompt.hint}
                  </div>
                </div>
              )}

              {/* Success CTA */}
              {isCorrect && (
                <div className="flex items-center justify-between gap-3 pt-2">
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    Spot-on prediction!
                  </div>
                  <button
                    onClick={handleAdvance}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white btn-primary"
                  >
                    {stepIdx === checkpoints.length - 1 ? 'Claim Reward' : 'Next Step'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
