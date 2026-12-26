import React, { useMemo, useState } from 'react';
import { ArrowRight, PlayCircle, Sparkles, Workflow } from 'lucide-react';
import { Problem, SupportedLanguage } from '../../types/dsa';
import { VoiceButton } from '../voice/VoiceButton';

interface CodeExecutionFlowPanelProps {
  problem: Problem;
  language: SupportedLanguage;
}

interface FlowNode {
  order: number;
  lineNum: number;
  code: string;
  stage: 'FIRST (Entry)' | 'SETUP' | 'LOOP / CONDITION' | 'HELPER / CORE' | 'LAST (Return)';
  what: string;
  why: string;
  ifSkipped: string;
}

function classifyCodeFlow(code: string, problem: Problem): FlowNode[] {
  const lines = code.split('\n');
  const rawNodes: Omit<FlowNode, 'order'>[] = [];

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed === '{' || trimmed === '}' || trimmed.startsWith('//') || trimmed.startsWith('#')) {
      return;
    }

    const lineNum = idx + 1;
    let stage: FlowNode['stage'] = 'HELPER / CORE';
    let what = `Executes statement: ${trimmed}`;
    let why = 'Advances the algorithm state toward the final output.';
    let ifSkipped = 'Final answer may be incomplete or incorrect.';

    if (/^(function |def |public |vector<|int |bool |ListNode\*)/.test(trimmed) && idx <= 1) {
      stage = 'FIRST (Entry)';
      what = `Entry point "${problem.functionName}" receives inputs and starts the call frame.`;
      why = 'Always runs FIRST when the function is invoked so parameters enter scope.';
      ifSkipped = 'The function cannot be called at all.';
    } else if (/^return\b/.test(trimmed) && idx >= lines.length - 4) {
      stage = 'LAST (Return)';
      what = `Returns final computed result (${trimmed.replace(/;$/, '')}) and pops the call frame.`;
      why = 'Runs LAST after every loop/helper finishes so the caller receives the verified answer.';
      ifSkipped = 'Function returns undefined / missing value.';
    } else if (/^return\b/.test(trimmed)) {
      stage = 'HELPER / CORE';
      what = `Early exit: ${trimmed}`;
      why = 'Stops immediately once the target or failure condition is proven, saving extra iterations.';
      ifSkipped = 'Loop keeps scanning unnecessarily or misses an edge case.';
    } else if (/^(for|while)\b/.test(trimmed)) {
      stage = 'LOOP / CONDITION';
      what = `Repeats inner block while condition holds (${trimmed.replace(/\{$/, '').trim()}).`;
      why = 'Processes elements sequentially in a single pass instead of duplicating code.';
      ifSkipped = 'Only the first item would ever be inspected.';
    } else if (/^if\b|^else\b/.test(trimmed)) {
      stage = 'LOOP / CONDITION';
      what = `Decision branch checks "${trimmed.replace(/\{$/, '').trim()}".`;
      why = 'Routes execution strictly based on the current value or invariant.';
      ifSkipped = 'Invalid or matching cases would execute the wrong update.';
    } else if (/(new Map|new Set|\{\}|\[\]|unordered_map|HashMap|HashSet|best =|left =|write =|minPrice|windowSum|current =)/.test(trimmed)) {
      stage = 'SETUP';
      what = `Initializes tracking structure/pointer (${trimmed.replace(/;$/, '')}).`;
      why = 'Sets up O(1) lookup or running pointers BEFORE entering the main loop.';
      ifSkipped = 'ReferenceError or wrong starting baseline on the first iteration.';
    } else if (/(Math\.max|Math\.min|max\(|min\(|swap|reverse\(|dfs\(|seen\.|stack\.|push|pop)/.test(trimmed)) {
      stage = 'HELPER / CORE';
      what = `Calls core helper/operation: ${trimmed.replace(/;$/, '')}`;
      why = 'Updates the running champion, swaps elements in place, or queries our O(1) structure.';
      ifSkipped = 'State never updates as pointers move.';
    }

    rawNodes.push({ lineNum, code: trimmed, stage, what, why, ifSkipped });
  });

  // Ensure last node clearly reads LAST if not already tagged
  if (rawNodes.length > 1 && rawNodes[rawNodes.length - 1].stage !== 'LAST (Return)') {
    rawNodes[rawNodes.length - 1].stage = 'LAST (Return)';
  }

  return rawNodes.map((n, i) => ({ ...n, order: i + 1 }));
}

const STAGE_STYLE: Record<FlowNode['stage'], string> = {
  'FIRST (Entry)': 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
  SETUP: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40',
  'LOOP / CONDITION': 'bg-violet-500/20 text-violet-300 border-violet-400/40',
  'HELPER / CORE': 'bg-amber-500/20 text-amber-300 border-amber-400/40',
  'LAST (Return)': 'bg-pink-500/20 text-pink-300 border-pink-400/40',
};

export const CodeExecutionFlowPanel: React.FC<CodeExecutionFlowPanelProps> = ({
  problem,
  language,
}) => {
  const code = problem.codeSolutions[language] || problem.codeSolutions.javascript;
  const nodes = useMemo(() => classifyCodeFlow(code, problem), [code, problem]);
  const [selectedOrder, setSelectedOrder] = useState(1);

  const activeNode = nodes.find((n) => n.order === selectedOrder) ?? nodes[0];
  const firstNode = nodes[0];
  const lastNode = nodes[nodes.length - 1];

  const fullVoiceScript = useMemo(() => {
    if (!firstNode || !lastNode) return '';
    const middleSummary = nodes
      .slice(1, Math.min(4, nodes.length - 1))
      .map((n) => `Step ${n.order}: ${n.what} ${n.why}`)
      .join(' ');
    return `Execution order for ${problem.title}. First, ${firstNode.what} ${firstNode.why} ${middleSummary} Finally, running last, ${lastNode.what}`;
  }, [nodes, firstNode, lastNode, problem.title]);

  if (!activeNode) return null;

  return (
    <div className="rounded-2xl bg-[#090C1C] border border-violet-500/25 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-300">
            <Workflow className="w-4 h-4" />
            Execution Order: Which Runs First → Middle → Last
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Click any step below to understand exact execution sequence, why each statement exists, and what breaks without it.
          </p>
        </div>

        <VoiceButton
          label={`flow-${problem.id}-${language}`}
          buttonText="Narrate Execution Order"
          text={fullVoiceScript}
        />
      </div>

      {/* First vs Last Quick Summary Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3 space-y-1">
          <div className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-300">
            1st · Runs First
          </div>
          <code className="block text-xs font-mono text-white truncate">{firstNode.code}</code>
          <p className="text-[11.5px] text-emerald-100/85">{firstNode.why}</p>
        </div>
        <div className="rounded-xl bg-pink-500/10 border border-pink-500/30 p-3 space-y-1">
          <div className="text-[10.5px] font-bold uppercase tracking-wider text-pink-300">
            #{lastNode.order} · Runs Last
          </div>
          <code className="block text-xs font-mono text-white truncate">{lastNode.code}</code>
          <p className="text-[11.5px] text-pink-100/85">{lastNode.why}</p>
        </div>
      </div>

      {/* Ordered Sequence Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {nodes.map((node, idx) => (
          <React.Fragment key={node.order}>
            <button
              onClick={() => setSelectedOrder(node.order)}
              className={`px-3 py-2 rounded-xl border text-left shrink-0 transition-all ${
                node.order === activeNode.order
                  ? 'bg-violet-600/30 border-violet-400 text-white shadow-glow-purple'
                  : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-mono font-bold text-cyan-300">#{node.order}</span>
                <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold border ${STAGE_STYLE[node.stage]}`}>
                  {node.stage}
                </span>
              </div>
              <div className="font-mono text-[11px] mt-1 max-w-[160px] truncate">{node.code}</div>
            </button>
            {idx < nodes.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />}
          </React.Fragment>
        ))}
      </div>

      {/* Active Step Deep Inspection */}
      <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-2.5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <PlayCircle className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold text-white">
              Step #{activeNode.order} (Line {activeNode.lineNum}) — {activeNode.stage}
            </span>
          </div>
          <VoiceButton
            label={`flow-step-${activeNode.order}`}
            buttonText="Read Step"
            text={`Step ${activeNode.order}. ${activeNode.what} Why we use it: ${activeNode.why}`}
            className="py-1 px-2.5 text-[10.5px]"
          />
        </div>
        <pre className="keep-dark rounded-lg bg-[#050711] border border-white/10 px-3 py-2 font-mono text-xs text-cyan-200 overflow-x-auto">
          {activeNode.code}
        </pre>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
          <div className="rounded-lg bg-black/25 p-2.5">
            <div className="text-[10px] font-bold uppercase text-cyan-300">What Happens</div>
            <p className="text-slate-200 mt-1 leading-relaxed">{activeNode.what}</p>
          </div>
          <div className="rounded-lg bg-black/25 p-2.5">
            <div className="text-[10px] font-bold uppercase text-emerald-300 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Why We Use It
            </div>
            <p className="text-slate-200 mt-1 leading-relaxed">{activeNode.why}</p>
          </div>
          <div className="rounded-lg bg-black/25 p-2.5">
            <div className="text-[10px] font-bold uppercase text-amber-300">If Skipped / Reordered</div>
            <p className="text-slate-200 mt-1 leading-relaxed">{activeNode.ifSkipped}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
