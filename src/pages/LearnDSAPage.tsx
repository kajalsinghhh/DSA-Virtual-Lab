import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, FlaskConical, GraduationCap, Layers } from 'lucide-react';
import { DSA_TOPICS, TOTAL_LIBRARY_CAPACITY } from '../data/topics';
import { useApp } from '../context/AppContext';
import { TopicIllustration } from '../components/visuals/TopicIllustration';
import { DifficultyBadge } from '../components/ui/Badge';

export const LearnDSAPage: React.FC = () => {
  const { allProblems, state, navigate } = useApp();

  return (
    <div className="space-y-6">
      <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            Structured Roadmap
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Learn DSA Step by Step
          </h1>
          <p className="text-sm text-slate-300 mt-1.5 max-w-2xl">
            Follow the curated sequence from contiguous Arrays through Dynamic Programming.
            Architecture scales to <strong>{TOTAL_LIBRARY_CAPACITY.toLocaleString()}+ problems</strong> — currently populated with{' '}
            <strong>{allProblems.length} original, verified interactive problems</strong>.
          </p>
        </div>

        <button
          onClick={() => navigate({ page: 'topic', topicId: 'arrays' })}
          className="px-5 py-2.5 rounded-xl text-sm font-bold text-white btn-primary shrink-0 inline-flex items-center gap-2"
        >
          Start Arrays Module
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {DSA_TOPICS.map((topic, index) => {
          const topicProblems = allProblems.filter((p) => p.topicId === topic.id);
          const solved = topicProblems.filter((p) => state.solvedProblemIds.includes(p.id)).length;
          const pct = topicProblems.length ? Math.round((solved / topicProblems.length) * 100) : 0;

          return (
            <div key={topic.id} className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <div className="keep-dark w-28 h-20 rounded-xl bg-[#0A0E20] border border-white/10 p-1.5 shrink-0 flex items-center justify-center">
                  <TopicIllustration topicId={topic.id} className="w-full h-full" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-bold text-violet-300">
                        Module {String(index + 1).padStart(2, '0')}
                      </span>
                      {topic.recommendedTrial && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/35">
                          Pilot Trial Section
                        </span>
                      )}
                    </div>
                    <DifficultyBadge difficulty={topic.difficulty} />
                  </div>
                  <h2 className="text-lg font-extrabold text-white mt-0.5">{topic.title}</h2>
                  {topic.syllabusUnit && (
                    <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-semibold text-cyan-300">
                      <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                      <span>{topic.syllabusUnit}</span>
                      {topic.labExperiments && (
                        <span className="text-slate-400">
                          · {topic.labExperiments.map((e) => e.code).join(', ')}
                        </span>
                      )}
                    </div>
                  )}
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{topic.fullDesc}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {topic.patterns.map((pat) => (
                  <span
                    key={pat}
                    className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[11px] text-slate-300 inline-flex items-center gap-1"
                  >
                    <Layers className="w-3 h-3 text-cyan-400" />
                    {pat}
                  </span>
                ))}
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="text-slate-400 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      {solved} / {topicProblems.length} live problems solved
                    </span>
                    <span className="font-bold text-white">{pct}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${pct}%`,
                        background: `linear-gradient(90deg, ${topic.accentFrom}, ${topic.accentTo})`,
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {topic.labExperiments?.[0]?.visualLabId && (
                    <button
                      onClick={() =>
                        navigate({
                          page: 'visual-lab',
                          labModule: topic.labExperiments?.[0]?.visualLabId,
                        })
                      }
                      className="px-3 py-2 rounded-xl text-xs font-semibold bg-white/[0.06] border border-white/15 text-cyan-300 hover:bg-white/10 inline-flex items-center gap-1"
                    >
                      <FlaskConical className="w-3.5 h-3.5" />
                      Lab
                    </button>
                  )}
                  <button
                    onClick={() => navigate({ page: 'topic', topicId: topic.id })}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white btn-primary shrink-0"
                  >
                    Open Module →
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
