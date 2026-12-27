import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Play,
  Plus,
  RotateCcw,
  Search,
  Shuffle,
  StepForward,
  Trash2,
} from 'lucide-react';
import heroTutorImg from '../assets/hero-tutor.jpg';
import {
  SEARCH_ALGO_META,
  SearchAlgorithm,
  SORT_ALGO_META,
  SortAlgorithm,
  SortFrame,
  generateSearchFrames,
  generateSortFrames,
} from '../data/labAlgorithms';

type LabModule =
  | 'array'
  | 'string'
  | 'stack'
  | 'queue'
  | 'linked-list'
  | 'bst'
  | 'graph'
  | 'sorting'
  | 'searching';

const LAB_MODULES: Array<{ id: LabModule; label: string }> = [
  { id: 'array', label: 'Array Operations' },
  { id: 'string', label: 'String Manipulation' },
  { id: 'stack', label: 'Stack (LIFO)' },
  { id: 'queue', label: 'Queue (FIFO)' },
  { id: 'linked-list', label: 'Linked List' },
  { id: 'bst', label: 'Binary Tree / BST' },
  { id: 'graph', label: 'Graph BFS & DFS' },
  { id: 'sorting', label: 'Sorting (Bubble, Merge, Quick)' },
  { id: 'searching', label: 'Searching (Linear & Binary)' },
];

const DEFAULT_SORT_BARS = [44, 18, 62, 29, 51, 14, 37];
const SORTED_SEARCH_ARR = [4, 11, 19, 27, 36, 48, 55, 72];
const UNSORTED_SEARCH_ARR = [27, 4, 55, 11, 72, 19, 48, 36];

interface VisualLabPageProps {
  initialModule?: string;
}

