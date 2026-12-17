import { BEGINNER_CSS_LESSONS } from './beginnerCss';
import { INTERMEDIATE_CSS_LESSONS } from './intermediateCss';
import { ADVANCED_CSS_LESSONS } from './advancedCss';
import type { CssLesson, CssLessonLevel } from '../types';

export const ALL_CSS_LESSONS: CssLesson[] = [
  ...BEGINNER_CSS_LESSONS,
  ...INTERMEDIATE_CSS_LESSONS,
  ...ADVANCED_CSS_LESSONS,
].sort((a, b) => a.number - b.number);

export const TOTAL_CSS_LESSONS = ALL_CSS_LESSONS.length;

export const CSS_LESSONS_BY_SLUG: Record<string, CssLesson> = Object.fromEntries(
  ALL_CSS_LESSONS.map((lesson) => [lesson.slug, lesson])
);

export const CSS_LESSON_GROUPS: {
  level: CssLessonLevel;
  title: string;
  description: string;
  lessons: CssLesson[];
}[] = [
  {
    level: 'Beginner',
    title: 'Level 1: CSS Beginner (Chapters 1–19)',
    description:
      'Master CSS syntax, selectors, colors, backgrounds, borders, box model, typography, icons, links, lists, and tables.',
    lessons: ALL_CSS_LESSONS.filter((l) => l.level === 'Beginner'),
  },
  {
    level: 'Intermediate',
    title: 'Level 2: CSS Intermediate (Chapters 20–40)',
    description:
      'Control layout with display, position, overflow, float, combinators, pseudo-classes, gradients, shadows, forms, and specificity.',
    lessons: ALL_CSS_LESSONS.filter((l) => l.level === 'Intermediate'),
  },
  {
    level: 'Advanced',
    title: 'Level 3: CSS Advanced (Chapters 41–55)',
    description:
      'Build responsive interfaces with Flexbox, CSS Grid, media queries, transitions, 2D/3D transforms, animations, CSS variables, and accessibility.',
    lessons: ALL_CSS_LESSONS.filter((l) => l.level === 'Advanced'),
  },
];

export function getCssLessonBySlug(slug?: string): CssLesson | undefined {
  if (!slug) return undefined;
  return CSS_LESSONS_BY_SLUG[slug];
}

export function getAdjacentCssLessons(slug: string): {
  previous?: CssLesson;
  next?: CssLesson;
} {
  const index = ALL_CSS_LESSONS.findIndex((l) => l.slug === slug);
  if (index === -1) return {};
  return {
    previous: index > 0 ? ALL_CSS_LESSONS[index - 1] : undefined,
    next: index < ALL_CSS_LESSONS.length - 1 ? ALL_CSS_LESSONS[index + 1] : undefined,
  };
}
