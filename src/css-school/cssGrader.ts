import type { CssExercise } from './types';

export interface ParsedCssRule {
  selector: string;
  declarations: Record<string, string[]>;
  atRule?: string;
}

export interface CssSyntaxValidation {
  valid: boolean;
  error?: string;
}

export function validateCssSyntax(css: string): CssSyntaxValidation {
  const cleaned = css.replace(/\/\*[\s\S]*?\*\//g, '');
  let depth = 0;
  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth < 0) {
        return { valid: false, error: 'Unexpected closing "}" brace in CSS.' };
      }
    }
  }
  if (depth > 0) {
    return { valid: false, error: 'Unclosed "{" brace in CSS. Add a matching "}".' };
  }
  return { valid: true };
}

function normalizeCssValue(val: string): string {
  return val
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/\s*,\s*/g, ', ');
}

function normalizeSelector(sel: string): string {
  return sel.trim().replace(/\s+/g, ' ').replace(/\s*>\s*/g, ' > ').replace(/\s*\+\s*/g, ' + ').replace(/\s*~\s*/g, ' ~ ');
}

function parseDeclarations(block: string): Record<string, string[]> {
  const decls: Record<string, string[]> = {};
  const statements = block.split(';');
  for (const stmt of statements) {
    const colonIdx = stmt.indexOf(':');
    if (colonIdx === -1) continue;
    const prop = stmt.slice(0, colonIdx).trim().toLowerCase();
    const val = normalizeCssValue(stmt.slice(colonIdx + 1));
    if (!prop || !val) continue;
    if (!decls[prop]) decls[prop] = [];
    decls[prop].push(val);
  }
  return decls;
}

export function parseCssRules(css: string): ParsedCssRule[] {
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const rules: ParsedCssRule[] = [];
  let idx = 0;
  const len = stripped.length;

  function readBlock(startIdx: number): { body: string; nextIdx: number } {
    let depth = 1;
    let i = startIdx;
    while (i < len && depth > 0) {
      if (stripped[i] === '{') depth++;
      else if (stripped[i] === '}') depth--;
      i++;
    }
    return { body: stripped.slice(startIdx, i - 1), nextIdx: i };
  }

  function parseSection(text: string, currentAtRule?: string) {
    let pos = 0;
    while (pos < text.length) {
      const openIdx = text.indexOf('{', pos);
      if (openIdx === -1) break;
      const header = text.slice(pos, openIdx).trim();
      let depth = 1;
      let cursor = openIdx + 1;
      while (cursor < text.length && depth > 0) {
        if (text[cursor] === '{') depth++;
        else if (text[cursor] === '}') depth--;
        cursor++;
      }
      const body = text.slice(openIdx + 1, cursor - 1);
      pos = cursor;

      if (!header) continue;
      if (header.startsWith('@')) {
        if (header.toLowerCase().startsWith('@keyframes')) {
          rules.push({
            selector: '@keyframes',
            declarations: { name: [header.slice(10).trim().toLowerCase()] },
            atRule: header.toLowerCase(),
          });
        } else {
          parseSection(body, header.toLowerCase());
        }
      } else {
        const declarations = parseDeclarations(body);
        for (const singleSel of header.split(',')) {
          const normSel = normalizeSelector(singleSel);
          if (normSel) {
            rules.push({
              selector: normSel,
              declarations,
              atRule: currentAtRule,
            });
          }
        }
      }
    }
  }

  while (idx < len) {
    const openIdx = stripped.indexOf('{', idx);
    if (openIdx === -1) break;
    const header = stripped.slice(idx, openIdx).trim();
    const { body, nextIdx } = readBlock(openIdx + 1);
    idx = nextIdx;
    if (!header) continue;
    if (header.startsWith('@')) {
      if (header.toLowerCase().startsWith('@keyframes')) {
        rules.push({
          selector: '@keyframes',
          declarations: { name: [header.slice(10).trim().toLowerCase()] },
          atRule: header.toLowerCase(),
        });
      } else {
        parseSection(body, header.toLowerCase());
      }
    } else {
      const declarations = parseDeclarations(body);
      for (const singleSel of header.split(',')) {
        const normSel = normalizeSelector(singleSel);
        if (normSel) {
          rules.push({ selector: normSel, declarations });
        }
      }
    }
  }

  return rules;
}

export interface CssExerciseGradeResult {
  passed: boolean;
  message: string;
}

const COLOR_ALIASES: Record<string, string[]> = {
  red: ['red', '#f00', '#ff0000', 'rgb(255, 0, 0)'],
  blue: ['blue', '#00f', '#0000ff', 'rgb(0, 0, 255)'],
  green: ['green', '#008000', 'rgb(0, 128, 0)'],
  white: ['white', '#fff', '#ffffff', 'rgb(255, 255, 255)'],
  black: ['black', '#000', '#000000', 'rgb(0, 0, 0)'],
};

function valueMatchesAccepted(actualValue: string, accepted: string): boolean {
  const normActual = normalizeCssValue(actualValue);
  const normAccepted = normalizeCssValue(accepted);
  if (normActual === normAccepted || normActual.includes(normAccepted)) {
    return true;
  }
  const aliases = COLOR_ALIASES[normAccepted];
  if (aliases) {
    return aliases.some((a) => normActual === a || normActual.includes(a));
  }
  return false;
}

export function gradeCssExercise(
  studentCss: string,
  exercise: CssExercise
): CssExerciseGradeResult {
  if (!studentCss.trim()) {
    return {
      passed: false,
      message: 'Write your CSS rules in the CSS Editor before submitting.',
    };
  }

  const syntax = validateCssSyntax(studentCss);
  if (!syntax.valid) {
    return {
      passed: false,
      message: syntax.error || 'Fix CSS syntax errors before submitting.',
    };
  }

  if (exercise.rawMustInclude) {
    for (const req of exercise.rawMustInclude) {
      const regex = new RegExp(req.pattern, 'i');
      if (!regex.test(studentCss)) {
        return {
          passed: false,
          message: req.message,
        };
      }
    }
  }

  const parsedRules = parseCssRules(studentCss);

  for (const check of exercise.checks) {
    const targetSel = normalizeSelector(check.selector).toLowerCase();
    const matchingRules = parsedRules.filter((r) => {
      const ruleSel = r.selector.toLowerCase();
      if (targetSel === '@media') {
        return Boolean(r.atRule && r.atRule.startsWith('@media'));
      }
      if (targetSel === '*') {
        return ruleSel === '*';
      }
      return ruleSel === targetSel || ruleSel.includes(targetSel);
    });

    if (matchingRules.length === 0) {
      return {
        passed: false,
        message: check.message,
      };
    }

    const prop = check.property.toLowerCase();
    const allValues = matchingRules.flatMap((r) => r.declarations[prop] || []);
    if (allValues.length === 0) {
      return {
        passed: false,
        message: check.message,
      };
    }

    if (check.acceptedValues && check.acceptedValues.length > 0) {
      const matched = allValues.some((actual) =>
        check.acceptedValues!.some((expected) => valueMatchesAccepted(actual, expected))
      );
      if (!matched) {
        return {
          passed: false,
          message: check.message,
        };
      }
    }

    if (check.valuePattern) {
      const re = new RegExp(check.valuePattern, 'i');
      const matched = allValues.some((actual) => re.test(actual));
      if (!matched) {
        return {
          passed: false,
          message: check.message,
        };
      }
    }
  }

  return {
    passed: true,
    message: 'All CSS syntax and style rule checks passed.',
  };
}
