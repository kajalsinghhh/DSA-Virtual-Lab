import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SupportedLanguage, VariableNote } from '../../types/dsa';

interface CodeHighlighterProps {
  codeSolutions: Record<SupportedLanguage, string>;
  activeLineMap?: Partial<Record<SupportedLanguage, number>>;
  language: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  variableNotes?: VariableNote[];
}

const LANG_LABELS: Record<SupportedLanguage, string> = {
  javascript: 'JavaScript',
  python: 'Python',
  cpp: 'C++',
  java: 'Java',
};

export const CodeHighlighter: React.FC<CodeHighlighterProps> = ({
  codeSolutions,
  activeLineMap,
  language,
  onLanguageChange,
  variableNotes = [],
}) => {
  const [copied, setCopied] = useState(false);

  const code = codeSolutions[language] || '';
  const lines = code.split('\n');
  const activeLine = activeLineMap?.[language];

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="space-y-3">
      <div className="keep-dark rounded-2xl overflow-hidden bg-[#080B19] border border-violet-500/20">
        {/* Tabs Header */}
        <div className="flex items-center justify-between px-3 py-2 bg-[#0F132A] border-b border-white/10 flex-wrap gap-2">
          <div className="flex items-center gap-1">
            {(['python', 'cpp', 'java', 'javascript'] as SupportedLanguage[]).map((lang) => (
              <button
                key={lang}
                onClick={() => onLanguageChange(lang)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  language === lang
                    ? 'bg-violet-600 text-white shadow'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {LANG_LABELS[lang]}
              </button>
            ))}
          </div>

          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        {/* Code Lines synced to visualizer */}
        <div className="p-3 overflow-x-auto font-mono text-[12.5px] leading-6">
          {lines.map((line, i) => {
            const lineNum = i + 1;
            const isActive = activeLine === lineNum;
            return (
              <div
                key={lineNum}
                className={`flex items-start gap-3 px-2 rounded-md transition-colors ${
                  isActive
                    ? 'bg-violet-500/25 border-l-2 border-cyan-400 text-white'
                    : 'border-l-2 border-transparent text-slate-300'
                }`}
              >
                <span className={`w-6 text-right select-none shrink-0 ${isActive ? 'text-cyan-300 font-bold' : 'text-slate-600'}`}>
                  {lineNum}
                </span>
                <pre className="whitespace-pre flex-1">{line || ' '}</pre>
              </div>
            );
          })}
        </div>
      </div>

      {variableNotes.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {variableNotes.map((v) => (
            <div
              key={v.name}
              className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2.5"
            >
              <code className="text-xs font-bold text-cyan-300">{v.name}</code>
              <p className="text-[11.5px] text-slate-300/90 mt-0.5 leading-snug">{v.role}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
