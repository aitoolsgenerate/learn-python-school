import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, BookOpen } from 'lucide-react';
import { LESSON_GROUPS } from '../data/lessons';
import { useAuthProgress } from '../context/AuthProgressContext';
import { usePageMeta } from '../utils/seo';

const TRACK_DESCRIPTIONS: Record<string, string> = {
  Beginner:
    'Start from scratch with zero prior coding background. Learn printing, variables, lists, operators, string handling, conditions, loops, functions, and object-oriented classes.',
  Intermediate:
    'Transition into real-world Python workflows: key-value dictionaries, modular code, file I/O, memory-efficient generators, comprehensions, lambdas, flexible arguments, regex, and error handling.',
  Advanced:
    'Master idiomatic Python internals and functional tools: set algebra, JSON serialization, partial functions, runtime introspection, lexical closures, decorators, map/filter/reduce, and CSV parsing.',
};

export function CoursesPage() {
  usePageMeta(
    'Python Courses – Structured Tracks – Learn Python School',
    'Explore Beginner, Intermediate, and Advanced Python courses at Learn Python School with interactive progress tracking.'
  );

  const { progress } = useAuthProgress();
  const completedSet = new Set(progress.completedLessons);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="max-w-3xl space-y-3">
        <div className="text-sm font-semibold text-[#0878E8]">Curriculum Tracks</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#10243A]">
          Complete Python Courses
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Three progressive courses spanning 27 interactive lessons, 54 test-verified coding
          exercises, and 81 knowledge quiz questions—all runnable directly in your browser.
        </p>
      </div>

      <div className="space-y-8">
        {LESSON_GROUPS.map((group) => {
          const doneCount = group.lessons.filter((l) => completedSet.has(l.slug)).length;
          const pct = Math.round((doneCount / group.lessons.length) * 100);
          return (
            <section
              key={group.level}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="text-xs font-semibold text-[#0878E8] tabular-nums">
                    {group.level} Track · {group.lessons.length} Chapters · {doneCount} Completed (
                    {pct}%)
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#10243A]">{group.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {TRACK_DESCRIPTIONS[group.level]}
                  </p>
                </div>

                <Link
                  to={`/lessons/${group.lessons[0].slug}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0878E8] text-white text-sm font-semibold hover:bg-[#0663C2] transition-colors whitespace-nowrap shrink-0 self-start lg:self-center"
                >
                  <span>Start {group.level} Course</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {group.lessons.map((lesson) => {
                  const done = completedSet.has(lesson.slug);
                  return (
                    <Link
                      key={lesson.slug}
                      to={`/lessons/${lesson.slug}`}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-[#0878E8] hover:bg-[#0878E8]/[0.03] transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <BookOpen className="w-4 h-4 text-[#0878E8] shrink-0" />
                        <span className="text-sm font-medium text-[#10243A] truncate">
                          {lesson.number}. {lesson.title}
                        </span>
                      </div>
                      {done && <CheckCircle2 className="w-4 h-4 text-[#19C37D] shrink-0" />}
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
