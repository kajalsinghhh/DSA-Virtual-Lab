import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AlgorithmStep } from '../../types/dsa';
import { voiceTutor } from '../../services/voiceTutor';
import { VoiceButton } from '../voice/VoiceButton';

interface ArrayVisualizerProps {
  steps: AlgorithmStep[];
  currentStepIndex: number;
  onStepChange: (index: number) => void;
  title?: string;
}

const POINTER_COLORS = {
  purple: 'bg-violet-500 text-white border-violet-300',
  cyan: 'bg-cyan-500 text-slate-950 border-cyan-200',
  amber: 'bg-amber-400 text-slate-950 border-amber-200',
  emerald: 'bg-emerald-500 text-slate-950 border-emerald-200',
  rose: 'bg-rose-500 text-white border-rose-200',
  blue: 'bg-blue-500 text-white border-blue-200',
};

const SPEED_OPTIONS = [
  { label: '0.5x', ms: 2000 },
  { label: '1x', ms: 1200 },
  { label: '1.5x', ms: 800 },
  { label: '2x', ms: 500 },
];

export const ArrayVisualizer: React.FC<ArrayVisualizerProps> = ({
  steps,
  currentStepIndex,
  onStepChange,
  title = 'Visualizing the Solution',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(1200);
  const [autoVoice, setAutoVoice] = useState(false);

  const step = steps[currentStepIndex] ?? steps[0];

  useEffect(() => {
    if (!autoVoice || !step) return;
    voiceTutor.speak(`${step.title}. ${step.description}`, `viz-${currentStepIndex}`);
  }, [autoVoice, currentStepIndex, step]);

  useEffect(() => {
    return () => voiceTutor.stop();
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    if (currentStepIndex >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      onStepChange(Math.min(currentStepIndex + 1, steps.length - 1));
    }, speedMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, currentStepIndex, steps.length, speedMs, onStepChange]);

  const handleReset = () => {
    setIsPlaying(false);
    onStepChange(0);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    onStepChange(Math.max(0, currentStepIndex - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    onStepChange(Math.min(steps.length - 1, currentStepIndex + 1));
  };

  const handlePlayToggle = () => {
    if (currentStepIndex >= steps.length - 1) {
      onStepChange(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  if (!step) return null;

  const badgeTone = {
    info: 'bg-blue-500/15 text-blue-300 border-blue-400/30',
    success: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
    warning: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
    danger: 'bg-rose-500/15 text-rose-300 border-rose-400/35',
  };

  return (
    <div className="glass-card rounded-2xl p-5 flex flex-col gap-4 border border-violet-500/25">
      {/* Header + Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-violet-400" />
          <h3 className="text-sm sm:text-base font-bold text-white">{title}</h3>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-violet-200">
            Step {currentStepIndex + 1} / {steps.length}
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={handlePrev}
            disabled={currentStepIndex === 0}
            className="p-2 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200 hover:bg-white/15 disabled:opacity-35 transition-colors"
            title="Previous step"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={handlePlayToggle}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white btn-primary"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
            {isPlaying ? 'Pause' : currentStepIndex === steps.length - 1 ? 'Replay' : 'Play'}
          </button>

          <button
            onClick={handleNext}
            disabled={currentStepIndex === steps.length - 1}
            className="p-2 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200 hover:bg-white/15 disabled:opacity-35 transition-colors"
            title="Next step"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={handleReset}
            className="p-2 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200 hover:bg-white/15 transition-colors"
            title="Reset animation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <select
            value={speedMs}
            onChange={(e) => setSpeedMs(Number(e.target.value))}
            aria-label="Animation speed"
            className="ml-1 h-8 px-2.5 rounded-xl bg-[#0D1126] border border-violet-500/25 text-[11px] font-semibold text-slate-200 focus:outline-none focus:border-violet-400"
          >
            {SPEED_OPTIONS.map((opt) => (
              <option key={opt.label} value={opt.ms}>
                Speed: {opt.label}
              </option>
            ))}
          </select>

          <VoiceButton
            label="viz-step"
            buttonText="Speak Step"
            text={`${step.title}. ${step.description}`}
            className="h-8"
          />

          <button
            type="button"
            onClick={() => {
              const next = !autoVoice;
              setAutoVoice(next);
              if (!next) voiceTutor.stop();
            }}
            className={`h-8 px-2.5 rounded-xl text-[11px] font-semibold border inline-flex items-center gap-1 transition-colors ${
              autoVoice
                ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                : 'bg-white/[0.06] border-white/10 text-slate-300'
            }`}
            title="Automatically speak each step as animation advances"
          >
            {autoVoice ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            Auto-Voice
          </button>
        </div>
      </div>

      {/* Interactive Array Stage */}
      <div className="keep-dark relative rounded-2xl bg-[#080B19] border border-violet-500/15 px-4 py-8 overflow-x-auto">
        <div className="min-w-max mx-auto flex flex-col items-center">
          {/* Arc Indicator for comparison/swap/match */}
          {step.arc && (
            <div className="relative h-8 w-full flex items-end justify-center mb-1">
              <div
                className="px-3 py-0.5 rounded-full text-[11px] font-bold border shadow-md"
                style={{
                  borderColor: step.arc.color || '#8B5CF6',
                  backgroundColor: 'rgba(15, 20, 44, 0.9)',
                  color: step.arc.color || '#C4B5FD',
                }}
              >
                {step.arc.label} ({step.arc.from} ↔ {step.arc.to})
              </div>
            </div>
          )}

          {/* Element Blocks */}
          <div className="flex items-start justify-center gap-3 sm:gap-4">
            {step.array.map((val, idx) => {
              const isFound = step.foundIndices?.includes(idx);
              const isCompare = step.compareIndices?.includes(idx);
              const isSwapped = step.swappedIndices?.includes(idx);
              const isHighlight = step.highlightIndices?.includes(idx);
              const isDim = step.dimIndices?.includes(idx);
              const isSeparator = val === '|';

              const cellPointers = (step.pointers || []).filter((p) => p.index === idx);

              if (isSeparator) {
                return (
                  <div
                    key={`sep-${idx}`}
                    className="h-14 sm:h-16 flex items-center justify-center text-violet-400/60 font-mono text-xl px-1"
                  >
                    +
                  </div>
                );
              }

              let boxStyle =
                'bg-[#131836] border-violet-500/25 text-slate-100';
              if (isFound) {
                boxStyle =
                  'bg-emerald-500/20 border-emerald-400 text-emerald-100 shadow-glow-emerald';
              } else if (isSwapped) {
                boxStyle =
                  'bg-violet-500/25 border-violet-400 text-violet-100 shadow-glow-purple';
              } else if (isCompare) {
                boxStyle =
                  'bg-cyan-500/20 border-cyan-400 text-cyan-100 shadow-glow-blue';
              } else if (isHighlight) {
                boxStyle =
                  'bg-indigo-500/25 border-indigo-400 text-white shadow-glow-blue';
              }

              return (
                <div key={`cell-${idx}`} className="flex flex-col items-center">
                  <motion.div
                    layout
                    animate={{
                      scale: isFound || isSwapped || isHighlight || isCompare ? 1.08 : 1,
                      opacity: isDim ? 0.38 : 1,
                      y: isSwapped ? -6 : 0,
                    }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className={`min-w-[52px] sm:min-w-[60px] h-14 sm:h-16 px-2.5 rounded-xl border-2 flex items-center justify-center font-mono text-base sm:text-lg font-bold transition-colors ${boxStyle}`}
                  >
                    {val}
                  </motion.div>

                  {/* Index label */}
                  <span className="mt-2 text-[11px] font-mono text-slate-400">{idx}</span>

                  {/* Pointers */}
                  <div className="min-h-[26px] mt-1 flex flex-col items-center gap-1">
                    {cellPointers.map((ptr, pIdx) => (
                      <motion.span
                        key={`${ptr.label}-${pIdx}`}
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold border leading-none ${
                          POINTER_COLORS[ptr.color]
                        }`}
                      >
                        ▲ {ptr.label}
                      </motion.span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Status Pill Banner */}
        {step.badge && (
          <div className="mt-4 flex justify-center">
            <span
              className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border ${
                badgeTone[step.badge.tone]
              }`}
            >
              {step.badge.text}
            </span>
          </div>
        )}
      </div>

      {/* Step Explanation + Variable State */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-7 rounded-xl bg-white/[0.04] border border-white/10 p-3.5">
          <div className="text-xs font-bold text-violet-300 uppercase tracking-wider">
            {step.title}
          </div>
          <p className="text-sm text-slate-200 mt-1 leading-relaxed">{step.description}</p>
        </div>

        <div className="md:col-span-5 rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-2">
          <div className="text-[11px] font-bold text-cyan-300 uppercase tracking-wider">
            Live Variables
          </div>
          {step.variables && (
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(step.variables).map(([k, v]) => (
                <span
                  key={k}
                  className="px-2 py-1 rounded-lg bg-[#0B0F24] border border-white/10 font-mono text-[11px] text-slate-200"
                >
                  <span className="text-slate-400">{k}=</span>
                  <span className="text-cyan-300 font-semibold">{String(v)}</span>
                </span>
              ))}
            </div>
          )}

          {step.structureView && (
            <div className="pt-1 border-t border-white/10">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 mb-1">
                {step.structureView.label}
              </div>
              {step.structureView.entries.length === 0 ? (
                <span className="text-[11px] italic text-slate-500">empty</span>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {step.structureView.entries.map((e, i) => (
                    <span
                      key={`${e.key}-${i}`}
                      className={`px-2 py-0.5 rounded-md font-mono text-[11px] border ${
                        e.highlight
                          ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                          : 'bg-[#0B0F24] border-white/10 text-slate-300'
                      }`}
                    >
                      {e.key}: {e.value}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Stepper Scrubber Dots */}
      <div className="flex items-center gap-1.5">
        {steps.map((s, idx) => (
          <button
            key={`${s.title}-${idx}`}
            onClick={() => {
              setIsPlaying(false);
              onStepChange(idx);
            }}
            className={`flex-1 h-1.5 rounded-full transition-all ${
              idx === currentStepIndex
                ? 'bg-gradient-to-r from-violet-500 to-cyan-400'
                : idx < currentStepIndex
                ? 'bg-violet-500/45'
                : 'bg-white/10 hover:bg-white/25'
            }`}
            title={`Jump to step ${idx + 1}: ${s.title}`}
          />
        ))}
      </div>
    </div>
  );
};
