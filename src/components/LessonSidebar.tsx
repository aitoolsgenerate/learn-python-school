import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, CheckCircle2, Circle, ExternalLink } from 'lucide-react';
import { LESSON_GROUPS, TOTAL_CORE_LESSONS } from '../data/lessons';
import { useAuthProgress } from '../context/AuthProgressContext';

export function LessonSidebar({ currentSlug }: { currentSlug?: string }) {
  const [query, setQuery] = useState('');
  const { progress } = useAuthProgress();

  const completedSet = useMemo(
    () => new Set(progress.completedLessons),
    [progress.completedLessons]
  );

  const completedCount = progress.completedLessons.filter((slug) =>
    LESSON_GROUPS.some((g) => g.lessons.some((l) => l.slug === slug))
  ).length;
  const percent = Math.round((completedCount / TOTAL_CORE_LESSONS) * 100);

  const normalizedQuery = query.trim().toLowerCase();

  return (
    <aside
      aria-label="Course chapters and learning progress"
      className="bg-white border border-slate-200 rounded-xl p-5 space-y-5 lg:sticky lg:top-32"
    >
      {/* Learning Progress Summary */}
      <div className="space-y-2.5 pb-4 border-b border-slate-200">
        <div className="flex items-center justify-between text-sm">
          <span className="font-display font-semibold text-[#10243A]">Course Progress</span>
          <span className="font-semibold text-[#0878E8] tabular-nums">
            {completedCount}/{TOTAL_CORE_LESSONS} ({percent}%)
          </span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-[#19C37D] transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
        <Link
          to="/dashboard"
          className="inline-block text-xs font-medium text-[#0878E8] hover:underline"
        >
          View full student dashboard →
        </Link>
      </div>

      {/* Search Lessons */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 27 Python chapters..."
          aria-label="Search Python lessons"
          className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 bg-[#F4F6FA] text-[#10243A] placeholder:text-slate-400 focus:outline-none focus:border-[#0878E8] focus:bg-white transition-colors"
        />
      </div>

      {/* Chapter List */}
      <nav aria-label="Python course chapters" className="space-y-5 max-h-[65vh] overflow-y-auto pr-1">
        {LESSON_GROUPS.map((group) => {
          const matching = group.lessons.filter(
            (l) =>
              !normalizedQuery ||
              l.title.toLowerCase().includes(normalizedQuery) ||
              String(l.number).includes(normalizedQuery) ||
              l.topicCategory.toLowerCase().includes(normalizedQuery)
          );
          if (matching.length === 0) return null;

          return (
            <div key={group.level} className="space-y-1.5">
              <h3 className="text-xs font-semibold text-slate-500 px-2 pb-1">
                {group.title}
              </h3>
              <ul className="space-y-0.5">
                {matching.map((lesson) => {
                  const isActive = currentSlug === lesson.slug;
                  const isDone = completedSet.has(lesson.slug);
                  return (
                    <li key={lesson.slug}>
                      <Link
                        to={`/lessons/${lesson.slug}`}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-sm transition-colors ${
                          isActive
                            ? 'bg-[#0878E8] text-white font-semibold'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className={`text-xs tabular-nums shrink-0 ${
                              isActive ? 'text-white/80' : 'text-slate-400'
                            }`}
                          >
                            {String(lesson.number).padStart(2, '0')}.
                          </span>
                          <span className="truncate">{lesson.title}</span>
                        </span>
                        {isDone ? (
                          <CheckCircle2
                            aria-label="Completed"
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-white' : 'text-[#19C37D]'
                            }`}
                          />
                        ) : (
                          <Circle
                            aria-hidden="true"
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isActive ? 'text-white/40' : 'text-slate-300'
                            }`}
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}

        {/* Chapter 28: External Resources */}
        {(!normalizedQuery || 'datacamp external learning resources'.includes(normalizedQuery)) && (
          <div className="space-y-1.5 pt-2 border-t border-slate-200">
            <h3 className="text-xs font-semibold text-slate-500 px-2 pb-1">
              Additional Section
            </h3>
            <Link
              to="/resources/datacamp"
              aria-current={currentSlug === 'datacamp' ? 'page' : undefined}
              className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-sm transition-colors ${
                currentSlug === 'datacamp'
                  ? 'bg-[#0878E8] text-white font-semibold'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span className="flex items-center gap-2 min-w-0">
                <span
                  className={`text-xs tabular-nums shrink-0 ${
                    currentSlug === 'datacamp' ? 'text-white/80' : 'text-slate-400'
                  }`}
                >
                  28.
                </span>
                <span className="truncate">DataCamp Resources</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" />
            </Link>
          </div>
        )}
      </nav>
    </aside>
  );
}
