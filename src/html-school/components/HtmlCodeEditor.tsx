import { useEffect, useRef, useState } from 'react';
import { EditorState } from '@codemirror/state';
import { EditorView, lineNumbers } from '@codemirror/view';
import { basicSetup } from 'codemirror';
import { html } from '@codemirror/lang-html';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  Play,
  RotateCcw,
  Copy,
  Check,
  Trash2,
  Maximize2,
  Minimize2,
  Eye,
  BookOpen,
} from 'lucide-react';

interface HtmlCodeEditorProps {
  initialCode: string;
  externalCode?: string | null;
  title?: string;
  explanationText?: string;
  editorHeightClass?: string;
  onCodeChange?: (code: string) => void;
}

export function HtmlCodeEditor({
  initialCode,
  externalCode,
  title = 'index.html',
  explanationText,
  editorHeightClass = 'h-72',
  onCodeChange,
}: HtmlCodeEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [renderedHtml, setRenderedHtml] = useState(initialCode);
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const editorHostRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onCodeChangeRef = useRef(onCodeChange);
  onCodeChangeRef.current = onCodeChange;

  useEffect(() => {
    if (!editorHostRef.current) return;

    const state = EditorState.create({
      doc: initialCode,
      extensions: [
        basicSetup,
        lineNumbers(),
        html(),
        oneDark,
        EditorView.lineWrapping,
        EditorView.theme({
          '&': {
            height: '100%',
            fontSize: '13.5px',
            fontFamily: 'var(--font-mono)',
            backgroundColor: '#0D1B2A',
          },
          '.cm-scroller': {
            overflow: 'auto',
            lineHeight: '1.6',
          },
          '.cm-gutters': {
            backgroundColor: '#0A1522',
            borderRight: '1px solid #1E293B',
            color: '#64748B',
          },
        }),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            const next = update.state.doc.toString();
            setCode(next);
            onCodeChangeRef.current?.(next);
          }
        }),
      ],
    });

    const view = new EditorView({
      state,
      parent: editorHostRef.current,
    });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, []);

  // Sync when lesson changes (initialCode changes)
  useEffect(() => {
    setCode(initialCode);
    setRenderedHtml(initialCode);
    setShowExplanation(false);
    const view = viewRef.current;
    if (view && view.state.doc.toString() !== initialCode) {
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: initialCode },
      });
    }
  }, [initialCode]);

  // Sync when user clicks "Load in Editor" on an example
  useEffect(() => {
    if (externalCode !== undefined && externalCode !== null) {
      setCode(externalCode);
      setRenderedHtml(externalCode);
      const view = viewRef.current;
      if (view && view.state.doc.toString() !== externalCode) {
        view.dispatch({
          changes: { from: 0, to: view.state.doc.length, insert: externalCode },
        });
      }
    }
  }, [externalCode]);

  const handleRun = () => {
    setRenderedHtml(code);
  };

  const handleReset = () => {
    setCode(initialCode);
    setRenderedHtml(initialCode);
    onCodeChange?.(initialCode);
    const view = viewRef.current;
    if (view) {
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: initialCode },
      });
    }
  };

  const handleClear = () => {
    setCode('');
    setRenderedHtml('');
    onCodeChange?.('');
    const view = viewRef.current;
    if (view) {
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: '' },
      });
    }
  };

  const handleCopy = () => {
    void navigator.clipboard?.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const editorContainer = (
    <div
      className={`rounded-xl border border-slate-800 bg-[#0D1B2A] overflow-hidden flex flex-col ${
        expanded ? 'fixed inset-3 sm:inset-6 z-50 shadow-2xl' : ''
      }`}
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 bg-[#10243A] border-b border-slate-800">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-mono text-xs text-slate-200 font-medium truncate">{title}</span>
          <span className="text-xs text-slate-400 hidden sm:inline">·</span>
          <span className="text-xs text-slate-300 hidden sm:inline whitespace-nowrap">
            CodeMirror HTML5
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E34F26] text-white font-semibold text-xs sm:text-sm hover:bg-[#c8411c] transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Run Code</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            title="Reset code to lesson starter"
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Code</span>
          </button>

          <button
            type="button"
            onClick={handleClear}
            title="Clear editor contents"
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Clear Editor</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            title="Copy HTML code"
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#19C37D]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span className="hidden md:inline">{copied ? 'Copied' : 'Copy Code'}</span>
          </button>

          {explanationText && (
            <button
              type="button"
              onClick={() => setShowExplanation((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                showExplanation
                  ? 'bg-[#E34F26] text-white'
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
            aria-label={expanded ? 'Exit full-screen editor' : 'Full-screen editor'}
            title={expanded ? 'Exit full-screen editor' : 'Full-screen editor'}
            className="inline-flex items-center justify-center px-2.5 py-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-medium transition-colors shrink-0 min-h-[36px]"
          >
            {expanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Split Workspace: CodeMirror Editor + Sandboxed Live Preview */}
      <div
        className={`grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-800 ${
          expanded ? 'flex-1 min-h-0' : ''
        }`}
      >
        {/* CodeMirror 6 Mount */}
        <div
          ref={editorHostRef}
          className={`w-full overflow-hidden ${expanded ? 'h-full min-h-[260px]' : editorHeightClass}`}
        />

        {/* Sandboxed Live Preview */}
        <div
          className={`bg-white flex flex-col ${
            expanded ? 'h-full min-h-[260px]' : editorHeightClass
          }`}
        >
          <div className="px-3.5 py-2 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs font-medium text-slate-600 shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-[#E34F26]" />
              Live Preview
            </span>
            <span className="text-[11px] text-slate-400">Sandboxed iframe</span>
          </div>
          <iframe
            title={`Live preview for ${title}`}
            sandbox="allow-scripts"
            srcDoc={renderedHtml}
            className="w-full flex-1 bg-white border-0"
          />
        </div>
      </div>

      {showExplanation && explanationText && (
        <div className="border-t border-slate-800 bg-[#132941] px-4 py-3 text-sm text-slate-200 leading-relaxed">
          <div className="font-semibold text-white mb-1">HTML Walkthrough</div>
          <p>{explanationText}</p>
        </div>
      )}
    </div>
  );

  if (expanded) {
    return (
      <>
        <div className="fixed inset-0 bg-slate-950/75 z-40" onClick={() => setExpanded(false)} />
        {editorContainer}
      </>
    );
  }

  return editorContainer;
}
