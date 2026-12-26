import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Filter,
  Search,
} from 'lucide-react';
import { Difficulty, TopicId } from '../types/dsa';
import { DSA_TOPICS, TOTAL_LIBRARY_CAPACITY, getTopicById } from '../data/topics';
import { getAllPatterns } from '../data/problems';
import { useApp } from '../context/AppContext';
import { DifficultyBadge } from '../components/ui/Badge';

export const PracticeProblemsPage: React.FC = () => {
  const { allProblems, state, navigate } = useApp();
  const [query, setQuery] = useState('');
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all'>('all');
  const [diffFilter, setDiffFilter] = useState<Difficulty | 'All'>('All');
  const [patternFilter, setPatternFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Solved' | 'Unsolved'>('All');
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 25;

  const patterns = useMemo(() => getAllPatterns(state.customProblems), [state.customProblems]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProblems.filter((p) => {
      if (topicFilter !== 'all' && p.topicId !== topicFilter) return false;
      if (diffFilter !== 'All' && p.difficulty !== diffFilter) return false;
      if (patternFilter !== 'All' && !p.patterns.includes(patternFilter)) return false;
      const isSolved = state.solvedProblemIds.includes(p.id);
      if (statusFilter === 'Solved' && !isSolved) return false;
      if (statusFilter === 'Unsolved' && isSolved) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q) &&
        !p.patterns.some((pat) => pat.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [allProblems, query, topicFilter, diffFilter, patternFilter, statusFilter, state.solvedProblemIds]);

  useEffect(() => {
    setPage(1);
  }, [query, topicFilter, diffFilter, patternFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedProblems = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Practice Library</h1>
          <p className="text-sm text-slate-400 mt-1">
            Showing <strong className="text-white">{filtered.length}</strong> of{' '}
            <strong className="text-white">{allProblems.length}</strong> verified interactive problems
            (schema built for <strong className="text-violet-300">{TOTAL_LIBRARY_CAPACITY.toLocaleString()}+</strong>).
          </p>
        </div>

        <button
          onClick={() => {
            setQuery('');
            setTopicFilter('all');
            setDiffFilter('All');
            setPatternFilter('All');
            setStatusFilter('All');
          }}
          className="px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/15 text-xs font-semibold text-slate-300 hover:text-white"
        >
          Reset Filters
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="glass-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="relative lg:col-span-2">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, pattern, keyword..."
            className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-400"
          />
        </div>

        <select
          value={topicFilter}
          onChange={(e) => setTopicFilter(e.target.value as TopicId | 'all')}
          className="h-10 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white focus:outline-none focus:border-violet-400"
        >
          <option value="all">All Topics</option>
          {DSA_TOPICS.map((t) => (
            <option key={t.id} value={t.id}>{t.title}</option>
          ))}
        </select>

        <select
          value={diffFilter}
          onChange={(e) => setDiffFilter(e.target.value as Difficulty | 'All')}
          className="h-10 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white focus:outline-none focus:border-violet-400"
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'All' | 'Solved' | 'Unsolved')}
          className="h-10 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white focus:outline-none focus:border-violet-400"
        >
          <option value="All">All Status</option>
          <option value="Solved">Solved</option>
          <option value="Unsolved">Unsolved</option>
        </select>
      </div>

      {/* Pattern Quick Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-1" />
        {['All', ...patterns].map((pat) => (
          <button
            key={pat}
            onClick={() => setPatternFilter(pat)}
            className={`px-3 py-1 rounded-full text-[11px] font-semibold shrink-0 border transition-colors ${
              patternFilter === pat
                ? 'bg-violet-600 border-violet-400 text-white'
                : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/10'
            }`}
          >
            {pat}
          </button>
        ))}
      </div>

      {/* Responsive Problems Table */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <th className="px-4 py-3.5 w-12">Status</th>
                <th className="px-4 py-3.5">Problem</th>
                <th className="px-4 py-3.5 hidden sm:table-cell">Topic</th>
                <th className="px-4 py-3.5 hidden md:table-cell">Pattern</th>
                <th className="px-4 py-3.5">Difficulty</th>
                <th className="px-4 py-3.5 hidden sm:table-cell">XP</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {pagedProblems.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-slate-400 text-sm">
                    No problems match your current filters.
                  </td>
                </tr>
              ) : (
                pagedProblems.map((p) => {
                  const solved = state.solvedProblemIds.includes(p.id);
                  return (
                    <tr
                      key={p.id}
                      onClick={() => navigate({ page: 'problem', problemId: p.id })}
                      className="cursor-pointer hover:bg-violet-500/[0.08] transition-colors"
                    >
                      <td className="px-4 py-3.5">
                        {solved ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-600" />
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-bold text-white">{p.title}</div>
                        <div className="text-[11px] text-slate-400 sm:hidden">
                          {getTopicById(p.topicId)?.title}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 hidden sm:table-cell text-xs text-slate-300">
                        {getTopicById(p.topicId)?.title}
                      </td>
                      <td className="px-4 py-3.5 hidden md:table-cell">
                        <span className="px-2 py-0.5 rounded-md bg-white/[0.06] text-[11px] text-cyan-300">
                          {p.patterns[0]}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <DifficultyBadge difficulty={p.difficulty} />
                      </td>
                      <td className="px-4 py-3.5 hidden sm:table-cell text-xs font-bold text-amber-300">
                        +{p.xpReward}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-violet-300">
                          Open
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-white/10 bg-white/[0.02] text-xs text-slate-400">
            <span>
              Page <strong className="text-white">{safePage}</strong> of{' '}
              <strong className="text-white">{totalPages}</strong> ({filtered.length} problems)
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage <= 1}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 text-slate-200 disabled:opacity-40 hover:bg-white/10"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Prev
              </button>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage >= totalPages}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 text-slate-200 disabled:opacity-40 hover:bg-white/10"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
