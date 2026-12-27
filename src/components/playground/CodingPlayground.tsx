import React, { useEffect, useState } from 'react';
import Editor from '@monaco-editor/react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Loader2,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Terminal,
  XCircle,
} from 'lucide-react';
import { Problem, SupportedLanguage } from '../../types/dsa';
import { executeUserCode, ExecutionSummary } from '../../services/codeRunner';
import { useApp } from '../../context/AppContext';

interface CodingPlaygroundProps {
  problem: Problem;
}

const MONACO_LANG_MAP: Record<SupportedLanguage, string> = {
  javascript: 'javascript',
  python: 'python',
  cpp: 'cpp',
  java: 'java',
};

export const CodingPlayground: React.FC<CodingPlaygroundProps> = ({ problem }) => {
  const { state, recordSubmission, navigate } = useApp();
  const [language, setLanguage] = useState<SupportedLanguage>('javascript');
  const [codeByLang, setCodeByLang] = useState<Record<SupportedLanguage, string>>(() => ({
    ...problem.starterCode,
  }));
  const [isRunning, setIsRunning] = useState(false);
  const [summary, setSummary] = useState<ExecutionSummary | null>(null);
  const [isSubmitMode, setIsSubmitMode] = useState(false);

  // Reset code cleanly when navigating between problems
  useEffect(() => {
    setCodeByLang({ ...problem.starterCode });
    setSummary(null);
    setLanguage('javascript');
  }, [problem.id]);

  const runTests = async (includeHidden: boolean) => {
    setIsRunning(true);
    setIsSubmitMode(includeHidden);
    const chosenCases = includeHidden
      ? problem.testCases
      : problem.testCases.filter((tc) => !tc.hidden);

    const res = await executeUserCode({
      language,
      code: codeByLang[language],
      functionName: problem.functionName,
      testCases: chosenCases,
      remoteEndpoint: state.codeApiEndpoint,
    });

    setSummary(res);
    setIsRunning(false);

    if (includeHidden && (res.status === 'passed' || res.status === 'failed')) {
      recordSubmission(
        {
          problemId: problem.id,
          language,
          passed: res.status === 'passed',
          passedCount: res.passedCount,
          totalCount: res.totalCount,
          runtimeMs: res.runtimeMs,
          timestamp: new Date().toISOString(),
        },
        problem
      );
    }
  };

  const handleLoadSolution = () => {
    setCodeByLang((prev) => ({ ...prev, [language]: problem.codeSolutions[language] }));
    setSummary(null);
  };

  const handleResetStarter = () => {
    setCodeByLang((prev) => ({ ...prev, [language]: problem.starterCode[language] }));
    setSummary(null);
  };

  return (
    <div className="glass-card rounded-2xl border border-violet-500/25 overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#0E1228] border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="text-sm font-bold text-white">Coding Playground</span>
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
            <ShieldCheck className="w-3 h-3" />
            {language === 'javascript'
              ? 'Sandboxed JS Worker'
              : language === 'python'
              ? 'Pyodide Python Sandbox'
              : language === 'cpp'
              ? 'Wandbox GCC 13 Live'
              : 'Wandbox OpenJDK 21 Live'}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={language}
            onChange={(e) => {
              setLanguage(e.target.value as SupportedLanguage);
              setSummary(null);
            }}
            aria-label="Programming language"
            className="h-8 px-3 rounded-lg bg-[#161B3B] border border-violet-500/30 text-xs font-semibold text-white focus:outline-none focus:border-violet-400"
          >
            <option value="javascript">JavaScript (Instant Run)</option>
            <option value="python">Python (Instant Run)</option>
            <option value="cpp">C++ (GCC 13 Live)</option>
            <option value="java">Java (OpenJDK 21 Live)</option>
          </select>

          <button
            onClick={handleLoadSolution}
            className="h-8 px-2.5 rounded-lg text-[11px] font-medium text-violet-300 hover:text-white bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/25 transition-colors"
          >
            Load Solution
          </button>

          <button
            onClick={handleResetStarter}
            className="h-8 px-2.5 rounded-lg text-[11px] font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 inline-flex items-center gap-1"
            title="Reset to starter code"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Editor + Results Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12">
        {/* Monaco Editor */}
        <div className="keep-dark xl:col-span-7 border-b xl:border-b-0 xl:border-r border-white/10 bg-[#0A0D1C]">
          <div className="h-[320px]">
            <Editor
              height="100%"
              language={MONACO_LANG_MAP[language]}
              value={codeByLang[language]}
              onChange={(val) =>
                setCodeByLang((prev) => ({ ...prev, [language]: val ?? '' }))
              }
              theme="vs-dark"
              options={{
                minimap: { enabled: false },
                fontSize: 13.5,
                fontFamily: '"JetBrains Mono", monospace',
                scrollBeyondLastLine: false,
                padding: { top: 14, bottom: 14 },
                lineNumbersMinChars: 3,
                automaticLayout: true,
              }}
            />
          </div>

          <div className="flex items-center justify-between gap-2 px-4 py-3 bg-[#0C1023] border-t border-white/10 flex-wrap">
            <span className="text-[11px] text-slate-400">
              Entry function: <code className="text-cyan-300">{problem.functionName}()</code>
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => runTests(false)}
                disabled={isRunning}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 disabled:opacity-50 transition-colors"
              >
                {isRunning && !isSubmitMode ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
                Run Sample
              </button>

              <button
                onClick={() => runTests(true)}
                disabled={isRunning}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white btn-primary disabled:opacity-50"
              >
                {isRunning && isSubmitMode ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
                Submit Solution
              </button>
            </div>
          </div>
        </div>

        {/* Test Results Panel */}
        <div className="xl:col-span-5 p-4 bg-[#090C1B] flex flex-col gap-3 max-h-[380px] overflow-y-auto">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Test Results
            </h4>
            {summary && summary.runtimeMs > 0 && (
              <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 font-mono">
                <Clock className="w-3 h-3" />
                {summary.runtimeMs} ms
              </span>
            )}
          </div>

          {!summary && !isRunning && (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-10 px-4 rounded-xl border border-dashed border-white/15">
              <Play className="w-8 h-8 text-violet-400/70 mb-2" />
              <p className="text-sm font-medium text-slate-200">Ready to Execute</p>
              <p className="text-xs text-slate-400 mt-1">
                Write your function and click <strong>Run Sample</strong> or <strong>Submit Solution</strong> to verify real outputs.
              </p>
            </div>
          )}

          {isRunning && (
            <div className="flex-1 flex flex-col items-center justify-center py-12 text-violet-300 gap-2 text-center px-4">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span className="text-xs font-medium">
                {language === 'python'
                  ? 'Running real Python inside Pyodide WebAssembly (first run loads runtime ~3s)…'
                  : language === 'cpp'
                  ? 'Compiling & running C++ with GCC 13 on Wandbox…'
                  : language === 'java'
                  ? 'Compiling & running Java with OpenJDK 21 on Wandbox…'
                  : 'Executing tests inside sandbox…'}
              </span>
            </div>
          )}

          {summary && !isRunning && (
            <div className="space-y-3">
              {/* Status Banner */}
              <div
                className={`rounded-xl p-3 border flex items-start gap-2.5 ${
                  summary.status === 'passed'
                    ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-200'
                    : summary.status === 'failed'
                    ? 'bg-rose-500/15 border-rose-500/35 text-rose-200'
                    : 'bg-amber-500/15 border-amber-500/35 text-amber-200'
                }`}
              >
                {summary.status === 'passed' ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" />
                ) : summary.status === 'failed' ? (
                  <XCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
                ) : (
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-400" />
                )}
                <div className="text-xs leading-relaxed">
                  <div className="font-bold text-sm">{summary.status === 'passed' ? 'All Test Cases Passed!' : summary.status === 'unavailable' ? 'Runner Not Connected' : 'Check Output'}</div>
                  <p className="mt-0.5 opacity-90">{summary.message}</p>
                  {summary.status === 'unavailable' && (
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => {
                          setLanguage('javascript');
                          setSummary(null);
                        }}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-violet-600 text-white hover:bg-violet-500"
                      >
                        Switch to JavaScript
                      </button>
                      <button
                        onClick={() => {
                          setLanguage('python');
                          setSummary(null);
                        }}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-cyan-500/20 border border-cyan-400/35 text-cyan-200 hover:bg-cyan-500/30"
                      >
                        Switch to Python
                      </button>
                      <button
                        onClick={() => navigate({ page: 'profile' })}
                        className="text-[11px] font-semibold underline text-amber-300 hover:text-white"
                      >
                        Configure API URL →
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {summary.stdout && (
                <div className="rounded-xl bg-slate-900/70 border border-white/10 p-3 space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Console Output
                  </div>
                  <pre className="text-[11.5px] text-cyan-200 font-mono whitespace-pre-wrap">
                    {summary.stdout}
                  </pre>
                </div>
              )}

              {summary.stderr && (
                <pre className="rounded-xl bg-rose-950/50 border border-rose-500/30 p-3 text-[11.5px] text-rose-200 font-mono whitespace-pre-wrap">
                  {summary.stderr}
                </pre>
              )}

              {/* Individual Test Case Cards */}
              <div className="space-y-2">
                {summary.results.map((r) => (
                  <div
                    key={r.id}
                    className={`rounded-xl p-3 border text-xs ${
                      r.passed
                        ? 'bg-emerald-500/[0.08] border-emerald-500/25'
                        : 'bg-rose-500/[0.08] border-rose-500/25'
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <span className="text-white">
                        {r.name} {r.hidden && <span className="text-[10px] text-slate-400">(Hidden)</span>}
                      </span>
                      <span className={r.passed ? 'text-emerald-400' : 'text-rose-400'}>
                        {r.passed ? 'PASS ✓' : 'FAIL ✕'}
                      </span>
                    </div>
                    <div className="mt-1.5 font-mono text-[11px] space-y-0.5 text-slate-300">
                      <div><span className="text-slate-500">Input:</span> {r.inputDisplay}</div>
                      <div><span className="text-slate-500">Expected:</span> {r.expectedDisplay}</div>
                      <div>
                        <span className="text-slate-500">Actual:</span>{' '}
                        <span className={r.passed ? 'text-emerald-300' : 'text-rose-300'}>
                          {r.error ? `Error: ${r.error}` : r.actualDisplay}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
