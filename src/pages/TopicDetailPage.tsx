import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  Search,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { Difficulty, TopicId } from '../types/dsa';
import { getTopicById } from '../data/topics';
import { useApp } from '../context/AppContext';
import { TopicIllustration } from '../components/visuals/TopicIllustration';
import { DifficultyBadge } from '../components/ui/Badge';
import { VoiceButton } from '../components/voice/VoiceButton';
import { DoubtSessionPanel } from '../components/learning/DoubtSessionPanel';

interface TopicDetailPageProps {
  topicId: TopicId;
}

export const TopicDetailPage: React.FC<TopicDetailPageProps> = ({ topicId }) => {
  const { allProblems, state, navigate } = useApp();
  const topic = getTopicById(topicId);
  const [search, setSearch] = useState('');
  const [diffFilter, setDiffFilter] = useState<Difficulty | 'All'>('All');
  const [activeGuideStep, setActiveGuideStep] = useState(0);

  useEffect(() => {
    setActiveGuideStep(0);
    setSearch('');
    setDiffFilter('All');
  }, [topicId]);

  const topicProblems = useMemo(
    () => allProblems.filter((p) => p.topicId === topicId),
    [allProblems, topicId]
  );

  const filtered = useMemo(
    () =>
      topicProblems.filter((p) => {
        const matchesDiff = diffFilter === 'All' || p.difficulty === diffFilter;
        const q = search.trim().toLowerCase();
        const matchesQuery =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.patterns.some((pat) => pat.toLowerCase().includes(q));
        return matchesDiff && matchesQuery;
      }),
    [topicProblems, diffFilter, search]
  );

  if (!topic) {
    return (
      <div className="glass-card rounded-2xl p-10 text-center space-y-3">
        <p className="text-lg font-bold text-white">Topic not found</p>
        <button
          onClick={() => navigate({ page: 'learn' })}
          className="px-4 py-2 rounded-xl text-sm font-semibold text-white btn-primary"
        >
          Back to Learn DSA
        </button>
      </div>
    );
  }

  const solvedCount = topicProblems.filter((p) => state.solvedProblemIds.includes(p.id)).length;
  const progressPct = topicProblems.length
    ? Math.round((solvedCount / topicProblems.length) * 100)
    : 0;

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate({ page: 'learn' })}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to All Topics
      </button>

      {/* Topic Header */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6">
        <div className="keep-dark w-40 h-28 rounded-2xl bg-[#0A0E20] border border-violet-500/20 p-3 shrink-0 flex items-center justify-center">
          <TopicIllustration topicId={topic.id} className="w-full h-full" />
        </div>

        <div className="flex-1 space-y-3 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2.5 flex-wrap">
            <DifficultyBadge difficulty={topic.difficulty} />
            {topic.syllabusUnit && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                <GraduationCap className="w-3.5 h-3.5" />
                {topic.syllabusUnit}
              </span>
            )}
            {topic.recommendedTrial && (
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                Pilot Trial Section
              </span>
            )}
            <span className="text-xs font-semibold text-violet-300">
              {topicProblems.length} Interactive Problems · {topic.targetCapacity} planned capacity
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">{topic.title}</h1>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">{topic.fullDesc}</p>

          <div className="pt-1 flex items-center gap-4 max-w-md mx-auto md:mx-0">
            <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${progressPct}%`,
                  background: `linear-gradient(90deg, ${topic.accentFrom}, ${topic.accentTo})`,
                }}
              />
            </div>
            <span className="text-xs font-bold text-white shrink-0">
              {solvedCount}/{topicProblems.length} ({progressPct}%)
            </span>
          </div>
        </div>
      </div>

      {/* Core Concept Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {topic.concepts.map((c) => (
          <div key={c.title} className="glass-card rounded-2xl p-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
              {c.timeComplexity && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
                  {c.timeComplexity}
                </span>
              )}
            </div>
            <h3 className="text-sm font-bold text-white">{c.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{c.summary}</p>
          </div>
        ))}
      </div>

      {/* Academic Syllabus & Lab Experiments Mapping */}
      {(topic.syllabusTopics || topic.labExperiments) && (
        <div className="glass-card rounded-2xl p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {topic.syllabusTopics && (
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-cyan-400" />
                <h2 className="text-sm font-extrabold text-white">
                  DSA Syllabus Mapping
                </h2>
              </div>
              {topic.syllabusUnit && (
                <p className="text-xs font-semibold text-cyan-300">{topic.syllabusUnit}</p>
              )}
              <ul className="space-y-2">
                {topic.syllabusTopics.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {topic.labExperiments && (
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-violet-400" />
                <h2 className="text-sm font-extrabold text-white">
                  Mapped Lab Experiments
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {topic.labExperiments.map((exp) => (
                  <div
                    key={exp.code}
                    className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <span className="inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-violet-500/20 text-violet-200 border border-violet-500/30">
                        {exp.code}
                      </span>
                      <h3 className="text-xs font-bold text-white">{exp.title}</h3>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{exp.objective}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {exp.visualLabId && (
                        <button
                          onClick={() =>
                            navigate({ page: 'visual-lab', labModule: exp.visualLabId })
                          }
                          className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-cyan-500/15 text-cyan-200 border border-cyan-500/30 hover:bg-cyan-500/25 inline-flex items-center gap-1"
                        >
                          <FlaskConical className="w-3 h-3" />
                          Visual Lab
                        </button>
                      )}
                      {exp.sampleProblemId && (
                        <button
                          onClick={() =>
                            navigate({ page: 'problem', problemId: exp.sampleProblemId })
                          }
                          className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-white btn-primary inline-flex items-center gap-1"
                        >
                          Solve Lab Task
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Step-by-Step Solving Guide & Why We Use These Tools */}
      {(topic.solveSteps || topic.whyTools) && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {topic.solveSteps && (
            <div className="lg:col-span-6 glass-card rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Compass className="w-4 h-4 text-cyan-400" />
                  Step-by-Step Process for {topic.title}
                </h2>
                <div className="flex items-center gap-2">
                  <VoiceButton
                    label={`topic-guide-${topic.id}`}
                    buttonText="Voice Guide"
                    text={`${topic.title} step-by-step guide. ${topic.solveSteps.join(' ')}`}
                    className="py-1 px-2.5 text-[11px]"
                  />
                  <span className="text-[11px] font-mono text-cyan-300">
                    Step {Math.min(activeGuideStep + 1, topic.solveSteps.length)} / {topic.solveSteps.length}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                {topic.solveSteps.map((st, idx) => {
                  const isCurrent = idx === activeGuideStep;
                  const isDone = idx < activeGuideStep;
                  return (
                    <button
                      key={st}
                      onClick={() => setActiveGuideStep(idx)}
                      className={`w-full text-left p-3 rounded-xl border flex items-start gap-3 transition-all ${
                        isCurrent
                          ? 'bg-violet-500/20 border-violet-400 text-white shadow-glow-purple'
                          : isDone
                          ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-100'
                          : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.06]'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                          isCurrent
                            ? 'bg-violet-500 text-white'
                            : isDone
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {isDone ? '✓' : idx + 1}
                      </span>
                      <span className="text-xs sm:text-sm leading-relaxed">{st}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={() => setActiveGuideStep((s) => Math.max(0, s - 1))}
                  disabled={activeGuideStep === 0}
                  className="px-3 py-1.5 rounded-lg bg-white/10 text-xs font-semibold text-white disabled:opacity-35"
                >
                  ← Prev Step
                </button>
                <button
                  onClick={() =>
                    setActiveGuideStep((s) =>
                      s < (topic.solveSteps?.length ?? 1) - 1 ? s + 1 : 0
                    )
                  }
                  className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white btn-primary"
                >
                  {activeGuideStep < topic.solveSteps.length - 1 ? 'Next Step →' : 'Restart Guide'}
                </button>
              </div>
            </div>
          )}

          {topic.whyTools && (
            <div className="lg:col-span-6 glass-card rounded-2xl p-5 space-y-3">
              <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                <Wrench className="w-4 h-4 text-amber-400" />
                Why We Use These Functions & Patterns
              </h2>
              <div className="space-y-2.5">
                {topic.whyTools.map((item) => (
                  <div
                    key={item.tool}
                    className="rounded-xl bg-[#090C1C] border border-white/10 p-3.5 space-y-1"
                  >
                    <div className="text-xs font-bold text-cyan-300 font-mono">{item.tool}</div>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      <strong className="text-white">Why used:</strong> {item.why}
                    </p>
                    <p className="text-[11px] text-amber-200/85">
                      <strong>Instead of:</strong> {item.vsAlternative}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Problem List & Filters */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-violet-400" />
            Practice Problems in {topic.title}
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter problems..."
                className="h-9 pl-8 pr-3 rounded-xl bg-white/[0.06] border border-white/15 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-400"
              />
            </div>

            {(['All', 'Easy', 'Medium', 'Hard'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setDiffFilter(lvl)}
                className={`h-9 px-3 rounded-xl text-xs font-semibold border transition-colors ${
                  diffFilter === lvl
                    ? 'bg-violet-600 border-violet-400 text-white'
                    : 'bg-white/[0.05] border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 text-center space-y-2">
            <p className="text-sm font-semibold text-white">No matching problems yet</p>
            <p className="text-xs text-slate-400">
              Try clearing filters, or explore the rich Arrays module with 11 full interactive lessons!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filtered.map((problem) => {
              const solved = state.solvedProblemIds.includes(problem.id);
              return (
                <button
                  key={problem.id}
                  onClick={() => navigate({ page: 'problem', problemId: problem.id })}
                  className="glass-card glass-card-hover rounded-2xl p-4 text-left flex flex-col justify-between gap-3 group"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {solved && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                        <h3 className="text-[15px] font-bold text-white group-hover:text-violet-300 transition-colors">
                          {problem.title}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-2">{problem.description}</p>
                    </div>
                    <DifficultyBadge difficulty={problem.difficulty} />
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px]">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 rounded-md bg-violet-500/15 text-violet-300 font-medium">
                        {problem.patterns[0]}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <Clock className="w-3 h-3" />
                        {problem.estimatedMinutes}m
                      </span>
                      <span className="text-amber-300 font-semibold">+{problem.xpReward} XP</span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-bold text-violet-300 group-hover:translate-x-0.5 transition-transform">
                      {solved ? 'Review' : 'Solve'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Topic Doubt Session */}
      <DoubtSessionPanel topicId={topic.id} />
    </div>
  );
};
