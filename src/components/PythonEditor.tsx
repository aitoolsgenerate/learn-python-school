import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  RotateCcw,
  Trash2,
  Copy,
  Check,
  Maximize2,
  Minimize2,
  AlertCircle,
  Loader2,
  Terminal,
  BookOpen,
} from 'lucide-react';
import { HighlightedPythonLines } from './PythonSyntaxHighlighter';
import {
  ensurePyodide,
  retryLoadPyodide,
  runPythonCode,
  subscribePyodideStatus,
  type PyodideStatus,
  type PythonExecutionResult,
} from '../lib/pyodideRunner';

interface PythonEditorProps {
  initialCode: string;
  title?: string;
  expectedOutput?: string;
  explanationText?: string;
  minHeightClass?: string;
  externalCode?: string | null;
  onCodeChange?: (code: string) => void;
}

export function PythonEditor({
  initialCode,
  title = 'main.py',
  expectedOutput,
  explanationText,
  minHeightClass = 'h-64',
  externalCode,
  onCodeChange,
}: PythonEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [result, setResult] = useState<PythonExecutionResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [pyStatus, setPyStatus] = useState<PyodideStatus>('idle');
  const [pyError, setPyError] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCode(initialCode);
    setResult(null);
    setShowExplanation(false);
  }, [initialCode]);

  useEffect(() => {
    if (externalCode !== undefined && externalCode !== null) {
      setCode(externalCode);
      setResult(null);
    }
  }, [externalCode]);

  useEffect(() => {
    const unsub = subscribePyodideStatus((status, err) => {
      setPyStatus(status);
      setPyError(err);
    });
    return unsub;
  }, []);

  const syncScroll = () => {
    const ta = textareaRef.current;
    if (!ta) return;
    if (highlightRef.current) {
      highlightRef.current.scrollTop = ta.scrollTop;
      highlightRef.current.scrollLeft = ta.scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = ta.scrollTop;
    }
  };

  const handleChange = (next: string) => {
    setCode(next);
    onCodeChange?.(next);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const ta = e.currentTarget;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const next = code.slice(0, start) + '    ' + code.slice(end);
      handleChange(next);
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 4;
      });
    } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      void handleRun();
    }
  };

  const handleRun = async () => {
    if (isRunning) return;
    setIsRunning(true);
    try {
      const execResult = await runPythonCode(code);
      setResult(execResult);
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    handleChange(initialCode);
    setResult(null);
  };

  const handleClearOutput = () => {
    setResult(null);
  };

  const handleCopy = () => {
    void navigator.clipboard?.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleRetryPyodide = async () => {
    try {
      await retryLoadPyodide();
    } catch {
      // handled by status listener
    }
  };

  const handlePreload = () => {
    if (pyStatus === 'idle') {
      void ensurePyodide().catch(() => {});
    }
  };

  const lineCount = Math.max(1, code.split('\n').length);

  const editorBody = (
    <div
      className={`rounded-xl border border-slate-800 bg-[#0D1B2A] overflow-hidden flex flex-col ${
        expanded ? 'fixed inset-3 sm:inset-6 z-50 shadow-2xl' : ''
      }`}
    >
      {/* Editor Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 bg-[#10243A] border-b border-slate-800">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs text-slate-200 font-medium truncate">{title}</span>
          <span className="text-xs text-slate-400 hidden sm:inline">·</span>
          <span className="text-xs text-slate-300 hidden sm:inline whitespace-nowrap">
            {pyStatus === 'loading'
              ? 'Loading Python runtime...'
              : pyStatus === 'ready'
                ? 'Python WebAssembly ready'
                : pyStatus === 'error'
                  ? 'Runtime load error'
                  : 'Browser Python'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => void handleRun()}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#19C37D] text-[#0A1929] font-semibold text-xs sm:text-sm hover:bg-[#16ad6f] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
          >
            {isRunning || pyStatus === 'loading' ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
            <span>{isRunning ? 'Running...' : 'Run Code'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            title="Reset code to lesson starter"
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={handleClearOutput}
            title="Clear console output"
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Clear Output</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            title="Copy Python code"
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#19C37D]" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">{copied ? 'Copied' : 'Copy'}</span>
          </button>

          {explanationText && (
            <button
              type="button"
              onClick={() => setShowExplanation((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                showExplanation
                  ? 'bg-[#0878E8] text-white'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Explain Code</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? 'Collapse editor' : 'Expand editor'}
            title={expanded ? 'Collapse editor' : 'Expand editor'}
            className="inline-flex items-center justify-center px-2.5 py-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-medium transition-colors shrink-0 min-h-[36px]"
          >
            {expanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Pyodide Runtime Error Banner with Retry */}
      {pyStatus === 'error' && pyError && (
        <div className="bg-red-950/80 border-b border-red-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-red-100">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{pyError}</span>
          </div>
          <button
            type="button"
            onClick={() => void handleRetryPyodide()}
            className="px-3 py-1.5 rounded bg-red-600 text-white font-medium hover:bg-red-500 transition-colors whitespace-nowrap"
          >
            Retry Python Load
          </button>
        </div>
      )}

      {/* Code Editing Area with Line Numbers & Syntax Overlay */}
      <div
        className={`relative flex bg-[#0D1B2A] font-mono text-[13px] sm:text-sm ${
          expanded ? 'flex-1 min-h-0' : minHeightClass
        }`}
      >
        {/* Line Numbers Gutter */}
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="w-11 sm:w-12 py-4 pr-3 text-right select-none overflow-hidden bg-[#0A1522] border-r border-slate-800/80 text-slate-500 tabular-nums leading-6 shrink-0"
        >
          {Array.from({ length: lineCount }, (_, idx) => (
            <div key={idx} className="h-6">
              {idx + 1}
            </div>
          ))}
        </div>

        {/* Highlight Layer + Editable Textarea */}
        <div className="relative flex-1 overflow-hidden">
          <div
            ref={highlightRef}
            aria-hidden="true"
            className="absolute inset-0 p-4 overflow-hidden pointer-events-none leading-6"
          >
            <HighlightedPythonLines code={code} />
          </div>
          <textarea
            ref={textareaRef}
            value={code}
            onFocus={handlePreload}
            onChange={(e) => handleChange(e.target.value)}
            onScroll={syncScroll}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            aria-label={`Python code editor for ${title}`}
            className="relative z-10 w-full h-full p-4 bg-transparent text-transparent caret-white resize-none focus:outline-none leading-6 font-mono selection:bg-[#0878E8]/40 overflow-auto whitespace-pre"
          />
        </div>
      </div>

      {/* Explain Code Collapsible Drawer */}
      {showExplanation && explanationText && (
        <div className="border-t border-slate-800 bg-[#132941] px-4 py-3 text-sm text-slate-200 leading-relaxed">
          <div className="font-semibold text-white mb-1">Code Walkthrough</div>
          <p>{explanationText}</p>
        </div>
      )}

      {/* Output Console */}
      <div className="border-t border-slate-800 bg-[#08111B]">
        <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800/80">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
            <Terminal className="w-3.5 h-3.5 text-[#19C37D]" />
            <span>Output Console</span>
          </div>
          {result && (
            <span className="text-xs text-slate-400 tabular-nums">
              Executed in {result.durationMs} ms
            </span>
          )}
        </div>

        <div className="p-4 font-mono text-[13px] leading-6 min-h-[96px] max-h-60 overflow-auto">
          {pyStatus === 'loading' && !result && (
            <div className="flex items-center gap-2 text-slate-400">
              <Loader2 className="w-4 h-4 animate-spin text-[#0878E8]" />
              <span>Initializing Python WebAssembly runtime in your browser...</span>
            </div>
          )}

          {!result && pyStatus !== 'loading' && (
            <div className="text-slate-400">
              Click <strong className="text-slate-200 font-medium">Run Code</strong> (or press
              Ctrl/Cmd + Enter) to execute this Python program.
              {expectedOutput && (
                <div className="mt-2 text-xs text-slate-500">
                  Expected output preview: <code className="text-slate-300">{expectedOutput.split('\n')[0]}</code>
                </div>
              )}
            </div>
          )}

          {result && (
            <div className="space-y-2">
              {result.stdout && (
                <pre className="whitespace-pre-wrap text-[#19C37D]">{result.stdout}</pre>
              )}
              {result.stderr && (
                <pre className="whitespace-pre-wrap text-amber-300">{result.stderr}</pre>
              )}
              {result.error && (
                <pre className="whitespace-pre-wrap text-red-400">{result.error}</pre>
              )}
              {!result.stdout && !result.stderr && !result.error && (
                <div className="text-slate-400 italic">
                  Program finished with no printed output.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (expanded) {
    return (
      <>
        <div className="fixed inset-0 bg-slate-950/75 z-40" onClick={() => setExpanded(false)} />
        {editorBody}
      </>
    );
  }

  return editorBody;
}
