import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Building2,
  CheckCircle2,
  Circle,
  FlaskConical,
  Layers,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { APNA_SHEET_QUESTIONS, APNA_SHEET_TOPICS } from '../data/apnaSheet';
import { getApproachesForSheetQuestion } from '../data/approachCatalog';
import { Difficulty, SheetQuestion } from '../types/dsa';
import { useApp } from '../context/AppContext';
import { DifficultyBadge } from '../components/ui/Badge';
import { ApproachesPanel } from '../components/learning/ApproachesPanel';

export const ApnaSheetPage: React.FC = () => {
  const { state, navigate, toggleSheetSolved, toggleSheetRevision } = useApp();
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [difficulty, setDifficulty] = useState<Difficulty | 'All'>('All');
  const [query, setQuery] = useState('');
  const [activeSheetQuestion, setActiveSheetQuestion] = useState<SheetQuestion | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return APNA_SHEET_QUESTIONS.filter((item) => {
      if (selectedTopic !== 'All' && item.topic !== selectedTopic) return false;
      if (difficulty !== 'All' && item.difficulty !== difficulty) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.companies.toLowerCase().includes(q) &&
        !(item.remarks || '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedTopic, difficulty, query]);

  const solvedCount = state.sheetSolvedIds.length;
  const totalCount = APNA_SHEET_QUESTIONS.length;
  const pct = totalCount ? Math.round((solvedCount / totalCount) * 100) : 0;

  const handleOpenQuestion = (q: SheetQuestion) => {
    if (q.linkedProblemId) {
      navigate({ page: 'problem', problemId: q.linkedProblemId });
    } else {
      setActiveSheetQuestion(q);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-violet-500/25">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-[11px] font-bold text-violet-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Shradha Didi &amp; Aman Bhaiya · Apna College DSA Sheet
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            375-Style Complete Interview DSA Sheet
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Every topic from Arrays to Segment Trees ({totalCount} curated interview problems with company tags). Click any question to inspect <strong>6 step-by-step approaches (Brute Force → Optimal)</strong> or launch the interactive Visualizer &amp; Playground!
          </p>
        </div>

        <div className="rounded-2xl bg-[#090C1C] border border-violet-500/25 p-4 min-w-[230px] space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Sheet Progress</span>
            <span className="font-bold text-emerald-300">
              {solvedCount} / {totalCount} ({pct}%)
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-500 transition-all"
              style={{ width: `${Math.max(pct, solvedCount > 0 ? 3 : 0)}%` }}
            />
          </div>
          <div className="text-[11px] text-slate-400">
            Recommended pace: 5 questions / day · +15 XP per check-off
          </div>
        </div>
      </div>

      {/* Topic Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['All', ...APNA_SHEET_TOPICS].map((topic) => {
          const count =
            topic === 'All'
              ? APNA_SHEET_QUESTIONS.length
              : APNA_SHEET_QUESTIONS.filter((q) => q.topic === topic).length;
          return (
            <button
              key={topic}
              onClick={() => setSelectedTopic(topic)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 border transition-all ${
                selectedTopic === topic
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 border-violet-400 text-white shadow-glow-purple'
                  : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              {topic} ({count})
            </button>
          );
        })}
      </div>

      {/* Search + Difficulty Filter */}
      <div className="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search problem or company (e.g. Amazon, Google, Kadane, Trapping)..."
            className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-400"
          />
        </div>

        <div className="flex items-center gap-1.5">
          {(['All', 'Easy', 'Medium', 'Hard'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setDifficulty(lvl)}
              className={`h-10 px-3.5 rounded-xl text-xs font-semibold border transition-colors ${
                difficulty === lvl
                  ? 'bg-violet-600 border-violet-400 text-white'
                  : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Sheet Table */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <th className="px-4 py-3.5 w-12">Done</th>
                <th className="px-4 py-3.5">Question ({filtered.length})</th>
                <th className="px-4 py-3.5 hidden md:table-cell">Topic</th>
                <th className="px-4 py-3.5 hidden lg:table-cell">Companies &amp; Remarks</th>
                <th className="px-4 py-3.5">Difficulty</th>
                <th className="px-4 py-3.5 text-right">6 Approaches / Solve</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {filtered.map((q) => {
                const isDone = state.sheetSolvedIds.includes(q.id);
                const isRev = state.sheetRevisionIds.includes(q.id);
                return (
                  <tr key={q.id} className="hover:bg-violet-500/[0.06] transition-colors">
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toggleSheetSolved(q.id)}
                        aria-label={`Mark ${q.title} solved`}
                        className="p-1 rounded-lg hover:bg-white/10"
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-600 hover:text-slate-400" />
                        )}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <button
                          onClick={() => handleOpenQuestion(q)}
                          className={`font-bold text-left hover:text-violet-300 transition-colors ${
                            isDone ? 'text-emerald-200' : 'text-white'
                          }`}
                        >
                          {q.title}
                        </button>
                        {q.linkedProblemId && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                            Interactive Lab + Code
                          </span>
                        )}
                        <button
                          onClick={() => toggleSheetRevision(q.id)}
                          title="Bookmark for revision"
                          className={`p-1 rounded-md ${
                            isRev ? 'text-amber-400' : 'text-slate-600 hover:text-slate-300'
                          }`}
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-[11px] text-slate-400 md:hidden mt-0.5">{q.topic}</div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell text-xs text-violet-200 font-medium">
                      {q.topic}
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell text-xs text-slate-400 max-w-sm">
                      <div className="flex items-center gap-1.5 text-slate-300 line-clamp-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <span className="truncate">{q.companies}</span>
                      </div>
                      {q.remarks && (
                        <div className="text-[11px] text-amber-300 mt-0.5">Tip: {q.remarks}</div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <DifficultyBadge difficulty={q.difficulty} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => handleOpenQuestion(q)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-white btn-primary"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        {q.linkedProblemId ? 'Solve & 6 Approaches' : 'View 6 Approaches'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 6-Approach Modal for Sheet Questions without full standalone playground */}
      {activeSheetQuestion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0F132A] border border-violet-500/35 shadow-2xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-violet-500/20 text-violet-200 border border-violet-400/30">
                    {activeSheetQuestion.topic}
                  </span>
                  <DifficultyBadge difficulty={activeSheetQuestion.difficulty} />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  {activeSheetQuestion.title}
                </h2>
                <p className="text-xs text-slate-400">
                  Asked at: <span className="text-slate-200">{activeSheetQuestion.companies}</span>
                  {activeSheetQuestion.remarks && (
                    <span className="text-amber-300 ml-2">· {activeSheetQuestion.remarks}</span>
                  )}
                </p>
              </div>

              <button
                onClick={() => setActiveSheetQuestion(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ApproachesPanel
              approaches={getApproachesForSheetQuestion(activeSheetQuestion)}
              title={`6 Approaches to Solve "${activeSheetQuestion.title}"`}
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
              <button
                onClick={() => toggleSheetSolved(activeSheetQuestion.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white"
              >
                <CheckCircle2 className="w-4 h-4" />
                {state.sheetSolvedIds.includes(activeSheetQuestion.id)
                  ? 'Marked as Solved ✓'
                  : 'Mark Question Solved (+15 XP)'}
              </button>

              <button
                onClick={() => {
                  setActiveSheetQuestion(null);
                  navigate({ page: 'visual-lab' });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white btn-primary"
              >
                <FlaskConical className="w-4 h-4" />
                Open Visual Lab Sandbox →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
