import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, CheckCircle2, Circle, FolderKanban, ChevronDown, ChevronUp } from 'lucide-react';
import { CSS_LESSON_GROUPS, TOTAL_CSS_LESSONS } from '../data';
import { CSS_PROJECTS } from '../data/cssProjects';

export function CssSidebar({
  currentSlug,
  currentProjectSlug,
  completedLessons,
  completedProjects = [],
}: {
  currentSlug?: string;
  currentProjectSlug?: string;
  completedLessons: string[];
  completedProjects?: string[];
}) {
  const [query, setQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const completedLessonSet = useMemo(() => new Set(completedLessons), [completedLessons]);
  const completedProjectSet = useMemo(() => new Set(completedProjects), [completedProjects]);
  const completedCount = completedLessons.length;
  const percent = Math.round((completedCount / TOTAL_CSS_LESSONS) * 100);
  const normalizedQuery = query.trim().toLowerCase();

  const matchingProjects = useMemo(
    () =>
      CSS_PROJECTS.filter(
        (p) =>
          !normalizedQuery ||
          p.title.toLowerCase().includes(normalizedQuery) ||
          String(p.number).includes(normalizedQuery) ||
          'project'.includes(normalizedQuery)
      ),
    [normalizedQuery]
  );

  return (
    <aside
      aria-label="CSS chapters, projects, and learning progress"
      className="bg-white border border-slate-200 rounded-xl p-5 space-y-5 lg:sticky lg:top-32"
    >
      {/* Learning Progress Summary */}
      <div className="space-y-2.5 pb-4 border-b border-slate-200">
        <div className="flex items-center justify-between text-sm">
          <span className="font-display font-semibold text-[#10243A]">CSS Progress</span>
          <span className="font-semibold text-[#1572B6] tabular-nums">
            {completedCount}/{TOTAL_CSS_LESSONS} ({percent}%)
          </span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-[#19C37D] transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="flex items-center justify-between gap-2 text-xs">
          <Link to="/tutorials" className="font-medium text-[#1572B6] hover:underline">
            All 55 chapters →
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-1 font-semibold text-[#10243A] px-2.5 py-1 rounded border border-slate-200 bg-[#F4F6FA]"
          >
            <span>{mobileOpen ? 'Hide Chapters' : 'Show Chapters'}</span>
            {mobileOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <div className={`${mobileOpen ? 'block' : 'hidden'} lg:block space-y-5`}>
        {/* Search Lessons */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 55 chapters & projects..."
            aria-label="Search CSS lessons and projects"
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 bg-[#F4F6FA] text-[#10243A] placeholder:text-slate-400 focus:outline-none focus:border-[#1572B6] focus:bg-white transition-colors"
          />
        </div>

        {/* Chapter & Project List */}
        <nav
          aria-label="CSS course chapters and projects"
          className="space-y-5 max-h-[65vh] overflow-y-auto pr-1"
        >
          {CSS_LESSON_GROUPS.map((group) => {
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
                    const isDone = completedLessonSet.has(lesson.slug);
                    return (
                      <li key={lesson.slug}>
                        <Link
                          to={`/lessons/${lesson.slug}`}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-sm transition-colors ${
                            isActive
                              ? 'bg-[#1572B6] text-white font-semibold'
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

          {matchingProjects.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-slate-200">
              <h3 className="text-xs font-semibold text-slate-500 px-2 pb-1 flex items-center gap-1.5">
                <FolderKanban className="w-3.5 h-3.5 text-[#1572B6]" />
                <span>CSS Projects (10 Hands-On Labs)</span>
              </h3>
              <ul className="space-y-0.5">
                {matchingProjects.map((project) => {
                  const isActive = currentProjectSlug === project.slug;
                  const isDone = completedProjectSet.has(project.slug);
                  return (
                    <li key={project.slug}>
                      <Link
                        to={`/projects/${project.slug}`}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-sm transition-colors ${
                          isActive
                            ? 'bg-[#10243A] text-white font-semibold'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className={`text-xs tabular-nums shrink-0 ${
                              isActive ? 'text-white/80' : 'text-slate-400'
                            }`}
                          >
                            P{String(project.number).padStart(2, '0')}.
                          </span>
                          <span className="truncate">{project.title}</span>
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
          )}
        </nav>
      </div>
    </aside>
  );
}
