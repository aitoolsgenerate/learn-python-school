import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  User as UserIcon,
  LayoutDashboard,
  ChevronDown,
  Code2,
  FileCode2,
  Palette,
  BookOpen,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useAuthProgress } from '../context/AuthProgressContext';

const MAIN_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Contact', to: '/contact' },
];

// Add future schools here and set available: true when their pages are published.
// Keeping destinations in one list makes the menu easy to expand with JavaScript,
// PHP, and other learning tracks without lengthening the main navigation.
const LEARNING_SCHOOLS = [
  {
    label: 'Learn Python School',
    description: 'Learn Python programming step by step.',
    icon: Code2,
    to: '/',
    available: true,
  },
  {
    label: 'Learn HTML School',
    description: 'Learn HTML and build web pages.',
    icon: FileCode2,
    to: '/learn-html-school',
    available: false,
  },
  {
    label: 'Learn CSS School',
    description: 'Style websites with modern CSS.',
    icon: Palette,
    to: '/learn-css-school',
    available: false,
  },
];

const PYTHON_TOPIC_BAR = [
  { label: 'Python', to: '/tutorials' },
  { label: 'Python Basics', to: '/lessons/hello-world' },
  { label: 'Data Types', to: '/lessons/variables-and-types' },
  { label: 'Conditions', to: '/lessons/conditions' },
  { label: 'Loops', to: '/lessons/loops' },
  { label: 'Functions', to: '/lessons/functions' },
  { label: 'OOP', to: '/lessons/classes-and-objects' },
  { label: 'Advanced Python', to: '/lessons/sets' },
];

function SchoolMenuItems({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {LEARNING_SCHOOLS.map((school) => {
        const Icon = school.icon;
        return school.available ? (
          <Link
            key={school.label}
            to={school.to}
            onClick={onNavigate}
            className="flex items-start gap-3 rounded-xl px-3 py-3 hover:bg-slate-50 transition-colors"
          >
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0878E8]/10 text-[#0878E8]">
              <Icon className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-[#10243A]">{school.label}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                {school.description}
              </span>
            </span>
            <span className="text-xs font-semibold text-[#19A66A]">Open</span>
          </Link>
        ) : (
          <div
            key={school.label}
            aria-disabled="true"
            title="This school page has not been published in this project yet."
            className="flex items-start gap-3 rounded-xl px-3 py-3 opacity-65 cursor-not-allowed"
          >
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
              <Icon className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-[#10243A]">{school.label}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                {school.description}
              </span>
            </span>
            <span className="text-[11px] font-semibold text-slate-500">Coming soon</span>
          </div>
        );
      })}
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
    </>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [schoolsOpen, setSchoolsOpen] = useState(false);
  const [mobileSchoolsOpen, setMobileSchoolsOpen] = useState(false);
  const { user } = useAuthProgress();
  const location = useLocation();

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Short desktop navigation with one expandable Learning Schools menu */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 text-sm font-medium text-slate-600 lg:flex"
        >
          {MAIN_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `shrink-0 whitespace-nowrap border-b-2 py-1 transition-colors ${
                  isActive
                    ? 'border-[#0878E8] font-semibold text-[#0878E8]'
                    : 'border-transparent hover:border-slate-300 hover:text-[#10243A]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setSchoolsOpen(true)}
            onMouseLeave={() => setSchoolsOpen(false)}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={schoolsOpen}
              onClick={() => setSchoolsOpen((open) => !open)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setSchoolsOpen(false);
              }}
              className={`inline-flex items-center gap-1 whitespace-nowrap border-b-2 py-1 transition-colors ${
                schoolsOpen || location.pathname.startsWith('/learn-')
                  ? 'border-[#0878E8] font-semibold text-[#0878E8]'
                  : 'border-transparent hover:border-slate-300 hover:text-[#10243A]'
              }`}
            >
              Learning Schools
              <ChevronDown className={`h-4 w-4 transition-transform ${schoolsOpen ? 'rotate-180' : ''}`} />
            </button>

            {schoolsOpen && (
              <div
                role="menu"
                aria-label="Choose your learning school"
                className="absolute right-0 top-full z-50 mt-3 w-[340px] rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"
              >
                <div className="px-3 pb-2 pt-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Choose Your Learning School
                  </p>
                </div>
                <SchoolMenuItems onNavigate={() => setSchoolsOpen(false)} />
              </div>
            )}
          </div>
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 whitespace-nowrap px-2.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:text-[#0878E8]"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link>
          {user ? (
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#10243A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#193554]"
            >
              <UserIcon className="h-4 w-4" />
              <span className="max-w-[140px] truncate">
                {user.displayName || user.email?.split('@')[0] || 'Student'}
              </span>
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="whitespace-nowrap px-2.5 py-2 text-sm font-medium text-[#10243A] transition-colors hover:text-[#0878E8]"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="whitespace-nowrap rounded-lg bg-[#0878E8] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0663C2]"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#10243A] transition-colors hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Existing Python topic navigation is preserved */}
      <div className="border-t border-[#0663C2] bg-[#0878E8] text-white">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Python programming topics"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto py-1.5"
          >
            {PYTHON_TOPIC_BAR.map((topic) => {
              const isCurrent = location.pathname === topic.to;
              return (
                <Link
                  key={topic.label}
                  to={topic.to}
                  className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    isCurrent
                      ? 'bg-[#10243A] text-white'
                      : 'text-white/95 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {topic.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile navigation and expandable school submenu */}
      {mobileOpen && (
        <div className="space-y-1 border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          {MAIN_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isActive
                    ? 'bg-[#0878E8]/10 font-semibold text-[#0878E8]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <button
            type="button"
            onClick={() => setMobileSchoolsOpen((open) => !open)}
            aria-expanded={mobileSchoolsOpen}
            className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-[#10243A] hover:bg-slate-50"
          >
            Learning Schools
            <ChevronDown className={`h-4 w-4 transition-transform ${mobileSchoolsOpen ? 'rotate-180' : ''}`} />
          </button>
          {mobileSchoolsOpen && (
            <div className="ml-2 rounded-xl border border-slate-200 p-2">
              <SchoolMenuItems
                onNavigate={() => {
                  setMobileOpen(false);
                  setMobileSchoolsOpen(false);
                }}
              />
            </div>
          )}

          <Link
            to="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Student Dashboard
          </Link>

          <div className="mt-3 flex items-center gap-3 border-t border-slate-200 pt-3">
            {user ? (
              <Link
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="w-full rounded-lg bg-[#10243A] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Account ({user.displayName || user.email?.split('@')[0] || 'Student'})
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-medium text-[#10243A]"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-lg bg-[#0878E8] px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
