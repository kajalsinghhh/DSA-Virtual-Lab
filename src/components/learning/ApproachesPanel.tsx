import React, { useState } from 'react';
import { CheckCircle2, Clock, Cpu, Layers, Sparkles } from 'lucide-react';
import { ApproachOption } from '../../types/dsa';

interface ApproachesPanelProps {
  approaches: ApproachOption[];
  title?: string;
}

const TIER_STYLES: Record<ApproachOption['tier'], string> = {
  'Brute Force': 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  Better: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Alternative: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  Optimal: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
};

export const ApproachesPanel: React.FC<ApproachesPanelProps> = ({
  approaches,
  title = 'Multiple Approaches (Brute Force → Optimal)',
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = approaches[selectedIdx] ?? approaches[0];

  if (!current) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Layers className="w-4 h-4 text-violet-400" />
          {title} ({approaches.length} Approaches)
        </h3>
        <span className="text-xs text-slate-400">
          Compare trade-offs from intuitive brute force to interview-optimal code.
        </span>
      </div>

      {/* Approach Selector Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {approaches.map((ap, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={`${ap.rank}-${ap.name}`}
              onClick={() => setSelectedIdx(idx)}
              className={`p-3 rounded-xl border text-left transition-all ${
                active
                  ? 'bg-violet-500/20 border-violet-400 shadow-glow-purple'
                  : 'bg-[#090C1C] border-white/10 hover:border-violet-400/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[10.5px] font-mono font-bold text-slate-400">
                  Approach {ap.rank}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${TIER_STYLES[ap.tier]}`}
                >
                  {ap.tier}
                </span>
              </div>
              <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                {ap.name}
              </div>
              <div className="flex items-center gap-3 mt-1.5 text-[10.5px] font-mono text-slate-300">
                <span className="text-cyan-300">T: {ap.time}</span>
                <span className="text-violet-300">S: {ap.space}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Approach Detail */}
      <div className="rounded-2xl bg-[#090C1C] border border-violet-500/25 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold text-violet-300">
              Approach {current.rank} of {approaches.length}
            </div>
            <h4 className="text-lg font-extrabold text-white">{current.name}</h4>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-xs font-mono text-cyan-200">
              <Clock className="w-3.5 h-3.5" /> {current.time}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-500/15 border border-violet-500/30 text-xs font-mono text-violet-200">
              <Cpu className="w-3.5 h-3.5" /> {current.space}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
              Core Idea
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{current.idea}</p>
          </div>
          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              Why We Use This Approach
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{current.whyUse}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Step-by-Step Execution
          </div>
          <ol className="space-y-1.5">
            {current.steps.map((st, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{st}</span>
              </li>
            ))}
          </ol>
        </div>

        {current.codeJs && (
          <pre className="rounded-xl bg-[#050711] border border-white/10 p-3.5 font-mono text-xs text-cyan-100 overflow-x-auto leading-relaxed">
            {current.codeJs}
          </pre>
        )}
      </div>

      {/* Comparison Matrix */}
      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-white/[0.04] text-slate-400 uppercase text-[10px]">
              <th className="px-3 py-2">#</th>
              <th className="px-3 py-2">Approach</th>
              <th className="px-3 py-2">Level</th>
              <th className="px-3 py-2">Time</th>
              <th className="px-3 py-2">Space</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {approaches.map((ap, i) => (
              <tr
                key={ap.rank}
                onClick={() => setSelectedIdx(i)}
                className={`cursor-pointer ${
                  i === selectedIdx ? 'bg-violet-500/15 text-white' : 'hover:bg-white/[0.03] text-slate-300'
                }`}
              >
                <td className="px-3 py-2 font-mono">{ap.rank}</td>
                <td className="px-3 py-2 font-semibold">{ap.name}</td>
                <td className="px-3 py-2">{ap.tier}</td>
                <td className="px-3 py-2 font-mono text-cyan-300">{ap.time}</td>
                <td className="px-3 py-2 font-mono text-violet-300">{ap.space}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
