import React from 'react';

const PYTHON_KEYWORDS = new Set([
  'False',
  'None',
  'True',
  'and',
  'as',
  'assert',
  'async',
  'await',
  'break',
  'class',
  'continue',
  'def',
  'del',
  'elif',
  'else',
  'except',
  'finally',
  'for',
  'from',
  'global',
  'if',
  'import',
  'in',
  'is',
  'lambda',
  'nonlocal',
  'not',
  'or',
  'pass',
  'raise',
  'return',
  'try',
  'while',
  'with',
  'yield',
]);

const PYTHON_BUILTINS = new Set([
  'print',
  'len',
  'range',
  'int',
  'float',
  'str',
  'bool',
  'list',
  'dict',
  'set',
  'tuple',
  'type',
  'isinstance',
  'input',
  'open',
  'map',
  'filter',
  'reduce',
  'sum',
  'min',
  'max',
  'abs',
  'round',
  'sorted',
  'enumerate',
  'zip',
  'dir',
  'hasattr',
  'getattr',
  'repr',
  'id',
  'super',
  'self',
  'cls',
]);

interface Token {
  type: 'comment' | 'string' | 'keyword' | 'builtin' | 'number' | 'decorator' | 'plain';
  text: string;
}

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    // Comment
    if (line[i] === '#') {
      tokens.push({ type: 'comment', text: line.slice(i) });
      break;
    }

    // Decorator
    if (line[i] === '@' && (i === 0 || /\s/.test(line[i - 1]))) {
      let j = i + 1;
      while (j < line.length && /[A-Za-z0-9_.]/.test(line[j])) j++;
      tokens.push({ type: 'decorator', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Strings (single/double/f-strings)
    if (
      line[i] === '"' ||
      line[i] === "'" ||
      ((line[i] === 'f' || line[i] === 'r') &&
        (line[i + 1] === '"' || line[i + 1] === "'"))
    ) {
      let start = i;
      if (line[i] === 'f' || line[i] === 'r') {
        i++;
      }
      const quote = line[i];
      const triple = line.slice(i, i + 3) === quote.repeat(3);
      i += triple ? 3 : 1;
      while (i < line.length) {
        if (line[i] === '\\') {
          i += 2;
          continue;
        }
        if (triple) {
          if (line.slice(i, i + 3) === quote.repeat(3)) {
            i += 3;
            break;
          }
          i++;
        } else {
          if (line[i] === quote) {
            i++;
            break;
          }
          i++;
        }
      }
      tokens.push({ type: 'string', text: line.slice(start, i) });
      continue;
    }

    // Numbers
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[0-9._]/.test(line[j])) j++;
      tokens.push({ type: 'number', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifiers / keywords
    if (/[A-Za-z_]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (PYTHON_KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', text: word });
      } else if (PYTHON_BUILTINS.has(word)) {
        tokens.push({ type: 'builtin', text: word });
      } else {
        tokens.push({ type: 'plain', text: word });
      }
      i = j;
      continue;
    }

    // Other punctuation / whitespace
    let j = i + 1;
    while (
      j < line.length &&
      !/[#@"'0-9A-Za-z_]/.test(line[j])
    ) {
      j++;
    }
    tokens.push({ type: 'plain', text: line.slice(i, j) });
    i = j;
  }

  return tokens;
}

const TOKEN_CLASSES: Record<Token['type'], string> = {
  comment: 'text-slate-400 italic',
  string: 'text-[#19C37D]',
  keyword: 'text-[#60A5FA] font-medium',
  builtin: 'text-[#FBBF24]',
  number: 'text-[#FB923C]',
  decorator: 'text-[#C084FC]',
  plain: 'text-slate-100',
};

export function HighlightedPythonLines({ code }: { code: string }) {
  const lines = code.split('\n');
  return (
    <>
      {lines.map((line, idx) => {
        const tokens = tokenizeLine(line);
        return (
          <div key={idx} className="leading-6 min-h-[24px] whitespace-pre">
            {tokens.length === 0 ? (
              ' '
            ) : (
              tokens.map((tok, tIdx) => (
                <span key={tIdx} className={TOKEN_CLASSES[tok.type]}>
                  {tok.text}
                </span>
              ))
            )}
          </div>
        );
      })}
    </>
  );
}

export function CodeSnippetBlock({
  code,
  title,
  onTryInEditor,
}: {
  code: string;
  title?: string;
  onTryInEditor?: (code: string) => void;
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    void navigator.clipboard?.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#0D1B2A] text-slate-100">
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#10243A] border-b border-slate-800">
        <span className="text-xs font-mono text-slate-300 truncate">
          {title || 'example.py'}
        </span>
        <div className="flex items-center gap-2 shrink-0">
          {onTryInEditor && (
            <button
              type="button"
              onClick={() => onTryInEditor(code)}
              className="px-2.5 py-1 rounded text-xs font-medium bg-[#0878E8] text-white hover:bg-[#0663C2] transition-colors whitespace-nowrap"
            >
              Load in Editor
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="px-2.5 py-1 rounded text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors whitespace-nowrap"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
      <div className="p-4 overflow-x-auto font-mono text-[13px] leading-6">
        <HighlightedPythonLines code={code} />
      </div>
    </div>
  );
}
