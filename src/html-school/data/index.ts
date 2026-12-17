import { BEGINNER_HTML_LESSONS } from './beginnerHtml';
import { INTERMEDIATE_HTML_LESSONS } from './intermediateHtml';
import { ADVANCED_HTML_LESSONS } from './advancedHtml';
import type { HtmlLesson, HtmlLessonLevel } from '../types';

export const ALL_HTML_LESSONS: HtmlLesson[] = [
  ...BEGINNER_HTML_LESSONS,
  ...INTERMEDIATE_HTML_LESSONS,
  ...ADVANCED_HTML_LESSONS,
];

export const TOTAL_HTML_LESSONS = ALL_HTML_LESSONS.length;

export const HTML_LESSONS_BY_SLUG: Record<string, HtmlLesson> = Object.fromEntries(
  ALL_HTML_LESSONS.map((lesson) => [lesson.slug, lesson])
);

export const HTML_LESSON_GROUPS: {
  level: HtmlLessonLevel;
  title: string;
  rangeLabel: string;
  description: string;
  lessons: HtmlLesson[];
}[] = [
  {
    level: 'Beginner',
    title: 'Beginner HTML (1–16)',
    rangeLabel: 'Chapters 1–16',
    description:
      'Start from your first HTML5 document and master headings, paragraphs, links, images, lists, tables, classes, IDs, and comments.',
    lessons: BEGINNER_HTML_LESSONS,
  },
  {
    level: 'Intermediate',
    title: 'Intermediate HTML (17–31)',
    rangeLabel: 'Chapters 17–31',
    description:
      'Build interactive forms, accessible navigation bars, native audio and video players, iframes, and responsive layouts.',
    lessons: INTERMEDIATE_HTML_LESSONS,
  },
  {
    level: 'Advanced',
    title: 'Advanced HTML (32–48)',
    rangeLabel: 'Chapters 32–48',
    description:
      'Master HTML5 Canvas, SVG vectors, Geolocation, Drag and Drop, Web Storage, Web Workers, accessibility, SEO, validation, and best practices.',
    lessons: ADVANCED_HTML_LESSONS,
  },
];

export function getHtmlLessonBySlug(slug: string): HtmlLesson | undefined {
  return HTML_LESSONS_BY_SLUG[slug];
}

export function getAdjacentHtmlLessons(slug: string): {
  prev: HtmlLesson | null;
  next: HtmlLesson | null;
} {
  const index = ALL_HTML_LESSONS.findIndex((l) => l.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? ALL_HTML_LESSONS[index - 1] : null,
    next: index < ALL_HTML_LESSONS.length - 1 ? ALL_HTML_LESSONS[index + 1] : null,
  };
}
