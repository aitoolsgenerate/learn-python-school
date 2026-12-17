import { BEGINNER_LESSONS } from './beginner';
import { INTERMEDIATE_LESSONS } from './intermediate';
import { ADVANCED_LESSONS } from './advanced';
import type { Lesson, LessonLevel } from '../../types/curriculum';

export const ALL_LESSONS: Lesson[] = [
  ...BEGINNER_LESSONS,
  ...INTERMEDIATE_LESSONS,
  ...ADVANCED_LESSONS,
];

export const LESSONS_BY_SLUG: Record<string, Lesson> = Object.fromEntries(
  ALL_LESSONS.map((lesson) => [lesson.slug, lesson])
);

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS_BY_SLUG[slug];
}

export function getAdjacentLessons(slug: string): {
  prev: Lesson | null;
  next: Lesson | null;
} {
  const index = ALL_LESSONS.findIndex((l) => l.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? ALL_LESSONS[index - 1] : null,
    next: index < ALL_LESSONS.length - 1 ? ALL_LESSONS[index + 1] : null,
  };
}

export const LESSON_GROUPS: { level: LessonLevel; title: string; lessons: Lesson[] }[] = [
  { level: 'Beginner', title: 'Beginner Python Lessons', lessons: BEGINNER_LESSONS },
  { level: 'Intermediate', title: 'Intermediate Python Lessons', lessons: INTERMEDIATE_LESSONS },
  { level: 'Advanced', title: 'Advanced Python Lessons', lessons: ADVANCED_LESSONS },
];

export const TOTAL_CORE_LESSONS = ALL_LESSONS.length; // 27
