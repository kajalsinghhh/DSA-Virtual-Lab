import React, { useMemo, useState } from 'react';
import { CheckCircle2, MessageCircleQuestion, Send, Sparkles, UserCheck } from 'lucide-react';
import { TopicId } from '../../types/dsa';
import { useApp } from '../../context/AppContext';
import { getTopicById } from '../../data/topics';
import { VoiceButton } from '../voice/VoiceButton';

interface DoubtSessionPanelProps {
  topicId: TopicId;
  problemId?: string;
  title?: string;
}

export const DoubtSessionPanel: React.FC<DoubtSessionPanelProps> = ({
  topicId,
  problemId,
  title,
}) => {
  const { state, addDoubt, replyToDoubt } = useApp();
  const [question, setQuestion] = useState('');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const topic = getTopicById(topicId);

  const topicDoubts = useMemo(() => {
    return state.doubts.filter((d) => {
      if (d.topicId !== topicId) return false;
      if (problemId && d.problemId && d.problemId !== problemId) return false;
      return true;
    });
  }, [state.doubts, topicId, problemId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    addDoubt(topicId, question, problemId);
    setQuestion('');
  };

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5 border border-violet-500/25">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <MessageCircleQuestion className="w-4 h-4" />
            Live Topic Doubt Session
          </div>
          <h2 className="text-lg font-extrabold text-white mt-0.5">
            {title || `${topic?.title || topicId} — Ask & Clear Your Doubts`}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Stuck on why a function is used, execution order, or complexity? Ask below for an instant guided answer.
          </p>
        </div>

        <VoiceButton
          label={`doubt-intro-${topicId}`}
          buttonText="Voice Doubt Help"
          text={`Welcome to the ${topic?.title || topicId} Doubt Session. Type any question about which function runs first, why we use a specific data structure, or time complexity, and get an immediate step-by-step explanation.`}
        />
      </div>

      {/* Ask a Doubt Form */}
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={`Ask a doubt about ${topic?.title || topicId} (e.g. "Why use Hash Map instead of nested loop?")`}
          className="flex-1 h-11 px-4 rounded-xl bg-[#080B19] border border-white/15 text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-400"
        />
        <button
          type="submit"
          className="h-11 px-5 rounded-xl text-xs sm:text-sm font-bold text-white btn-primary inline-flex items-center justify-center gap-1.5 shrink-0"
        >
          <Send className="w-4 h-4" />
          Ask Doubt
        </button>
      </form>

      {/* Doubt Threads */}
      <div className="space-y-3">
        {topicDoubts.map((d) => (
          <div
            key={d.id}
            className="rounded-2xl bg-[#090C1C] border border-white/10 p-4 space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-200 font-semibold">
                  {d.authorName}
                </span>
                <span className="text-slate-500">{d.createdAt}</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Answered
              </span>
            </div>

            <p className="text-sm font-bold text-white">{d.question}</p>

            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  Mentor Explanation
                </span>
                <VoiceButton
                  label={`doubt-${d.id}`}
                  buttonText="Listen"
                  text={`${d.question}. Answer: ${d.answer}`}
                  className="py-1 px-2.5 text-[10.5px]"
                />
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{d.answer}</p>
            </div>

            {state.role === 'teacher' && (
              <div className="flex gap-2 pt-1">
                <input
                  value={replyDrafts[d.id] || ''}
                  onChange={(e) =>
                    setReplyDrafts((prev) => ({ ...prev, [d.id]: e.target.value }))
                  }
                  placeholder="Teacher override / add custom explanation..."
                  className="flex-1 h-9 px-3 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    replyToDoubt(d.id, replyDrafts[d.id] || '');
                    setReplyDrafts((prev) => ({ ...prev, [d.id]: '' }));
                  }}
                  className="px-3 h-9 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white inline-flex items-center gap-1"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  Update Reply
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
