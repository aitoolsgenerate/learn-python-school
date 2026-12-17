import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle, Search } from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { LessonSidebar } from '../components/LessonSidebar';
import { ALL_LESSONS } from '../data/lessons';
import { useAuthProgress } from '../context/AuthProgressContext';
import { usePageMeta } from '../utils/seo';
import type { LessonLevel } from '../types/curriculum';

type FilterLevel = 'All' | LessonLevel;

export function TutorialsPage() {
  usePageMeta(
    'Python Tutorials – All 27 Chapters – Learn Python School',
    'Browse all 27 interactive Python programming tutorials from Hello World and Data Types to Decorators and CSV Parsing.'
  );

  const [filter, setFilter] = useState<FilterLevel>('All');
  const [search, setSearch] = useState('');
  const { progress } = useAuthProgress();
  const completedSet = useMemo(() => new Set(progress.completedLessons), [progress.completedLessons]);

  const filtered = ALL_LESSONS.filter((lesson) => {
    const matchesLevel = filter === 'All' || lesson.level === filter;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      lesson.title.toLowerCase().includes(q) ||
      lesson.topicCategory.toLowerCase().includes(q) ||
      lesson.introduction.toLowerCase().includes(q);
    return matchesLevel && matchesQuery;
  });

  return (
    <div className="pb-16">
      <AdPlaceholder />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <main className="lg:col-span-9 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
              <div className="space-y-2">
                <h1 className="font-display text-3xl font-bold text-[#10243A]">
                  Python Tutorials Directory
                </h1>
                <p className="text-slate-600 text-sm sm:text-base">
                  Every chapter includes clear explanations, runnable examples, an interactive
                  in-browser Python editor, 2 tested coding exercises, and a 3-question quiz.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F4F6FA] rounded-lg border border-slate-200">
                  {(['All', 'Beginner', 'Intermediate', 'Advanced'] as FilterLevel[]).map(
                    (tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setFilter(tab)}
                        className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                          filter === tab
                            ? 'bg-white text-[#10243A] shadow-sm font-semibold'
                            : 'text-slate-600 hover:text-[#10243A]'
                        }`}
                      >
                        {tab}
                      </button>
                    )
                  )}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Filter by topic..."
                    aria-label="Filter tutorials"
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 bg-[#F4F6FA] text-sm focus:outline-none focus:border-[#0878E8] focus:bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((lesson) => {
                const done = completedSet.has(lesson.slug);
                return (
                  <Link
                    key={lesson.slug}
                    to={`/lessons/${lesson.slug}`}
                    className="bg-white border border-slate-200 rounded-xl p-5 hover:border-[#0878E8] transition-colors flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span>
                          Chapter {String(lesson.number).padStart(2, '0')} · {lesson.level} ·{' '}
                          {lesson.estimatedMinutes} min
                        </span>
                        {done ? (
                          <span className="inline-flex items-center gap-1 text-[#118A56] font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Done
                          </span>
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-slate-300" />
                        )}
                      </div>
                      <h2 className="font-display text-lg font-bold text-[#10243A]">
                        {lesson.title}
                      </h2>
                      <p className="text-sm text-slate-600 line-clamp-2">{lesson.introduction}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0878E8]">
                      Start Chapter <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                );
              })}

              {/* Chapter 28 External Resource Card */}
              {(filter === 'All' || filter === 'External Resource') && (
                <Link
                  to="/resources/datacamp"
                  className="bg-white border border-slate-200 rounded-xl p-5 hover:border-[#0878E8] transition-colors flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="text-xs text-slate-500">
                      Chapter 28 · External Learning Resource
                    </div>
                    <h2 className="font-display text-lg font-bold text-[#10243A]">
                      DataCamp – External Learning Resources
                    </h2>
                    <p className="text-sm text-slate-600">
                      Curated external Python and data science track links for learners continuing
                      beyond our 27 chapters.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0878E8]">
                    View External Resource <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              )}
            </div>
          </main>

          <div className="lg:col-span-3">
            <LessonSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
