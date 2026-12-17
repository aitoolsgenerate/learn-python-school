import type { HtmlExercise } from './types';

export interface HtmlExerciseGradeResult {
  passed: boolean;
  message: string;
}

export function gradeHtmlExercise(
  studentCode: string,
  exercise: HtmlExercise
): HtmlExerciseGradeResult {
  const trimmed = studentCode.trim();
  if (!trimmed) {
    return {
      passed: false,
      message: 'Write your HTML code in the editor before submitting.',
    };
  }

  if (exercise.rawMustInclude) {
    for (const req of exercise.rawMustInclude) {
      const regex = new RegExp(req.pattern, 'i');
      if (!regex.test(studentCode)) {
        return {
          passed: false,
          message: req.message,
        };
      }
    }
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(studentCode, 'text/html');

  for (const check of exercise.checks) {
    const matches = doc.querySelectorAll(check.selector);
    const minCount = check.minCount ?? 1;
    if (matches.length < minCount) {
      return {
        passed: false,
        message: check.message,
      };
    }

    if (check.attr) {
      const el = matches[0];
      const attrVal = el.getAttribute(check.attr.name);
      if (attrVal === null) {
        return {
          passed: false,
          message: check.message,
        };
      }
      if (check.attr.nonEmpty && !attrVal.trim()) {
        return {
          passed: false,
          message: check.message,
        };
      }
      if (
        check.attr.value !== undefined &&
        attrVal.trim().toLowerCase() !== check.attr.value.toLowerCase()
      ) {
        return {
          passed: false,
          message: check.message,
        };
      }
    }

    if (check.textIncludes) {
      const combinedText = Array.from(matches)
        .map((m) => (m.textContent || '').toLowerCase())
        .join(' ');
      if (!combinedText.includes(check.textIncludes.toLowerCase())) {
        return {
          passed: false,
          message: check.message,
        };
      }
    }
  }

  return {
    passed: true,
    message: 'All HTML structure and DOM checks passed.',
  };
}
