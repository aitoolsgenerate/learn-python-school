import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Code2, FileCode2, Palette, BookOpen } from 'lucide-react';

export type SchoolKey = 'python' | 'html' | 'css';

interface LearningSchoolItem {
  key: SchoolKey;
  label: string;
  description: string;
  href: string;
  icon: typeof Code2;
  iconClasses: string;
  actionColor: string;
}

export const LEARNING_SCHOOLS: LearningSchoolItem[] = [
  {
    key: 'python',
    label: 'Learn Python School',
    description: 'Learn Python programming step by step (27 chapters).',
    href: './',
    icon: Code2,
    iconClasses: 'bg-[#0878E8]/10 text-[#0878E8]',
    actionColor: 'text-[#0878E8]',
  },
  {
    key: 'html',
    label: 'Learn HTML School',
    description: 'Learn HTML5 and build web pages (48 chapters).',
    href: './learn-html-school.html',
    icon: FileCode2,
    iconClasses: 'bg-[#E34F26]/10 text-[#E34F26]',
    actionColor: 'text-[#E34F26]',
  },
  {
    key: 'css',
    label: 'Learn CSS School',
    description: 'Style websites with CSS3, Flexbox & Grid (55 chapters).',
    href: './learn-css-school.html',
    icon: Palette,
    iconClasses: 'bg-[#1572B6]/10 text-[#1572B6]',
    actionColor: 'text-[#1572B6]',
  },
];

export function SchoolMenuItems({
  currentSchool,
  onNavigate,
  showPythonLinks = false,
}: {
  currentSchool: SchoolKey;
  onNavigate?: () => void;
  showPythonLinks?: boolean;
}) {
  return (
    <>
      {LEARNING_SCHOOLS.map((school) => {
        const Icon = school.icon;
        const isCurrent = school.key === currentSchool;

        const inner = (
          <>
            <span
              className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${school.iconClasses}`}
            >
              <Icon className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-[#10243A]">{school.label}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                {school.description}
              </span>
            </span>
            <span
              className={`text-xs font-semibold shrink-0 ${
                isCurrent ? 'text-[#118A56]' : school.actionColor
              }`}
            >
              {isCurrent ? 'Current' : 'Open'}
            </span>
          </>
        );

        if (isCurrent) {
          return (
            <Link
              key={school.key}
              to="/"
              onClick={onNavigate}
              className="flex items-start gap-3 rounded-xl px-3 py-3 bg-slate-50 hover:bg-slate-100/80 transition-colors"
            >
              {inner}
            </Link>
          );
        }

        return (
          <a
            key={school.key}
            href={school.href}
            onClick={onNavigate}
            className="flex items-start gap-3 rounded-xl px-3 py-3 hover:bg-slate-50 transition-colors"
          >
            {inner}
          </a>
        );
      })}

      {showPythonLinks && (
        <div className="mt-2 border-t border-slate-100 pt-2">
          <Link
            to="/courses"
            onClick={onNavigate}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0878E8]"
          >
            <BookOpen className="h-4 w-4" />
            Python Courses
          </Link>
          <Link
            to="/tutorials"
            onClick={onNavigate}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0878E8]"
          >
            <Code2 className="h-4 w-4" />
            Python Tutorials
          </Link>
        </div>
      )}
    </>
  );
}

export function LearningSchoolsDropdown({
  currentSchool,
  accentColor = '#0878E8',
  showPythonLinks = false,
}: {
  currentSchool: SchoolKey;
  accentColor?: string;
  showPythonLinks?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpen(false);
        }}
        style={open ? { color: accentColor, borderColor: accentColor } : undefined}
        className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
          open ? 'font-semibold' : 'border-transparent hover:border-slate-300 hover:text-[#10243A]'
        }`}
      >
        Learning Schools
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 w-[350px] pt-2">
          <div
            role="menu"
            aria-label="Choose your learning school"
            className="rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"
          >
            <div className="px-3 pb-2 pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Choose Your Learning School
              </p>
            </div>
            <SchoolMenuItems
              currentSchool={currentSchool}
              onNavigate={() => setOpen(false)}
              showPythonLinks={showPythonLinks}
            />
          </div>
        </div>
      )}
    </div>
  );
}
