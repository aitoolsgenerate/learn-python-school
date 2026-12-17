import { useEffect, useMemo, useRef, useState } from 'react';
import { EditorState } from '@codemirror/state';
import { EditorView, lineNumbers } from '@codemirror/view';
import { basicSetup } from 'codemirror';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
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
  Code2,
  Palette,
  Monitor,
  Tablet,
  Smartphone,
  AlertTriangle,
  Columns2,
} from 'lucide-react';
import { validateCssSyntax } from '../cssGrader';

type EditorTab = 'html' | 'css' | 'preview';
type PreviewViewport = 'desktop' | 'tablet' | 'mobile';

interface CssCodeEditorProps {
  initialHtml: string;
  initialCss: string;
  externalHtml?: string | null;
  externalCss?: string | null;
  defaultTab?: EditorTab;
  title?: string;
  explanationText?: string;
  editorHeightClass?: string;
  onCodeChange?: (htmlCode: string, cssCode: string) => void;
}

function buildCombinedDocument(htmlStr: string, cssStr: string): string {
  const trimmed = htmlStr.trim();
  const styleTag = `<style>\n${cssStr}\n</style>`;
  if (/<!doctype|<html/i.test(trimmed)) {
    if (/<\/head>/i.test(trimmed)) {
      return trimmed.replace(/<\/head>/i, `${styleTag}\n</head>`);
    }
    if (/<body/i.test(trimmed)) {
      return trimmed.replace(/<body/i, `<head>${styleTag}</head><body`);
    }
    return `${styleTag}\n${trimmed}`;
  }
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    ${styleTag}
  </head>
  <body>
    ${htmlStr}
  </body>
</html>`;
}

export function CssCodeEditor({
  initialHtml,
  initialCss,
  externalHtml,
  externalCss,
  defaultTab = 'css',
  title = 'style_lab',
  explanationText,
  editorHeightClass = 'h-72',
  onCodeChange,
}: CssCodeEditorProps) {
  const [htmlCode, setHtmlCode] = useState(initialHtml);
  const [cssCode, setCssCode] = useState(initialCss);
  const [activeTab, setActiveTab] = useState<EditorTab>(defaultTab);
  const [splitPreview, setSplitPreview] = useState(true);
  const [viewport, setViewport] = useState<PreviewViewport>('desktop');
  const [renderedDoc, setRenderedDoc] = useState(() =>
    buildCombinedDocument(initialHtml, initialCss)
  );
  const [cssError, setCssError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const htmlHostRef = useRef<HTMLDivElement>(null);
  const cssHostRef = useRef<HTMLDivElement>(null);
  const htmlViewRef = useRef<EditorView | null>(null);
  const cssViewRef = useRef<EditorView | null>(null);

  const htmlCodeRef = useRef(htmlCode);
  const cssCodeRef = useRef(cssCode);
  htmlCodeRef.current = htmlCode;
  cssCodeRef.current = cssCode;

  const onCodeChangeRef = useRef(onCodeChange);
  onCodeChangeRef.current = onCodeChange;

  const sharedTheme = useMemo(
    () =>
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
    []
  );

  // Mount CodeMirror HTML and CSS instances once
  useEffect(() => {
    if (!htmlHostRef.current || !cssHostRef.current) return;

    const htmlState = EditorState.create({
      doc: initialHtml,
      extensions: [
        basicSetup,
        lineNumbers(),
        html(),
        oneDark,
        EditorView.lineWrapping,
        sharedTheme,
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            const nextHtml = update.state.doc.toString();
            setHtmlCode(nextHtml);
            htmlCodeRef.current = nextHtml;
            onCodeChangeRef.current?.(nextHtml, cssCodeRef.current);
          }
        }),
      ],
    });

    const cssState = EditorState.create({
      doc: initialCss,
      extensions: [
        basicSetup,
        lineNumbers(),
        css(),
        oneDark,
        EditorView.lineWrapping,
        sharedTheme,
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            const nextCss = update.state.doc.toString();
            setCssCode(nextCss);
            cssCodeRef.current = nextCss;
            onCodeChangeRef.current?.(htmlCodeRef.current, nextCss);
          }
        }),
      ],
    });

    const htmlView = new EditorView({ state: htmlState, parent: htmlHostRef.current });
    const cssView = new EditorView({ state: cssState, parent: cssHostRef.current });
    htmlViewRef.current = htmlView;
    cssViewRef.current = cssView;

    return () => {
      htmlView.destroy();
      cssView.destroy();
      htmlViewRef.current = null;
      cssViewRef.current = null;
    };
  }, [sharedTheme]);

  // Reset when lesson/project initialHtml/initialCss changes
  useEffect(() => {
    setHtmlCode(initialHtml);
    setCssCode(initialCss);
    htmlCodeRef.current = initialHtml;
    cssCodeRef.current = initialCss;
    setRenderedDoc(buildCombinedDocument(initialHtml, initialCss));
    setCssError(null);
    setShowExplanation(false);

    const hv = htmlViewRef.current;
    if (hv && hv.state.doc.toString() !== initialHtml) {
      hv.dispatch({ changes: { from: 0, to: hv.state.doc.length, insert: initialHtml } });
    }
    const cv = cssViewRef.current;
    if (cv && cv.state.doc.toString() !== initialCss) {
      cv.dispatch({ changes: { from: 0, to: cv.state.doc.length, insert: initialCss } });
    }
  }, [initialHtml, initialCss]);

  // Sync external snippet injections (e.g. Load Example / Completed Project)
  useEffect(() => {
    if (externalHtml === undefined && externalCss === undefined) return;
    if (externalHtml === null && externalCss === null) return;

    const nextHtml = externalHtml ?? htmlCodeRef.current;
    const nextCss = externalCss ?? cssCodeRef.current;

    if (externalHtml !== undefined && externalHtml !== null) {
      setHtmlCode(externalHtml);
      htmlCodeRef.current = externalHtml;
      const hv = htmlViewRef.current;
      if (hv && hv.state.doc.toString() !== externalHtml) {
        hv.dispatch({ changes: { from: 0, to: hv.state.doc.length, insert: externalHtml } });
      }
    }
    if (externalCss !== undefined && externalCss !== null) {
      setCssCode(externalCss);
      cssCodeRef.current = externalCss;
      const cv = cssViewRef.current;
      if (cv && cv.state.doc.toString() !== externalCss) {
        cv.dispatch({ changes: { from: 0, to: cv.state.doc.length, insert: externalCss } });
      }
    }

    const validation = validateCssSyntax(nextCss);
    setCssError(validation.valid ? null : validation.error || 'Invalid CSS syntax.');
    setRenderedDoc(buildCombinedDocument(nextHtml, nextCss));
    onCodeChangeRef.current?.(nextHtml, nextCss);
  }, [externalHtml, externalCss]);

  const handleRun = () => {
    const validation = validateCssSyntax(cssCode);
    if (!validation.valid) {
      setCssError(validation.error || 'CSS syntax error detected.');
    } else {
      setCssError(null);
    }
    setRenderedDoc(buildCombinedDocument(htmlCode, cssCode));
    if (!splitPreview) {
      setActiveTab('preview');
    }
  };

  const handleReset = () => {
    setHtmlCode(initialHtml);
    setCssCode(initialCss);
    htmlCodeRef.current = initialHtml;
    cssCodeRef.current = initialCss;
    setCssError(null);
    setRenderedDoc(buildCombinedDocument(initialHtml, initialCss));
    onCodeChange?.(initialHtml, initialCss);

    const hv = htmlViewRef.current;
    if (hv) hv.dispatch({ changes: { from: 0, to: hv.state.doc.length, insert: initialHtml } });
    const cv = cssViewRef.current;
    if (cv) cv.dispatch({ changes: { from: 0, to: cv.state.doc.length, insert: initialCss } });
  };

  const handleClear = () => {
    if (activeTab === 'html') {
      setHtmlCode('');
      htmlCodeRef.current = '';
      htmlViewRef.current?.dispatch({
        changes: { from: 0, to: htmlViewRef.current.state.doc.length, insert: '' },
      });
      setRenderedDoc(buildCombinedDocument('', cssCode));
      onCodeChange?.('', cssCode);
    } else {
      setCssCode('');
      cssCodeRef.current = '';
      setCssError(null);
      cssViewRef.current?.dispatch({
        changes: { from: 0, to: cssViewRef.current.state.doc.length, insert: '' },
      });
      setRenderedDoc(buildCombinedDocument(htmlCode, ''));
      onCodeChange?.(htmlCode, '');
    }
  };

  const handleCopy = () => {
    const textToCopy =
      activeTab === 'html'
        ? htmlCode
        : activeTab === 'css'
        ? cssCode
        : `<!-- HTML -->\n${htmlCode}\n\n/* CSS */\n${cssCode}`;
    void navigator.clipboard?.writeText(textToCopy);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const previewWidthClass =
    viewport === 'mobile'
      ? 'w-[375px] max-w-full border-x border-slate-300 shadow-sm'
      : viewport === 'tablet'
      ? 'w-[768px] max-w-full border-x border-slate-300 shadow-sm'
      : 'w-full';

  const showEditorPane = activeTab !== 'preview' || splitPreview;
  const showPreviewPane = activeTab === 'preview' || splitPreview;

  const editorBody = (
    <div
      className={`rounded-xl border border-slate-800 bg-[#0D1B2A] overflow-hidden flex flex-col ${
        expanded ? 'fixed inset-3 sm:inset-6 z-50 shadow-2xl' : ''
      }`}
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 bg-[#10243A] border-b border-slate-800">
        {/* Three Primary Tabs: HTML Editor | CSS Editor | Live Preview */}
        <div
          role="tablist"
          aria-label="HTML and CSS workspace tabs"
          className="flex items-center gap-1 bg-[#0A1522] p-1 rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'html'}
            onClick={() => setActiveTab('html')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'html'
                ? 'bg-[#E34F26] text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>HTML Editor</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'css'}
            onClick={() => setActiveTab('css')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'css'
                ? 'bg-[#1572B6] text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>CSS Editor</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'preview'}
            onClick={() => {
              setRenderedDoc(buildCombinedDocument(htmlCode, cssCode));
              setActiveTab('preview');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'preview'
                ? 'bg-[#19C37D] text-[#0A1522]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Live Preview</span>
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1572B6] text-white font-semibold text-xs sm:text-sm hover:bg-[#115d96] transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Run Code</span>
          </button>

          <button
            type="button"
            onClick={() => setSplitPreview((prev) => !prev)}
            title="Toggle side-by-side Live Preview"
            className={`hidden lg:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
              splitPreview
                ? 'bg-slate-700 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span>Split</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            title="Reset HTML and CSS code"
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Code</span>
          </button>

          <button
            type="button"
            onClick={handleClear}
            title="Clear active editor tab"
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Clear Editor</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            title="Copy active code"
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
                  ? 'bg-[#1572B6] text-white'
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

      {/* CSS Syntax Error Feedback Banner */}
      {cssError && (
        <div
          role="alert"
          className="px-4 py-2.5 bg-red-950/90 border-b border-red-800 text-red-100 text-xs sm:text-sm flex items-center gap-2"
        >
          <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{cssError}</span>
        </div>
      )}

      {/* Workspace Area */}
      <div
        className={`grid ${
          showEditorPane && showPreviewPane ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
        } divide-y lg:divide-y-0 lg:divide-x divide-slate-800 ${
          expanded ? 'flex-1 min-h-0' : ''
        }`}
      >
        {/* CodeMirror Editors (kept mounted so cursor/undo persist across tabs) */}
        <div
          className={`${showEditorPane ? 'flex flex-col' : 'hidden'} ${
            expanded ? 'h-full min-h-[260px]' : editorHeightClass
          }`}
        >
          <div className="px-3.5 py-1.5 bg-[#0A1522] border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-400 shrink-0">
            <span className="font-mono text-slate-300">
              {activeTab === 'html' ? `${title}.html` : `${title}.css`}
            </span>
            <span>CodeMirror 6 · Line Numbers</span>
          </div>
          <div
            ref={htmlHostRef}
            className={`${activeTab === 'html' ? 'flex-1 min-h-0' : 'hidden'} w-full overflow-hidden`}
          />
          <div
            ref={cssHostRef}
            className={`${activeTab !== 'html' ? 'flex-1 min-h-0' : 'hidden'} w-full overflow-hidden`}
          />
        </div>

        {/* Sandboxed Live Preview with Responsive Viewport Controls */}
        <div
          className={`${showPreviewPane ? 'flex flex-col' : 'hidden'} bg-slate-100 ${
            expanded ? 'h-full min-h-[260px]' : editorHeightClass
          }`}
        >
          <div className="px-3.5 py-1.5 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 shrink-0">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Eye className="w-3.5 h-3.5 text-[#1572B6]" />
              Live Preview
            </span>

            {/* Responsive Preview Switcher */}
            <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-md">
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                title="Desktop full width"
                aria-label="Desktop preview width"
                className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                  viewport === 'desktop'
                    ? 'bg-white text-[#10243A] shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Monitor className="w-3 h-3" />
                <span className="hidden sm:inline">Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport('tablet')}
                title="Tablet 768px width"
                aria-label="Tablet preview width"
                className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                  viewport === 'tablet'
                    ? 'bg-white text-[#10243A] shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Tablet className="w-3 h-3" />
                <span className="hidden sm:inline">768px</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                title="Mobile 375px width"
                aria-label="Mobile preview width"
                className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                  viewport === 'mobile'
                    ? 'bg-white text-[#10243A] shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Smartphone className="w-3 h-3" />
                <span className="hidden sm:inline">375px</span>
              </button>
            </div>
          </div>

          <div className="flex-1 min-h-0 flex justify-center overflow-auto bg-slate-200/70">
            <iframe
              title={`Live CSS preview for ${title}`}
              sandbox="allow-scripts"
              srcDoc={renderedDoc}
              className={`${previewWidthClass} h-full bg-white border-0 transition-all duration-200`}
            />
          </div>
        </div>
      </div>

      {showExplanation && explanationText && (
        <div className="border-t border-slate-800 bg-[#132941] px-4 py-3 text-sm text-slate-200 leading-relaxed">
          <div className="font-semibold text-white mb-1">CSS Walkthrough</div>
          <p>{explanationText}</p>
        </div>
      )}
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
