import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Gauge,
  HelpCircle,
  Layers,
  Lightbulb,
  ListChecks,
  MessageCircleQuestion,
  Rocket,
  Target,
  Wrench,
} from 'lucide-react';
import { FunctionWhyNote, SupportedLanguage } from '../types/dsa';
import { useApp } from '../context/AppContext';
import { getTopicById } from '../data/topics';
import { getApproachesForProblem } from '../data/approachCatalog';
import { DifficultyBadge } from '../components/ui/Badge';
import { ArrayVisualizer } from '../components/visuals/ArrayVisualizer';
import { CodeHighlighter } from '../components/visuals/CodeHighlighter';
import { CodingPlayground } from '../components/playground/CodingPlayground';
import { InteractiveMissionModal } from '../components/mission/InteractiveMissionModal';
import { StepByStepQuiz } from '../components/learning/StepByStepQuiz';
import { ApproachesPanel } from '../components/learning/ApproachesPanel';
import { CodeExecutionFlowPanel } from '../components/learning/CodeExecutionFlowPanel';
import { DoubtSessionPanel } from '../components/learning/DoubtSessionPanel';

interface ProblemDetailPageProps {
  problemId: string;
}

type LearnTab = 'concept' | 'approach' | 'approaches' | 'code' | 'complexity' | 'quiz' | 'doubts';

