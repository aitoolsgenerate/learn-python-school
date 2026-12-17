import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, User as UserIcon, LayoutDashboard } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useAuthProgress } from '../context/AuthProgressContext';

const MAIN_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'Tutorials', to: '/tutorials' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Contact', to: '/contact' },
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

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuthProgress();
  const location = useLocation();

  return (
    <header className="no-print sticky top-0 z-40 bg-white border-b border-slate-200">
      {/* Main Header Row */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <BrandLogo />

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {MAIN_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                  isActive
                    ? 'text-[#0878E8] border-[#0878E8] font-semibold'
                    : 'border-transparent hover:text-[#10243A] hover:border-slate-300'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Action Zone */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#0878E8] transition-colors whitespace-nowrap shrink-0"
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Link>
          {user ? (
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#10243A] text-white text-sm font-medium hover:bg-[#193554] transition-colors whitespace-nowrap shrink-0"
            >
              <UserIcon className="w-4 h-4" />
              <span className="max-w-[140px] truncate">
                {user.displayName || user.email?.split('@')[0] || 'Student'}
              </span>
            </Link>
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/login"
                className="px-3.5 py-2 text-sm font-medium text-[#10243A] hover:text-[#0878E8] transition-colors whitespace-nowrap shrink-0"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-lg bg-[#0878E8] text-white text-sm font-semibold hover:bg-[#0663C2] transition-colors whitespace-nowrap shrink-0"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#10243A] hover:bg-slate-100 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Blue Python Topic Navigation Bar */}
      <div className="bg-[#0878E8] text-white border-t border-[#0663C2]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Python programming topics"
            className="flex items-center gap-1 overflow-x-auto py-1.5 no-scrollbar"
          >
            {PYTHON_TOPIC_BAR.map((topic) => {
              const isCurrent = location.pathname === topic.to;
              return (
                <Link
                  key={topic.label}
                  to={topic.to}
                  className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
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

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1">
          {MAIN_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-[#0878E8]/10 text-[#0878E8] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/dashboard"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive
                  ? 'bg-[#0878E8]/10 text-[#0878E8] font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            Student Dashboard
          </NavLink>
          <div className="pt-3 mt-3 border-t border-slate-200 flex items-center gap-3">
            {user ? (
              <Link
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-lg bg-[#10243A] text-white text-sm font-semibold"
              >
                Account ({user.displayName || user.email?.split('@')[0] || 'Student'})
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center px-4 py-2.5 rounded-lg border border-slate-300 text-[#10243A] text-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center px-4 py-2.5 rounded-lg bg-[#0878E8] text-white text-sm font-semibold"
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