export const VisualLabPage: React.FC<VisualLabPageProps> = ({ initialModule }) => {
  const [active, setActive] = useState<LabModule>(
    (LAB_MODULES.some((m) => m.id === initialModule) ? initialModule : 'array') as LabModule
  );
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    if (initialModule && LAB_MODULES.some((m) => m.id === initialModule)) {
      clearTimers();
      setActive(initialModule as LabModule);
    }
    return () => clearTimers();
  }, [initialModule]);
  const [explanation, setExplanation] = useState(
    'Select an operation to watch the data structure update in real time.'
  );

  // Array state
  const [arr, setArr] = useState<number[]>([10, 20, 30, 40, 50]);
  const [arrVal, setArrVal] = useState('60');
  const [arrIdx, setArrIdx] = useState('2');
  const [arrActiveIdx, setArrActiveIdx] = useState<number | null>(2);

  // String state
  const [strInput, setStrInput] = useState('PLAYLAB');
  const [strReversed, setStrReversed] = useState(false);

  // Stack state
  const [stack, setStack] = useState<number[]>([12, 24, 36]);
  const [stackInput, setStackInput] = useState('48');

  // Queue state
  const [queue, setQueue] = useState<string[]>(['A1', 'B2', 'C3']);
  const [queueSeq, setQueueSeq] = useState(4);

  // Linked list state
  const [listNodes, setListNodes] = useState<number[]>([5, 15, 25, 35]);
  const [llVal, setLlVal] = useState('45');

  // BST traversal state
  const bstNodes = [
    { id: 50, x: 200, y: 36, left: 30, right: 70 },
    { id: 30, x: 110, y: 100, left: 20, right: 40 },
    { id: 70, x: 290, y: 100, left: 60, right: 80 },
    { id: 20, x: 65, y: 168 },
    { id: 40, x: 155, y: 168 },
    { id: 60, x: 245, y: 168 },
    { id: 80, x: 335, y: 168 },
  ];
  const [visitedOrder, setVisitedOrder] = useState<number[]>([]);

  // Graph BFS / DFS state
  const graphNodes = [
    { id: 'A', x: 75, y: 95 },
    { id: 'B', x: 165, y: 40 },
    { id: 'C', x: 165, y: 150 },
    { id: 'D', x: 270, y: 40 },
    { id: 'E', x: 270, y: 150 },
    { id: 'F', x: 350, y: 95 },
  ];
  const graphEdges: Array<[string, string]> = [
    ['A', 'B'],
    ['A', 'C'],
    ['B', 'D'],
    ['C', 'E'],
    ['D', 'F'],
    ['E', 'F'],
  ];
  const [graphOrder, setGraphOrder] = useState<string[]>([]);

  // Sorting state (Bubble, Merge, Quick)
  const [sortAlgo, setSortAlgo] = useState<SortAlgorithm>('bubble');
  const [baseBars, setBaseBars] = useState<number[]>(DEFAULT_SORT_BARS);
  const [bars, setBars] = useState<number[]>(DEFAULT_SORT_BARS);
  const [sortActive, setSortActive] = useState<number[]>([]);
  const [sortSorted, setSortSorted] = useState<number[]>([]);
  const [sortPivot, setSortPivot] = useState<number | undefined>(undefined);
  const [sortFrames, setSortFrames] = useState<SortFrame[]>([]);
  const [sortStepIdx, setSortStepIdx] = useState<number>(-1);
  const [sortStats, setSortStats] = useState({ comparisons: 0, swaps: 0 });

  // Searching state (Linear & Binary)
  const [searchAlgo, setSearchAlgo] = useState<SearchAlgorithm>('binary');
  const [searchUseSorted, setSearchUseSorted] = useState(true);
  const searchArray = searchUseSorted ? SORTED_SEARCH_ARR : UNSORTED_SEARCH_ARR;
  const [searchTarget, setSearchTarget] = useState('36');
  const [searchProbe, setSearchProbe] = useState<number | null>(null);
  const [searchFound, setSearchFound] = useState<number | null>(null);
  const [searchBounds, setSearchBounds] = useState<{ low?: number; high?: number }>({});
  const [searchComps, setSearchComps] = useState<{ current: number; linear?: number; binary?: number }>({
    current: 0,
  });

  const runSearchViz = (overrideAlgo?: SearchAlgorithm) => {
    clearTimers();
    const algo = overrideAlgo ?? searchAlgo;
    const target = Number(searchTarget);
    setSearchFound(null);
    setSearchProbe(null);
    setSearchBounds({});

    if (algo === 'binary' && !searchUseSorted) {
      setSearchComps({ current: 0 });
      setExplanation(
        'Binary Search requires a sorted array! Toggle to "Sorted Array" or run Linear Search on this unsorted array.'
      );
      return;
    }

    const frames = generateSearchFrames(algo, searchArray, target);
    const linearFrames = generateSearchFrames('linear', searchArray, target);
    const binaryFrames = searchUseSorted ? generateSearchFrames('binary', searchArray, target) : null;
    setSearchComps({
      current: 0,
      linear: linearFrames[linearFrames.length - 1]?.comparisons,
      binary: binaryFrames?.[binaryFrames.length - 1]?.comparisons,
    });

    frames.forEach((st, idx) => {
      const id = window.setTimeout(() => {
        setSearchProbe(st.probe);
        setSearchFound(st.found);
        setSearchBounds({ low: st.low, high: st.high });
        setSearchComps((prev) => ({ ...prev, current: st.comparisons }));
        setExplanation(st.msg);
      }, idx * 580);
      timersRef.current.push(id);
    });
  };

  const animateSequence = <T,>(seq: T[], setter: (arr: T[]) => void, prefix: string) => {
    clearTimers();
    setter([]);
    seq.forEach((item, i) => {
      const id = window.setTimeout(() => {
        setter(seq.slice(0, i + 1));
        setExplanation(`${prefix}: ${seq.slice(0, i + 1).join(' → ')}`);
      }, i * 520);
      timersRef.current.push(id);
    });
  };

  const applySortFrame = (frame: SortFrame, idx: number) => {
    setBars(frame.bars);
    setSortActive(frame.active);
    setSortSorted(frame.sorted);
    setSortPivot(frame.pivot);
    setSortStats({ comparisons: frame.comparisons, swaps: frame.swaps });
    setSortStepIdx(idx);
    setExplanation(frame.msg);
  };

  const resetSortingView = (nextBars = baseBars, algo = sortAlgo) => {
    clearTimers();
    setBaseBars(nextBars);
    setBars(nextBars);
    setSortActive([]);
    setSortSorted([]);
    setSortPivot(undefined);
    setSortFrames([]);
    setSortStepIdx(-1);
    setSortStats({ comparisons: 0, swaps: 0 });
    setExplanation(`Ready for ${SORT_ALGO_META[algo].label}. Click Auto Play or Next Step.`);
  };

  const runSortAuto = () => {
    clearTimers();
    const frames = generateSortFrames(sortAlgo, baseBars);
    setSortFrames(frames);
    setBars(baseBars);
    frames.forEach((f, idx) => {
      const id = window.setTimeout(() => applySortFrame(f, idx), idx * 360);
      timersRef.current.push(id);
    });
  };

  const runSortStep = () => {
    clearTimers();
    const frames = sortFrames.length ? sortFrames : generateSortFrames(sortAlgo, baseBars);
    if (!sortFrames.length) setSortFrames(frames);
    const nextIdx = Math.min(frames.length - 1, sortStepIdx + 1);
    applySortFrame(frames[nextIdx], nextIdx);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="keep-dark relative overflow-hidden rounded-3xl border border-violet-500/30 p-6 sm:p-8 flex items-center justify-between gap-4">
        <img
          src={heroTutorImg}
          alt="Visual Lab Tutor"
          className="absolute inset-0 w-full h-full object-cover object-[80%_38%] opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D22] via-[#0F1330]/92 to-[#0A0D22]/40" />
        <div className="relative z-10 space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <FlaskConical className="w-4 h-4" />
            DSA Visual Lab
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Explore Data Structures Independently
          </h1>
          <p className="text-sm text-slate-300">
            Push, pop, traverse, insert, delete, and sort interactively with live explanations.
          </p>
        </div>
      </div>

      {/* Main Sandbox Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Topic Selector */}
        <div className="lg:col-span-3 glass-card rounded-2xl p-3 space-y-1.5">
          <div className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Select Sandbox
          </div>
          {LAB_MODULES.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setActive(m.id);
                setExplanation(`Exploring ${m.label}. Use the controls below to interact!`);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                active === m.id
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-glow-purple'
                  : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
              }`}
            >
              <span>{m.label}</span>
              <ArrowRight className="w-3.5 h-3.5 opacity-70" />
            </button>
          ))}
        </div>

        {/* Interactive Stage */}
        <div className="lg:col-span-6 glass-card rounded-2xl p-5 space-y-5 border border-violet-500/25">
          {/* ARRAY OPERATIONS */}
          {active === 'array' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  value={arrIdx}
                  onChange={(e) => setArrIdx(e.target.value)}
                  className="w-20 h-9 px-2.5 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white"
                  placeholder="Index"
                />
                <input
                  value={arrVal}
                  onChange={(e) => setArrVal(e.target.value)}
                  className="w-20 h-9 px-2.5 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white"
                  placeholder="Value"
                />
                <button
                  onClick={() => {
                    const idx = Math.max(0, Math.min(arr.length - 1, Number(arrIdx) || 0));
                    setArrActiveIdx(idx);
                    setExplanation(`Accessed arr[${idx}] = ${arr[idx]} in O(1) constant time.`);
                  }}
                  className="px-3 h-9 rounded-xl text-xs font-semibold bg-cyan-500/20 text-cyan-200 border border-cyan-400/35 hover:bg-cyan-500/30"
                >
                  Access
                </button>
                <button
                  onClick={() => {
                    if (arr.length === 0) return;
                    const idx = Math.max(0, Math.min(arr.length - 1, Number(arrIdx) || 0));
                    const v = Number(arrVal) || 0;
                    setArr((prev) => prev.map((item, i) => (i === idx ? v : item)));
                    setArrActiveIdx(idx);
                    setExplanation(`Updated arr[${idx}] = ${v} in O(1) direct index write.`);
                  }}
                  className="px-3 h-9 rounded-xl text-xs font-semibold bg-amber-500/20 text-amber-200 border border-amber-400/35 hover:bg-amber-500/30"
                >
                  Update
                </button>
                <button
                  onClick={() => {
                    const v = Number(arrVal) || 0;
                    setArr((prev) => [...prev, v]);
                    setArrActiveIdx(arr.length);
                    setExplanation(`Inserted ${v} at tail index ${arr.length} in amortized O(1).`);
                  }}
                  className="px-3 h-9 rounded-xl text-xs font-semibold text-white btn-primary inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Push
                </button>
                <button
                  onClick={() => {
                    if (arr.length === 0) return;
                    const idx = Math.max(0, Math.min(arr.length - 1, Number(arrIdx) || 0));
                    const removed = arr[idx];
                    setArr((prev) => prev.filter((_, i) => i !== idx));
                    setArrActiveIdx(null);
                    setExplanation(`Deleted ${removed} at index ${idx}; trailing elements shifted left (O(n)).`);
                  }}
                  className="px-3 h-9 rounded-xl text-xs font-semibold bg-rose-500/20 text-rose-200 border border-rose-400/35 inline-flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>

              <div className="min-h-[150px] keep-dark rounded-2xl bg-[#080B19] border border-white/10 p-6 flex items-center justify-center flex-wrap gap-3">
                {arr.map((val, i) => (
                  <motion.div
                    layout
                    key={`${i}-${val}`}
                    onClick={() => {
                      setArrActiveIdx(i);
                      setArrIdx(String(i));
                      setExplanation(`Clicked element at index ${i}: value is ${val}.`);
                    }}
                    className={`cursor-pointer flex flex-col items-center`}
                  >
                    <div
                      className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center font-mono text-base font-bold transition-all ${
                        arrActiveIdx === i
                          ? 'bg-violet-500/30 border-violet-400 text-white shadow-glow-purple scale-110'
                          : 'bg-[#121836] border-cyan-500/30 text-cyan-100'
                      }`}
                    >
                      {val}
                    </div>
                    <span className="mt-1.5 text-[11px] font-mono text-slate-400">{i}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* STRING MANIPULATION */}
          {active === 'string' && (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2">
                <input
                  value={strInput}
                  maxLength={10}
                  onChange={(e) => setStrInput(e.target.value.toUpperCase())}
                  className="h-9 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white font-mono"
                />
                <button
                  onClick={() => {
                    setStrReversed((r) => !r);
                    setExplanation('Reversed characters by mirroring index i with length - 1 - i.');
                  }}
                  className="px-4 h-9 rounded-xl text-xs font-semibold text-white btn-primary"
                >
                  Toggle Reverse
                </button>
              </div>
              <div className="min-h-[150px] keep-dark rounded-2xl bg-[#080B19] border border-white/10 p-6 flex items-center justify-center flex-wrap gap-2.5">
                {(strReversed ? strInput.split('').reverse() : strInput.split('')).map((ch, i) => (
                  <motion.div layout key={`${ch}-${i}`} className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/20 border-2 border-blue-400/60 flex items-center justify-center font-mono text-lg font-extrabold text-white">
                      {ch}
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 mt-1">{i}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* STACK */}
          {active === 'stack' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <input
                  value={stackInput}
                  onChange={(e) => setStackInput(e.target.value)}
                  className="w-24 h-9 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white font-mono"
                />
                <button
                  onClick={() => {
                    const n = Number(stackInput) || 0;
                    setStack((s) => [...s, n]);
                    setExplanation(`PUSH(${n}): placed on TOP of the stack (LIFO) in O(1).`);
                  }}
                  className="px-4 h-9 rounded-xl text-xs font-semibold text-white btn-primary"
                >
                  Push
                </button>
                <button
                  onClick={() => {
                    if (stack.length === 0) {
                      setExplanation('Stack Underflow — cannot pop from an empty stack!');
                      return;
                    }
                    const top = stack[stack.length - 1];
                    setStack((s) => s.slice(0, -1));
                    setExplanation(`POP(): removed TOP element ${top} in O(1).`);
                  }}
                  className="px-4 h-9 rounded-xl text-xs font-semibold bg-rose-500/20 border border-rose-400/40 text-rose-200"
                >
                  Pop
                </button>
              </div>
              <div className="min-h-[200px] keep-dark rounded-2xl bg-[#080B19] border border-white/10 p-6 flex flex-col-reverse items-center justify-start gap-2">
                {stack.length === 0 && <span className="text-xs text-slate-500">Stack is empty</span>}
                {stack.map((v, i) => (
                  <motion.div
                    layout
                    key={`${i}-${v}`}
                    className={`w-40 py-2.5 rounded-xl border-2 text-center font-mono text-sm font-bold ${
                      i === stack.length - 1
                        ? 'bg-violet-500/30 border-violet-400 text-white shadow-glow-purple'
                        : 'bg-[#141A36] border-white/15 text-slate-200'
                    }`}
                  >
                    {v} {i === stack.length - 1 && <span className="text-[10px] text-cyan-300 ml-1">← TOP</span>}
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* QUEUE */}
          {active === 'queue' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    const item = `T${queueSeq}`;
                    setQueueSeq((s) => s + 1);
                    setQueue((q) => [...q, item]);
                    setExplanation(`ENQUEUE(${item}): joined the REAR of the queue (FIFO).`);
                  }}
                  className="px-4 h-9 rounded-xl text-xs font-semibold text-white btn-primary"
                >
                  Enqueue
                </button>
                <button
                  onClick={() => {
                    if (queue.length === 0) {
                      setExplanation('Queue is empty — nothing to dequeue.');
                      return;
                    }
                    const front = queue[0];
                    setQueue((q) => q.slice(1));
                    setExplanation(`DEQUEUE(): served FRONT item ${front} first (FIFO).`);
                  }}
                  className="px-4 h-9 rounded-xl text-xs font-semibold bg-amber-500/20 border border-amber-400/40 text-amber-200"
                >
                  Dequeue
                </button>
              </div>
              <div className="min-h-[150px] keep-dark rounded-2xl bg-[#080B19] border border-white/10 p-6 flex items-center justify-center flex-wrap gap-2.5">
                {queue.map((item, i) => (
                  <motion.div
                    layout
                    key={item}
                    className={`px-4 py-3 rounded-xl border-2 font-mono text-sm font-bold ${
                      i === 0
                        ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100'
                        : i === queue.length - 1
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-100'
                        : 'bg-[#141A36] border-white/15 text-slate-200'
                    }`}
                  >
                    {item}
                    {i === 0 && <div className="text-[9px] text-emerald-300 text-center">FRONT</div>}
                    {i === queue.length - 1 && <div className="text-[9px] text-cyan-300 text-center">REAR</div>}
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* LINKED LIST */}
          {active === 'linked-list' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <input
                  value={llVal}
                  onChange={(e) => setLlVal(e.target.value)}
                  className="w-20 h-9 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white font-mono"
                />
                <button
                  onClick={() => {
                    const v = Number(llVal) || 0;
                    setListNodes((n) => [v, ...n]);
                    setExplanation(`Prepended node ${v} at HEAD in O(1) — just update newNode.next = head.`);
                  }}
                  className="px-3.5 h-9 rounded-xl text-xs font-semibold text-white btn-primary"
                >
                  Insert Head
                </button>
                <button
                  onClick={() => {
                    const v = Number(llVal) || 0;
                    setListNodes((n) => [...n, v]);
                    setExplanation(`Appended node ${v} at TAIL by linking previous tail.next.`);
                  }}
                  className="px-3.5 h-9 rounded-xl text-xs font-semibold bg-cyan-500/20 border border-cyan-400/35 text-cyan-200"
                >
                  Insert Tail
                </button>
                <button
                  onClick={() => {
                    if (!listNodes.length) return;
                    const removed = listNodes[0];
                    setListNodes((n) => n.slice(1));
                    setExplanation(`Removed HEAD node ${removed} by moving head = head.next (O(1)).`);
                  }}
                  className="px-3.5 h-9 rounded-xl text-xs font-semibold bg-rose-500/20 border border-rose-400/35 text-rose-200"
                >
                  Remove Head
                </button>
              </div>
              <div className="min-h-[150px] keep-dark rounded-2xl bg-[#080B19] border border-white/10 p-6 flex items-center justify-center flex-wrap gap-2">
                {listNodes.map((v, i) => (
                  <React.Fragment key={`${i}-${v}`}>
                    <div className="flex rounded-xl overflow-hidden border-2 border-amber-400/60 bg-amber-500/15 font-mono text-sm font-bold text-white">
                      <span className="px-3.5 py-2.5">{v}</span>
                      <span className="px-2 py-2.5 bg-amber-500/25 text-amber-300 text-xs">•</span>
                    </div>
                    <span className="text-amber-400 font-bold">→</span>
                  </React.Fragment>
                ))}
                <span className="px-2.5 py-1 rounded-lg bg-white/10 text-slate-400 font-mono text-xs">
                  null
                </span>
              </div>
            </div>
          )}

          {/* BST TRAVERSALS */}
          {active === 'bst' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => animateSequence([20, 30, 40, 50, 60, 70, 80], setVisitedOrder, 'Inorder (Sorted)')}
                  className="px-3.5 h-9 rounded-xl text-xs font-semibold text-white btn-primary"
                >
                  Inorder DFS
                </button>
                <button
                  onClick={() => animateSequence([50, 30, 20, 40, 70, 60, 80], setVisitedOrder, 'Preorder')}
                  className="px-3.5 h-9 rounded-xl text-xs font-semibold bg-cyan-500/20 border border-cyan-400/35 text-cyan-200"
                >
                  Preorder DFS
                </button>
                <button
                  onClick={() => animateSequence([50, 30, 70, 20, 40, 60, 80], setVisitedOrder, 'Level Order BFS')}
                  className="px-3.5 h-9 rounded-xl text-xs font-semibold bg-emerald-500/20 border border-emerald-400/35 text-emerald-200"
                >
                  Level Order BFS
                </button>
              </div>
              <div className="keep-dark rounded-2xl bg-[#080B19] border border-white/10 p-3">
                <svg viewBox="0 0 400 205" className="w-full h-52">
                  {[
                    [200, 36, 110, 100],
                    [200, 36, 290, 100],
                    [110, 100, 65, 168],
                    [110, 100, 155, 168],
                    [290, 100, 245, 168],
                    [290, 100, 335, 168],
                  ].map(([x1, y1, x2, y2], idx) => (
                    <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(148,163,184,0.4)" strokeWidth="2.5" />
                  ))}
                  {bstNodes.map((n) => {
                    const hit = visitedOrder.includes(n.id);
                    return (
                      <g key={n.id}>
                        <circle
                          cx={n.x}
                          cy={n.y}
                          r="20"
                          fill={hit ? '#10B981' : '#1E254D'}
                          stroke={hit ? '#A7F3D0' : '#8B5CF6'}
                          strokeWidth="2.5"
                        />
                        <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">
                          {n.id}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          )}

          {/* GRAPH BFS & DFS */}
          {active === 'graph' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => animateSequence(['A', 'B', 'C', 'D', 'E', 'F'], setGraphOrder, 'BFS Queue Order')}
                  className="px-4 h-9 rounded-xl text-xs font-semibold text-white btn-primary inline-flex items-center gap-1"
                >
                  <Play className="w-3.5 h-3.5" /> Run BFS
                </button>
                <button
                  onClick={() => animateSequence(['A', 'B', 'D', 'F', 'E', 'C'], setGraphOrder, 'DFS Depth Order')}
                  className="px-4 h-9 rounded-xl text-xs font-semibold bg-cyan-500/20 border border-cyan-400/35 text-cyan-200 inline-flex items-center gap-1"
                >
                  <Search className="w-3.5 h-3.5" /> Run DFS
                </button>
              </div>
              <div className="keep-dark rounded-2xl bg-[#080B19] border border-white/10 p-3">
                <svg viewBox="0 0 420 190" className="w-full h-52">
                  {graphEdges.map(([u, v]) => {
                    const nu = graphNodes.find((n) => n.id === u)!;
                    const nv = graphNodes.find((n) => n.id === v)!;
                    return (
                      <line key={`${u}-${v}`} x1={nu.x} y1={nu.y} x2={nv.x} y2={nv.y} stroke="rgba(56,189,248,0.45)" strokeWidth="2.5" />
                    );
                  })}
                  {graphNodes.map((n) => {
                    const hit = graphOrder.includes(n.id);
                    return (
                      <g key={n.id}>
                        <circle
                          cx={n.x}
                          cy={n.y}
                          r="20"
                          fill={hit ? '#8B5CF6' : '#141B3E'}
                          stroke={hit ? '#DDD6FE' : '#38BDF8'}
                          strokeWidth="2.5"
                        />
                        <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">
                          {n.id}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          )}

          {/* SEARCHING */}
          {active === 'searching' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {(['linear', 'binary'] as SearchAlgorithm[]).map((algo) => (
                    <button
                      key={algo}
                      onClick={() => {
                        clearTimers();
                        setSearchAlgo(algo);
                        setSearchFound(null);
                        setSearchProbe(null);
                        setSearchBounds({});
                        setExplanation(
                          `Selected ${SEARCH_ALGO_META[algo].label} (${SEARCH_ALGO_META[algo].timeWorst}). Enter a target and click Run!`
                        );
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                        searchAlgo === algo
                          ? 'bg-violet-600 border-violet-400 text-white'
                          : 'bg-white/[0.05] border-white/15 text-slate-300 hover:text-white'
                      }`}
                    >
                      {SEARCH_ALGO_META[algo].label}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => {
                    clearTimers();
                    setSearchUseSorted((prev) => !prev);
                    setSearchFound(null);
                    setSearchProbe(null);
                    setSearchBounds({});
                  }}
                  className="px-3 py-1.5 rounded-xl text-[11px] font-semibold bg-white/[0.06] border border-white/15 text-cyan-300"
                >
                  Data: {searchUseSorted ? 'Sorted (Binary ready)' : 'Unsorted (Linear only)'}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  value={searchTarget}
                  onChange={(e) => setSearchTarget(e.target.value)}
                  className="w-24 h-9 px-3 rounded-xl bg-[#0B0E1D] border border-white/15 text-xs text-white font-mono"
                  placeholder="Target"
                />
                <button
                  onClick={() => runSearchViz()}
                  className="px-4 h-9 rounded-xl text-xs font-semibold text-white btn-primary inline-flex items-center gap-1"
                >
                  <Search className="w-3.5 h-3.5" /> Run {SEARCH_ALGO_META[searchAlgo].label}
                </button>
                <div className="ml-auto flex items-center gap-2 text-[11px] font-mono">
                  <span className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300">
                    Checks: <strong className="text-cyan-300">{searchComps.current}</strong>
                  </span>
                  {searchComps.linear !== undefined && searchComps.binary !== undefined && (
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                      Linear {searchComps.linear} vs Binary {searchComps.binary}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-[11px] rounded-xl bg-white/[0.03] border border-white/10 p-2.5">
                <div>
                  <span className="text-slate-400">Worst Time:</span>{' '}
                  <strong className="font-mono text-cyan-300">{SEARCH_ALGO_META[searchAlgo].timeWorst}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Space:</span>{' '}
                  <strong className="font-mono text-white">{SEARCH_ALGO_META[searchAlgo].space}</strong>
                </div>
                <div className="truncate">
                  <span className="text-slate-400">Precondition:</span>{' '}
                  <strong className="text-amber-300">{SEARCH_ALGO_META[searchAlgo].requirement}</strong>
                </div>
              </div>

              <div className="min-h-[140px] keep-dark rounded-2xl bg-[#080B19] border border-white/10 p-6 flex items-center justify-center flex-wrap gap-2.5">
                {searchArray.map((val, i) => {
                  const isFound = searchFound === i;
                  const isProbe = searchProbe === i;
                  const outOfWindow =
                    searchAlgo === 'binary' &&
                    searchBounds.low !== undefined &&
                    searchBounds.high !== undefined &&
                    (i < searchBounds.low || i > searchBounds.high);
                  return (
                    <div key={`${i}-${val}`} className={`flex flex-col items-center transition-opacity ${outOfWindow ? 'opacity-30' : 'opacity-100'}`}>
                      <div
                        className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center font-mono text-sm font-bold transition-all ${
                          isFound
                            ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100 scale-110'
                            : isProbe
                            ? 'bg-amber-500/25 border-amber-400 text-amber-100 scale-105'
                            : 'bg-[#121836] border-violet-500/30 text-slate-200'
                        }`}
                      >
                        {val}
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 mt-1">{i}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SORTING */}
          {active === 'sorting' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['bubble', 'merge', 'quick'] as SortAlgorithm[]).map((algo) => (
                    <button
                      key={algo}
                      onClick={() => {
                        setSortAlgo(algo);
                        resetSortingView(baseBars, algo);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                        sortAlgo === algo
                          ? 'bg-violet-600 border-violet-400 text-white'
                          : 'bg-white/[0.05] border-white/15 text-slate-300 hover:text-white'
                      }`}
                    >
                      {SORT_ALGO_META[algo].label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span className="px-2 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300">
                    Cmp: <strong className="text-cyan-300">{sortStats.comparisons}</strong>
                  </span>
                  <span className="px-2 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300">
                    Ops: <strong className="text-amber-300">{sortStats.swaps}</strong>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 text-[11px] rounded-xl bg-white/[0.03] border border-white/10 p-2.5">
                <div>
                  <span className="text-slate-400">Avg:</span>{' '}
                  <strong className="font-mono text-cyan-300">{SORT_ALGO_META[sortAlgo].timeAvg}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Worst:</span>{' '}
                  <strong className="font-mono text-amber-300">{SORT_ALGO_META[sortAlgo].timeWorst}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Space:</span>{' '}
                  <strong className="font-mono text-white">{SORT_ALGO_META[sortAlgo].space}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Stable:</span>{' '}
                  <strong className="text-emerald-300">{SORT_ALGO_META[sortAlgo].stable}</strong>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={runSortAuto}
                  className="px-4 h-9 rounded-xl text-xs font-semibold text-white btn-primary inline-flex items-center gap-1"
                >
                  <Play className="w-3.5 h-3.5" /> Auto Play {SORT_ALGO_META[sortAlgo].label}
                </button>
                <button
                  onClick={runSortStep}
                  className="px-3.5 h-9 rounded-xl text-xs font-semibold bg-cyan-500/20 border border-cyan-400/35 text-cyan-200 inline-flex items-center gap-1"
                >
                  <StepForward className="w-3.5 h-3.5" /> Step
                </button>
                <button
                  onClick={() => {
                    const next = Array.from({ length: 7 }, () => Math.floor(Math.random() * 56) + 12);
                    resetSortingView(next, sortAlgo);
                  }}
                  className="px-3.5 h-9 rounded-xl text-xs font-semibold bg-white/10 text-slate-200 inline-flex items-center gap-1"
                >
                  <Shuffle className="w-3.5 h-3.5" /> Shuffle
                </button>
                <button
                  onClick={() => resetSortingView(DEFAULT_SORT_BARS, sortAlgo)}
                  className="px-3.5 h-9 rounded-xl text-xs font-semibold bg-white/10 text-slate-200 inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>
              <div className="h-52 keep-dark rounded-2xl bg-[#080B19] border border-white/10 px-6 pb-4 pt-8 flex items-end justify-center gap-3">
                {bars.map((val, i) => {
                  const isPivot = sortPivot === i;
                  const activePair = sortActive.includes(i);
                  const isSettled = sortSorted.includes(i);
                  return (
                    <motion.div
                      layout
                      key={`${i}-${val}`}
                      className="flex flex-col items-center gap-1.5 flex-1 max-w-[46px]"
                    >
                      <span className="text-[11px] font-mono text-slate-300">{val}</span>
                      <div
                        className={`w-full rounded-t-xl transition-all ${
                          isPivot
                            ? 'bg-gradient-to-t from-amber-600 to-amber-300'
                            : activePair
                            ? 'bg-gradient-to-t from-violet-600 to-cyan-400 shadow-glow-purple'
                            : isSettled
                            ? 'bg-gradient-to-t from-emerald-600 to-emerald-400'
                            : 'bg-gradient-to-t from-blue-700 to-indigo-400'
                        }`}
                        style={{ height: `${val * 2.1}px` }}
                      />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Live Explanation Panel */}
        <div className="lg:col-span-3 glass-card rounded-2xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-white">Live Explanation</h3>
          <p className="text-xs text-slate-300 leading-relaxed min-h-[54px]">{explanation}</p>
          <div className="rounded-xl bg-emerald-500/12 border border-emerald-500/25 p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
              <CheckCircle2 className="w-4 h-4" />
              Key Takeaway
            </div>
            <p className="text-[11.5px] text-emerald-100/90 leading-relaxed">
              {active === 'array' && 'Contiguous indices allow instant O(1) reads, while mid-array deletes shift elements in O(n).'}
              {active === 'string' && 'Strings behave like indexed character arrays — many languages treat them as immutable.'}
              {active === 'stack' && 'Stacks follow LIFO (Last In, First Out) — ideal for undo history and balanced brackets.'}
              {active === 'queue' && 'Queues follow FIFO (First In, First Out) — powering BFS traversals and task scheduling.'}
              {active === 'linked-list' && 'Linked lists allow O(1) head insert/delete without shifting elements in memory.'}
              {active === 'bst' && 'An Inorder traversal of a Binary Search Tree always visits keys in sorted ascending order!'}
              {active === 'graph' && 'BFS uses a Queue for shortest unweighted paths; DFS dives deep using a Stack/recursion.'}
              {active === 'sorting' && SORT_ALGO_META[sortAlgo].takeaway}
              {active === 'searching' && SEARCH_ALGO_META[searchAlgo].takeaway}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
