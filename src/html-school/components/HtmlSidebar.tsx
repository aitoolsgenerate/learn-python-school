import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, CheckCircle2, Circle } from 'lucide-react';
import { HTML_LESSON_GROUPS, TOTAL_HTML_LESSONS } from '../data';

export function HtmlSidebar({
  currentSlug,
  completedLessons,
}: {
  currentSlug?: string;
  completedLessons: string[];
}) {
  const [query, setQuery] = useState('');

  const completedSet = useMemo(() => new Set(completedLessons), [completedLessons]);
  const completedCount = completedLessons.length;
  const percent = Math.round((completedCount / TOTAL_HTML_LESSONS) * 100);
  const normalizedQuery = query.trim().toLowerCase();

  return (
    <aside
      aria-label="HTML chapters and learning progress"
      className="bg-white border border-slate-200 rounded-xl p-5 space-y-5 lg:sticky lg:top-32"
    >
      {/* Learning Progress Summary */}
      <div className="space-y-2.5 pb-4 border-b border-slate-200">
        <div className="flex items-center justify-between text-sm">
          <span className="font-display font-semibold text-[#10243A]">HTML Progress</span>
          <span className="font-semibold text-[#E34F26] tabular-nums">
            {completedCount}/{TOTAL_HTML_LESSONS} ({percent}%)
          </span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-[#19C37D] transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
        <Link
          to="/tutorials"
          className="inline-block text-xs font-medium text-[#E34F26] hover:underline"
        >
          Browse all 48 HTML chapters →
        </Link>
      </div>

      {/* Search Lessons */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 48 HTML chapters..."
          aria-label="Search HTML lessons"
          className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 bg-[#F4F6FA] text-[#10243A] placeholder:text-slate-400 focus:outline-none focus:border-[#E34F26] focus:bg-white transition-colors"
        />
      </div>

      {/* Chapter List */}
      <nav aria-label="HTML course chapters" className="space-y-5 max-h-[65vh] overflow-y-auto pr-1">
        {HTML_LESSON_GROUPS.map((group) => {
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
                            ? 'bg-[#E34F26] text-white font-semibold'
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
      </nav>
    </aside>
  );
}