export const ProblemDetailPage: React.FC<ProblemDetailPageProps> = ({ problemId }) => {
  const { allProblems, state, navigate, completeQuiz, recordTopicStudy } = useApp();
  const problem = allProblems.find((p) => p.id === problemId);

  const [stepIdx, setStepIdx] = useState(0);
  const [logicStepIdx, setLogicStepIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<LearnTab>('concept');
  const [codeLang, setCodeLang] = useState<SupportedLanguage>('python');
  const [missionOpen, setMissionOpen] = useState(false);

  useEffect(() => {
    setStepIdx(0);
    setLogicStepIdx(0);
    setActiveTab('concept');
    setMissionOpen(false);
    if (problem) {
      recordTopicStudy(problem.topicId);
    }
  }, [problemId]);

  if (!problem) {
    return (
      <div className="glass-card rounded-2xl p-12 text-center space-y-3">
        <p className="text-lg font-bold text-white">Problem not found</p>
        <button
          onClick={() => navigate({ page: 'practice' })}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white btn-primary"
        >
          Back to Practice Problems
        </button>
      </div>
    );
  }

  const topic = getTopicById(problem.topicId);
  const isSolved = state.solvedProblemIds.includes(problem.id);
  const isQuizPassed = state.quizCompletedIds.includes(problem.id);
  const currentStep = problem.steps[stepIdx] ?? problem.steps[0];
  const approaches = getApproachesForProblem(problem);

  const whyNotes: FunctionWhyNote[] =
    problem.whyUsed && problem.whyUsed.length > 0
      ? problem.whyUsed
      : [
          {
            item: `${problem.functionName}() + ${problem.patterns[0]}`,
            why: problem.logicBreakdown.whyItWorks,
            vsAlternative: `Targets ${problem.complexity.time} time and ${problem.complexity.space} space instead of brute-force nested scans.`,
          },
          ...problem.variableNotes.map((v) => ({
            item: v.name,
            why: v.role,
          })),
        ];

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() =>
            navigate(topic ? { page: 'topic', topicId: topic.id } : { page: 'practice' })
          }
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {topic?.title || 'Problems'}
        </button>

        <div className="flex items-center gap-2 flex-wrap">
          {isSolved && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Solved
            </span>
          )}
          <button
            onClick={() => setMissionOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-pink-600 via-violet-600 to-indigo-600 hover:brightness-110 shadow-glow-purple transition-all"
          >
            <Target className="w-4 h-4" />
            Interactive Mission Mode
          </button>
        </div>
      </div>

      {/* Top Split: (A) Problem Description + (D) Interactive Visualizer */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* A. Problem Description */}
        <section className="xl:col-span-5 glass-card rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              {topic?.title}
            </span>
            <DifficultyBadge difficulty={problem.difficulty} />
            <span className="text-xs font-bold text-amber-300 ml-auto">
              +{problem.xpReward} XP
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {problem.title}
          </h1>

          <p className="text-sm text-slate-300 leading-relaxed">{problem.description}</p>

          {/* Examples */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Examples
            </h3>
            {problem.examples.map((ex, i) => (
              <div
                key={i}
                className="rounded-xl bg-[#090C1C] border border-white/10 p-3 font-mono text-xs space-y-1"
              >
                <div>
                  <span className="text-slate-500">Input: </span>
                  <span className="text-cyan-200">{ex.input}</span>
                </div>
                <div>
                  <span className="text-slate-500">Output: </span>
                  <span className="text-emerald-300">{ex.output}</span>
                </div>
                {ex.explanation && (
                  <div className="text-slate-400 font-sans pt-1 text-[11.5px]">
                    {ex.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Constraints */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Constraints
            </h3>
            <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
              {problem.constraints.map((c) => (
                <li key={c} className="font-mono text-[11.5px]">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* D. Interactive Visual Animation */}
        <section className="xl:col-span-7">
          <ArrayVisualizer
            steps={problem.steps}
            currentStepIndex={stepIdx}
            onStepChange={setStepIdx}
            title="Visualizing the Solution"
          />
        </section>
      </div>

      {/* Tabbed Sections: (B) Concept, (C) Step-by-Step, (E) Code Explanation, (G) Complexity, (H) Learning Check */}
      <section className="glass-card rounded-2xl overflow-hidden border border-violet-500/20">
        <div className="flex items-center gap-1 px-3 pt-3 border-b border-white/10 overflow-x-auto bg-[#0D1126]">
          {[
            { id: 'concept' as LearnTab, label: 'Understand Concept', icon: Lightbulb },
            { id: 'approach' as LearnTab, label: 'Step-by-Step Logic', icon: ListChecks },
            { id: 'approaches' as LearnTab, label: `All Approaches (${approaches.length})`, icon: Layers },
            { id: 'code' as LearnTab, label: 'Code & Flow Order', icon: Code2 },
            { id: 'complexity' as LearnTab, label: 'Complexity Analysis', icon: Gauge },
            { id: 'quiz' as LearnTab, label: `Learning Check (${problem.quiz.length})`, icon: HelpCircle },
            { id: 'doubts' as LearnTab, label: 'Doubt Session', icon: MessageCircleQuestion },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-xl border-b-2 transition-colors shrink-0 ${
                  active
                    ? 'border-violet-400 text-white bg-violet-500/15'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-violet-300' : ''}`} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-5 sm:p-6">
          {/* B. Understand the Concept */}
          {activeTab === 'concept' && (
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/35 flex items-center justify-center shrink-0">
                  <Lightbulb className="w-5 h-5 text-amber-300" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Core Mental Model</h2>
                  <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                    {problem.conceptExplanation}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                {problem.conceptTakeaways.map((tip, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 text-xs text-slate-200 leading-relaxed flex items-start gap-2.5"
                  >
                    <span className="w-5 h-5 rounded-full bg-violet-500/25 text-violet-300 font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* C. Step-by-Step Logic + Why We Use Each Function */}
          {activeTab === 'approach' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                      What Is the Problem Asking?
                    </div>
                    <p className="text-sm text-slate-200 mt-1">{problem.logicBreakdown.whatIsAsked}</p>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
                      Optimal Approach
                    </div>
                    <p className="text-sm text-slate-200 mt-1">{problem.logicBreakdown.approach}</p>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                      Why It Works
                    </div>
                    <p className="text-sm text-slate-200 mt-1">{problem.logicBreakdown.whyItWorks}</p>
                  </div>
                </div>

                {/* Interactive Step-by-Step Walkthrough */}
                <div className="rounded-xl bg-[#090C1C] border border-violet-500/20 p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4 text-violet-400" />
                        Step-by-Step Solve Process
                      </div>
                      <span className="text-[11px] font-mono text-cyan-300">
                        Step {logicStepIdx + 1} / {problem.logicBreakdown.walkthrough.length}
                      </span>
                    </div>

                    <ol className="space-y-2">
                      {problem.logicBreakdown.walkthrough.map((line, i) => {
                        const active = i === logicStepIdx;
                        const done = i < logicStepIdx;
                        return (
                          <li key={i}>
                            <button
                              onClick={() => setLogicStepIdx(i)}
                              className={`w-full text-left flex items-start gap-3 p-2.5 rounded-xl border transition-all ${
                                active
                                  ? 'bg-violet-500/20 border-violet-400 text-white'
                                  : done
                                  ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-100'
                                  : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              <span
                                className={`w-6 h-6 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                                  active
                                    ? 'bg-violet-500 text-white'
                                    : done
                                    ? 'bg-emerald-500 text-slate-950'
                                    : 'bg-white/10 text-slate-300'
                                }`}
                              >
                                {done ? '✓' : i + 1}
                              </span>
                              <span className="text-xs sm:text-sm leading-relaxed">{line}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <button
                      onClick={() => setLogicStepIdx((i) => Math.max(0, i - 1))}
                      disabled={logicStepIdx === 0}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 text-xs font-semibold text-white disabled:opacity-35"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      Prev
                    </button>
                    <button
                      onClick={() =>
                        setLogicStepIdx((i) =>
                          i < problem.logicBreakdown.walkthrough.length - 1 ? i + 1 : 0
                        )
                      }
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-bold text-white btn-primary"
                    >
                      {logicStepIdx < problem.logicBreakdown.walkthrough.length - 1
                        ? 'Next Step'
                        : 'Restart Steps'}
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Why We Use These Functions & Patterns */}
              <div className="rounded-2xl bg-[#090C1C] border border-cyan-500/20 p-4 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                  <Wrench className="w-4 h-4" />
                  Why Are We Using These Functions & Patterns?
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {whyNotes.map((note) => (
                    <div
                      key={note.item}
                      className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-1.5"
                    >
                      <code className="text-xs font-bold text-violet-300">{note.item}</code>
                      <p className="text-xs text-slate-200 leading-relaxed">{note.why}</p>
                      {note.vsAlternative && (
                        <p className="text-[11px] text-amber-200/85">
                          <strong>Why not the naive way?</strong> {note.vsAlternative}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* All 5-6 Approaches Comparison */}
          {activeTab === 'approaches' && (
            <ApproachesPanel
              approaches={approaches}
              title={`All ${approaches.length} Approaches to Solve ${problem.title}`}
            />
          )}

          {/* E. Code Explanation synced with Visualizer */}
          {activeTab === 'code' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <p className="text-xs text-slate-400">
                  Highlighted line tracks <strong className="text-cyan-300">Step {stepIdx + 1} ({currentStep?.title})</strong> in the visualizer above.
                </p>
              </div>
              <CodeHighlighter
                codeSolutions={problem.codeSolutions}
                activeLineMap={currentStep?.codeLine}
                language={codeLang}
                onLanguageChange={setCodeLang}
                variableNotes={problem.variableNotes}
              />
              <CodeExecutionFlowPanel problem={problem} language={codeLang} />
              <div className="rounded-2xl bg-[#090C1C] border border-cyan-500/20 p-4 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                  <Wrench className="w-4 h-4" />
                  Why We Use These Functions in Code
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {whyNotes.map((note) => (
                    <div key={note.item} className="rounded-xl bg-white/[0.04] border border-white/10 p-3 space-y-1">
                      <code className="text-xs font-bold text-violet-300">{note.item}</code>
                      <p className="text-[11.5px] text-slate-300 leading-relaxed">{note.why}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* G. Complexity Analysis */}
          {activeTab === 'complexity' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-gradient-to-br from-cyan-500/15 to-blue-600/5 border border-cyan-500/30 p-5 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  Time Complexity
                </div>
                <div className="text-3xl font-extrabold font-mono text-white">
                  {problem.complexity.time}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {problem.complexity.timeExplanation}
                </p>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-violet-500/15 to-indigo-600/5 border border-violet-500/30 p-5 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-violet-300">
                  Space Complexity
                </div>
                <div className="text-3xl font-extrabold font-mono text-white">
                  {problem.complexity.space}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {problem.complexity.spaceExplanation}
                </p>
              </div>

              {problem.complexity.exampleNote && (
                <div className="md:col-span-2 rounded-xl bg-white/[0.04] border border-white/10 p-4 flex items-center gap-3 text-sm text-slate-200">
                  <Rocket className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>{problem.complexity.exampleNote}</span>
                </div>
              )}
            </div>
          )}

          {/* H. Step-by-Step Learning Check Quiz */}
          {activeTab === 'quiz' && (
            <StepByStepQuiz
              key={problem.id}
              questions={problem.quiz}
              isAlreadyCompleted={isQuizPassed}
              onPass={() => completeQuiz(problem.id, 40)}
            />
          )}

          {/* Doubt Session for this problem & topic */}
          {activeTab === 'doubts' && (
            <DoubtSessionPanel
              topicId={problem.topicId}
              problemId={problem.id}
              title={`Doubt Session: ${problem.title}`}
            />
          )}
        </div>
      </section>

      {/* F. Coding Playground */}
      <CodingPlayground problem={problem} />

      {/* Interactive Mission Modal */}
      {missionOpen && (
        <InteractiveMissionModal
          problem={problem}
          onClose={() => setMissionOpen(false)}
        />
      )}
    </div>
  );
};
