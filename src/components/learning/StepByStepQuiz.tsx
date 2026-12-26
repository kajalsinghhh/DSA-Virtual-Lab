import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  ListChecks,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { QuizQuestion } from '../../types/dsa';

interface StepByStepQuizProps {
  questions: QuizQuestion[];
  isAlreadyCompleted: boolean;
  onPass: () => void;
}

export const StepByStepQuiz: React.FC<StepByStepQuizProps> = ({
  questions,
  isAlreadyCompleted,
  onPass,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showWhyHint, setShowWhyHint] = useState<Record<string, boolean>>({});
  const [viewAll, setViewAll] = useState(false);
  const [finished, setFinished] = useState(false);

  const total = questions.length;
  const currentQ = questions[stepIdx] ?? questions[0];
  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const passThreshold = Math.ceil(total * 0.66);

  const handleSelectOption = (q: QuizQuestion, optIdx: number) => {
    if (answers[q.id] !== undefined) return; // Lock once answered so feedback is immediate
    const updated = { ...answers, [q.id]: optIdx };
    setAnswers(updated);

    const nowAllDone = questions.every((item) => updated[item.id] !== undefined);
    if (nowAllDone) {
      const score = questions.filter((item) => updated[item.id] === item.correctIndex).length;
      if (score >= passThreshold) {
        onPass();
      }
    }
  };

  const handleFinish = () => {
    setFinished(true);
    if (correctCount >= passThreshold) {
      onPass();
    }
  };

  const handleReset = () => {
    setAnswers({});
    setShowWhyHint({});
    setStepIdx(0);
    setFinished(false);
  };

  const renderQuestionCard = (q: QuizQuestion, idx: number) => {
    const chosen = answers[q.id];
    const hasAnswered = chosen !== undefined;
    const isCorrect = chosen === q.correctIndex;
    const hintOpen = Boolean(showWhyHint[q.id]);

    return (
      <div
        key={q.id}
        className="rounded-2xl bg-[#090C1C] border border-violet-500/20 p-5 space-y-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-violet-500/15 border border-violet-400/30 text-[10.5px] font-bold text-violet-300">
              Step {idx + 1} of {total}
            </span>
            <h3 className="text-base font-bold text-white leading-snug pt-1">
              {q.question}
            </h3>
          </div>

          {!hasAnswered && (
            <button
              onClick={() => setShowWhyHint((prev) => ({ ...prev, [q.id]: !hintOpen }))}
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-200 text-[11px] font-semibold hover:bg-amber-500/25"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              {hintOpen ? 'Hide Hint' : 'Hint'}
            </button>
          )}
        </div>

        {hintOpen && !hasAnswered && (
          <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-3 text-xs text-amber-100 flex items-start gap-2">
            <Lightbulb className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <span>
              Think about what makes the algorithm fast and safe on edge cases: {q.whyUsed || q.explanation}
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {q.options.map((opt, oIdx) => {
            let cls =
              'bg-white/[0.04] border-white/10 text-slate-200 hover:bg-violet-500/15 hover:border-violet-400/45';
            if (hasAnswered) {
              if (oIdx === q.correctIndex) {
                cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
              } else if (chosen === oIdx) {
                cls = 'bg-rose-500/20 border-rose-400 text-rose-100';
              } else {
                cls = 'bg-white/[0.02] border-white/5 text-slate-500';
              }
            }
            return (
              <button
                key={opt}
                disabled={hasAnswered}
                onClick={() => handleSelectOption(q, oIdx)}
                className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all ${cls}`}
              >
                <span className="font-mono text-[11px] opacity-60 mr-2">
                  {String.fromCharCode(65 + oIdx)}.
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        {/* Immediate Step-by-Step Feedback + Why We Use This */}
        {hasAnswered && (
          <div
            className={`rounded-xl p-4 border space-y-2 ${
              isCorrect
                ? 'bg-emerald-500/12 border-emerald-500/35 text-emerald-100'
                : 'bg-rose-500/12 border-rose-500/35 text-rose-100'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-bold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Correct! Here is why this step works:</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-400" />
                  <span>Not quite — here is the step-by-step reason:</span>
                </>
              )}
            </div>
            <p className="text-xs leading-relaxed opacity-95">{q.explanation}</p>
            {q.whyUsed && (
              <div className="pt-1.5 border-t border-white/10 text-[11.5px] text-cyan-200 flex items-start gap-1.5">
                <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5 text-cyan-300" />
                <span>
                  <strong>Why we use this:</strong> {q.whyUsed}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <ListChecks className="w-4 h-4 text-violet-400" />
            Step-by-Step Learning Check
          </h2>
          <p className="text-xs text-slate-400">
            Solve one step at a time to see immediate explanations and <em>why</em> each function/pattern is used. Pass {passThreshold}/{total} to earn <strong className="text-amber-300">+40 XP</strong>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {isAlreadyCompleted && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Completed
            </span>
          )}
          <button
            onClick={() => setViewAll((v) => !v)}
            className="px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/15 text-xs font-semibold text-slate-200 hover:bg-white/10"
          >
            {viewAll ? 'Step-by-Step View' : 'Show All Steps'}
          </button>
        </div>
      </div>

      {/* Progress Pills */}
      <div className="flex items-center gap-1.5">
        {questions.map((q, idx) => {
          const ans = answers[q.id];
          const right = ans === q.correctIndex;
          let barCls = 'bg-white/10';
          if (ans !== undefined) barCls = right ? 'bg-emerald-400' : 'bg-rose-400';
          else if (!viewAll && idx === stepIdx) barCls = 'bg-violet-400';
          return (
            <button
              key={q.id}
              onClick={() => {
                setViewAll(false);
                setStepIdx(idx);
              }}
              className={`flex-1 h-2 rounded-full transition-all ${barCls}`}
              title={`Step ${idx + 1}`}
            />
          );
        })}
      </div>

      {viewAll ? (
        <div className="space-y-4">
          {questions.map((q, i) => renderQuestionCard(q, i))}
        </div>
      ) : finished ? (
        <div className="rounded-2xl bg-[#090C1C] border border-violet-500/30 p-6 text-center space-y-3">
          <div className="text-xl font-extrabold text-white">
            Quiz Score: {correctCount} / {total}
          </div>
          <p className="text-xs text-slate-300 max-w-md mx-auto">
            {correctCount >= passThreshold
              ? 'Awesome understanding! You can explain both HOW the algorithm runs and WHY each tool is chosen.'
              : 'Review the explanations on each step and try again to strengthen your intuition.'}
          </p>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white btn-primary"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Practice Steps Again
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {renderQuestionCard(currentQ, stepIdx)}

          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              disabled={stepIdx === 0}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-semibold text-slate-200 disabled:opacity-35"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Step
            </button>

            <span className="text-xs text-slate-400">
              Answered {answeredCount} / {total} ({correctCount} correct)
            </span>

            {stepIdx < total - 1 ? (
              <button
                onClick={() => setStepIdx((i) => Math.min(total - 1, i + 1))}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold text-white btn-primary"
              >
                Next Step
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleFinish}
                disabled={answeredCount < total}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold text-white btn-primary disabled:opacity-40"
              >
                Finish Quiz
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
