import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  HashRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  Download,
  Eye,
  FolderKanban,
  Layers,
  LayoutDashboard,
  Lock,
  Menu,
  Palette,
  Play,
  Printer,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { CssBrandLogo, Css3ShieldIcon } from './components/CssBrandLogo';
import { CssCodeEditor } from './components/CssCodeEditor';
import { CssExercisesAndQuiz } from './components/CssExercisesAndQuiz';
import { CssSidebar } from './components/CssSidebar';
import {
  ALL_CSS_LESSONS,
  CSS_LESSON_GROUPS,
  TOTAL_CSS_LESSONS,
  getAdjacentCssLessons,
  getCssLessonBySlug,
} from './data';
import { CSS_PROJECTS, getCssProjectBySlug } from './data/cssProjects';
import type { CssLessonLevel, CssProgressState } from './types';

const STORAGE_KEY = 'lhs_css_progress_v1';
const CERT_STORAGE_KEY = 'lhs_css_certificate_v1';

interface CssCertificateRecord {
  certificateId: string;
  studentName: string;
  courseName: string;
  completionDate: string;
  lessonsCompleted: number;
  projectsCompleted: number;
}

const DEFAULT_PROGRESS: CssProgressState = {
  completedLessons: [],
  recentLessons: [],
  solvedExercises: {},
  quizScores: {},
  completedProjects: [],
  studentName: '',
};

function loadCssProgress(): CssProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<CssProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      recentLessons: Array.isArray(parsed.recentLessons) ? parsed.recentLessons : [],
      solvedExercises:
        parsed.solvedExercises && typeof parsed.solvedExercises === 'object'
          ? parsed.solvedExercises
          : {},
      quizScores:
        parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      completedProjects: Array.isArray(parsed.completedProjects) ? parsed.completedProjects : [],
      studentName: typeof parsed.studentName === 'string' ? parsed.studentName : '',
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function saveCssProgress(state: CssProgressState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or sandbox restrictions
  }
}

function loadCssCertificate(): CssCertificateRecord | null {
  try {
    const raw = window.localStorage.getItem(CERT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CssCertificateRecord>;
    if (parsed.certificateId && parsed.studentName && parsed.completionDate) {
      return {
        certificateId: parsed.certificateId,
        studentName: parsed.studentName,
        courseName: parsed.courseName || 'Complete CSS3 Styling & Modern Layout Curriculum',
        completionDate: parsed.completionDate,
        lessonsCompleted: Number(parsed.lessonsCompleted) || TOTAL_CSS_LESSONS,
        projectsCompleted: Number(parsed.projectsCompleted) || 0,
      };
    }
    return null;
  } catch {
    return null;
  }
}

function saveCssCertificate(cert: CssCertificateRecord) {
  try {
    window.localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(cert));
  } catch {
    // Ignore storage errors
  }
}

const CSS_TOPIC_BAR = [
  { label: 'CSS3', to: '/tutorials' },
  { label: 'CSS Basics', to: '/lessons/introduction-to-css' },
  { label: 'Box Model', to: '/lessons/css-box-model' },
  { label: 'Colors & Backgrounds', to: '/lessons/css-colors' },
  { label: 'Flexbox', to: '/lessons/css-flexbox' },
  { label: 'CSS Grid', to: '/lessons/css-grid' },
  { label: 'Responsive Design', to: '/lessons/responsive-web-design' },
  { label: 'Animations & Transforms', to: '/lessons/css-animations' },
];

const DEMO_HTML_CODE = `<div class="hero-card">
  <div class="eyebrow">CSS3 Interactive Studio</div>
  <h2>Style Modern Interfaces Step by Step</h2>
  <p>Edit the HTML or CSS tabs and watch live styling update inside the preview panel.</p>
  <div class="metrics">
    <div><strong>55</strong><span>Lessons</span></div>
    <div><strong>10</strong><span>Projects</span></div>
    <div><strong>110</strong><span>Exercises</span></div>
  </div>
</div>`;

const DEMO_CSS_CODE = `body {
  margin: 0;
  padding: 20px;
  font-family: Arial, sans-serif;
  background-color: #f4f6fa;
}

.hero-card {
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-top: 4px solid #1572b6;
  border-radius: 12px;
  padding: 22px;
  color: #10243a;
}

.eyebrow {
  font-size: 12px;
  font-weight: 700;
  color: #1572b6;
  margin-bottom: 6px;
}

.hero-card h2 {
  margin: 0 0 8px;
  font-size: 20px;
}

.hero-card p {
  margin: 0 0 16px;
  font-size: 14px;
  color: #475569;
  line-height: 1.5;
}

.metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.metrics div {
  background-color: #f4f6fa;
  padding: 10px;
  border-radius: 8px;
  text-align: center;
}

.metrics strong {
  display: block;
  font-size: 18px;
  color: #1572b6;
}

.metrics span {
  font-size: 12px;
  color: #475569;
}`;

const POPULAR_CSS_SLUGS = [
  'introduction-to-css',
  'css-box-model',
  'css-display',
  'css-position',
  'css-flexbox',
  'css-grid',
  'css-media-queries',
  'css-animations',
];

function CssAdBanner() {
  return (
    <div className="no-print max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-4">
      <div
        role="region"
        aria-label="Advertisement placeholder"
        className="w-full min-h-[76px] sm:min-h-[90px] rounded-xl border border-dashed border-slate-300 bg-white/80 flex flex-col sm:flex-row items-center justify-between gap-2 px-6 py-3 text-slate-500"
      >
        <span className="text-xs font-medium tracking-wide text-slate-400">
          Advertisement Space
        </span>
        <span className="text-xs text-slate-500 text-center">
          Responsive Educational Sponsor Slot (728 × 90 Desktop / 320 × 50 Mobile)
        </span>
        <span className="text-xs text-slate-400 hidden md:inline">No external ad scripts loaded</span>
      </div>
    </div>
  );
}

function CssCodeSnippetBlock({
  code,
  title = 'styles.css',
  onTryInEditor,
}: {
  code: string;
  title?: string;
  onTryInEditor?: (code: string) => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    void navigator.clipboard?.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0D1B2A] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#10243A] border-b border-slate-800">
        <span className="font-mono text-xs text-slate-200">{title}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-medium transition-colors whitespace-nowrap"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#19C37D]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          {onTryInEditor && (
            <button
              type="button"
              onClick={() => onTryInEditor(code)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#1572B6] text-white hover:bg-[#0f5c96] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Try in Editor</span>
            </button>
          )}
        </div>
      </div>
      <pre className="p-4 overflow-x-auto font-mono text-xs sm:text-[13.5px] leading-relaxed text-slate-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function CssHeader({ completedCount }: { completedCount: number }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="no-print sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <CssBrandLogo onClick={() => navigate('/')} />

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Learn CSS School navigation"
          className="hidden lg:flex items-center gap-3 xl:gap-5 text-xs xl:text-sm font-medium text-slate-600"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                isActive
                  ? 'text-[#1572B6] border-[#1572B6] font-semibold'
                  : 'border-transparent hover:text-[#10243A] hover:border-slate-300'
              }`
            }
          >
            Home
          </NavLink>

          <a
            href="./"
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[#0878E8] hover:border-[#0878E8] transition-colors"
          >
            Learn Python School
          </a>

          <a
            href="./learn-html-school.html"
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-[#E34F26] hover:border-[#E34F26] transition-colors"
          >
            Learn HTML School
          </a>

          <NavLink
            to="/tutorials"
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                isActive
                  ? 'text-[#1572B6] border-[#1572B6] font-semibold'
                  : 'border-transparent hover:text-[#10243A] hover:border-slate-300'
              }`
            }
          >
            CSS Tutorials
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                isActive
                  ? 'text-[#1572B6] border-[#1572B6] font-semibold'
                  : 'border-transparent hover:text-[#10243A] hover:border-slate-300'
              }`
            }
          >
            CSS Projects
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                isActive
                  ? 'text-[#1572B6] border-[#1572B6] font-semibold'
                  : 'border-transparent hover:text-[#10243A] hover:border-slate-300'
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/certificates"
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                isActive
                  ? 'text-[#1572B6] border-[#1572B6] font-semibold'
                  : 'border-transparent hover:text-[#10243A] hover:border-slate-300'
              }`
            }
          >
            Certificates
          </NavLink>
        </nav>

        {/* Action Zone */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <span className="text-xs font-semibold text-slate-600 tabular-nums whitespace-nowrap">
            Progress: {completedCount}/{TOTAL_CSS_LESSONS}
          </span>
          <Link
            to="/lessons/introduction-to-css"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1572B6] text-white text-xs xl:text-sm font-semibold hover:bg-[#0f5c96] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Start CSS3</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Toggle */}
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

      {/* CSS Blue Topic Navigation Bar */}
      <div className="bg-[#1572B6] text-white border-t border-[#0f5c96]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="CSS3 styling topics"
            className="flex items-center gap-1 overflow-x-auto py-1.5 no-scrollbar"
          >
            {CSS_TOPIC_BAR.map((topic) => {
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

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1">
          <NavLink
            to="/"
            end
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#1572B6]/10 text-[#1572B6] font-semibold' : 'text-slate-700'
              }`
            }
          >
            Home (Learn CSS School)
          </NavLink>
          <a
            href="./"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#0878E8] hover:bg-slate-50"
          >
            Learn Python School
          </a>
          <a
            href="./learn-html-school.html"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#E34F26] hover:bg-slate-50"
          >
            Learn HTML School
          </a>
          <NavLink
            to="/tutorials"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#1572B6]/10 text-[#1572B6] font-semibold' : 'text-slate-700'
              }`
            }
          >
            CSS Tutorials (55 Chapters)
          </NavLink>
          <NavLink
            to="/projects"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#1572B6]/10 text-[#1572B6] font-semibold' : 'text-slate-700'
              }`
            }
          >
            CSS Projects (10 Labs)
          </NavLink>
          <NavLink
            to="/dashboard"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#1572B6]/10 text-[#1572B6] font-semibold' : 'text-slate-700'
              }`
            }
          >
            Student Dashboard
          </NavLink>
          <NavLink
            to="/certificates"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#1572B6]/10 text-[#1572B6] font-semibold' : 'text-slate-700'
              }`
            }
          >
            Certificates
          </NavLink>
        </div>
      )}
    </header>
  );
}

function CssHomePage({ progress }: { progress: CssProgressState }) {
  const popularLessons = ALL_CSS_LESSONS.filter((l) => POPULAR_CSS_SLUGS.includes(l.slug));
  const beginnerPreview = CSS_LESSON_GROUPS[0].lessons.slice(0, 10);
  const featuredProjects = CSS_PROJECTS.slice(0, 4);
  const completedCount = progress.completedLessons.length;
  const percent = Math.round((completedCount / TOTAL_CSS_LESSONS) * 100);

  return (
    <div className="space-y-16 pb-8">
      <CssAdBanner />

      {/* Hero Section */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1572B6]">
              <Css3ShieldIcon size={20} />
              <span>CSS3 Curriculum · Beginner to Advanced</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#10243A] tracking-tight leading-[1.12] [text-wrap:balance]">
              Learn CSS Step by Step – Design, Style, and Build Modern Websites
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Master selectors, the CSS Box Model, Flexbox, CSS Grid, responsive media queries,
              animations, and CSS variables across 55 structured chapters and 10 hands-on projects.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/lessons/introduction-to-css"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#1572B6] text-white font-semibold text-sm sm:text-base hover:bg-[#0f5c96] transition-colors whitespace-nowrap"
              >
                <span>Start Learning CSS</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/tutorials"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 bg-white text-[#10243A] font-semibold text-sm sm:text-base hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <span>Explore 55 Lessons</span>
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-slate-300 bg-[#F4F6FA] text-[#10243A] font-semibold text-sm sm:text-base hover:bg-slate-200/70 transition-colors whitespace-nowrap"
              >
                <span>10 CSS Projects</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-200 max-w-xl">
              <div>
                <div className="font-display text-2xl font-bold text-[#10243A] tabular-nums">55</div>
                <div className="text-xs text-slate-500">CSS3 Chapters</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#10243A] tabular-nums">110</div>
                <div className="text-xs text-slate-500">Style Exercises</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#10243A] tabular-nums">10</div>
                <div className="text-xs text-slate-500">UI Projects</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#19C37D] tabular-nums">
                  {percent}%
                </div>
                <div className="text-xs text-slate-500">
                  Progress ({completedCount}/55)
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-xl bg-[#10243A] text-white p-7 space-y-5 border border-slate-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Css3ShieldIcon size={36} />
                  <div>
                    <div className="font-display font-bold text-lg">CSS3 Interactive Studio</div>
                    <div className="text-xs text-slate-300">HTML + CSS Tabs &amp; Live Viewports</div>
                  </div>
                </div>
              </div>
              <pre className="rounded-lg bg-[#0D1B2A] border border-slate-800 p-4 font-mono text-xs leading-6 text-slate-200 overflow-x-auto">
                <code>{`:root {
  --css-blue: #1572B6;
  --navy: #10243A;
}

.layout {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}`}</code>
              </pre>
              <div className="grid grid-cols-2 gap-3 text-xs text-slate-300">
                <div className="rounded-lg bg-white/5 px-3 py-2.5">
                  <div className="font-semibold text-white">Rule Grader</div>
                  <div>Instant CSS property checks</div>
                </div>
                <div className="rounded-lg bg-white/5 px-3 py-2.5">
                  <div className="font-semibold text-white">Viewport Toggle</div>
                  <div>Desktop · 768px · 375px</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Interactive CSS3 Playground */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10243A]">
            Try Live HTML + CSS Right Now
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Switch between <strong>HTML Editor</strong>, <strong>CSS Editor</strong>, and{' '}
            <strong>Live Preview</strong>, or keep split view open and test Mobile/Tablet widths.
          </p>
        </div>

        <CssCodeEditor
          initialHtml={DEMO_HTML_CODE}
          initialCss={DEMO_CSS_CODE}
          defaultTab="css"
          title="live_css_studio"
          explanationText="The .metrics container uses display: grid with repeat(3, 1fr) and gap: 10px to align the 3 stat tiles evenly beneath the CSS Blue accent border."
          editorHeightClass="h-64"
        />
      </section>

      {/* Structured CSS Learning Tracks */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10243A]">
              Structured CSS Learning Tracks
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Progress from your first color rule to responsive CSS Grid, transforms, and custom
              properties.
            </p>
          </div>
          <Link
            to="/tutorials"
            className="text-sm font-semibold text-[#1572B6] hover:underline whitespace-nowrap"
          >
            View all 55 chapters →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CSS_LESSON_GROUPS.map((group) => (
            <div
              key={group.level}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#1572B6]">
                  {group.level} Track · {group.lessons.length} Chapters
                </div>
                <h3 className="font-display text-xl font-bold text-[#10243A]">{group.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{group.description}</p>
              </div>
              <Link
                to={`/lessons/${group.lessons[0].slug}`}
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#F4F6FA] hover:bg-[#1572B6] text-[#10243A] hover:text-white text-sm font-semibold transition-colors"
              >
                <span>Start {group.level} Track</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Beginner Roadmap Preview */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10243A]">
              Beginner CSS Roadmap
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Your first 10 essential CSS chapters covering syntax, selectors, colors, borders, and
              padding.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {beginnerPreview.map((lesson) => (
              <Link
                key={lesson.slug}
                to={`/lessons/${lesson.slug}`}
                className="group border border-slate-200 rounded-xl p-4 hover:border-[#1572B6] hover:bg-[#1572B6]/[0.03] transition-colors space-y-1.5"
              >
                <div className="text-xs font-semibold text-[#1572B6] tabular-nums">
                  Step {String(lesson.number).padStart(2, '0')}
                </div>
                <div className="font-display font-semibold text-sm text-[#10243A] group-hover:text-[#1572B6]">
                  {lesson.title}
                </div>
                <div className="text-xs text-slate-500">
                  {lesson.topicCategory} · {lesson.estimatedMinutes} min
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured CSS Projects */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10243A]">
              Build Real CSS Projects
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Apply your styling skills across 10 guided UI projects with starter code and live
              previews.
            </p>
          </div>
          <Link
            to="/projects"
            className="text-sm font-semibold text-[#1572B6] hover:underline whitespace-nowrap"
          >
            Open all 10 CSS projects →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              className="bg-white border border-slate-200 rounded-xl p-5 hover:border-[#1572B6] transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#1572B6]">
                  Project {String(project.number).padStart(2, '0')} · {project.difficulty}
                </div>
                <h3 className="font-display font-bold text-base text-[#10243A]">{project.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>
              </div>
              <div className="text-xs font-semibold text-[#1572B6] inline-flex items-center gap-1">
                <span>Build Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular CSS Lessons */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10243A]">
              Popular CSS Lessons
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Core chapters students practice most while mastering modern CSS layout and design.
            </p>
          </div>
          <Link
            to="/tutorials"
            className="text-sm font-semibold text-[#1572B6] hover:underline whitespace-nowrap"
          >
            Browse full syllabus →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularLessons.map((lesson) => (
            <Link
              key={lesson.slug}
              to={`/lessons/${lesson.slug}`}
              className="bg-white border border-slate-200 rounded-xl p-5 hover:border-[#1572B6] transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-500">
                  Chapter {lesson.number} · {lesson.level}
                </div>
                <h3 className="font-display font-bold text-base text-[#10243A]">{lesson.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                  {lesson.introduction}
                </p>
              </div>
              <div className="text-xs font-semibold text-[#1572B6] inline-flex items-center gap-1">
                <span>Open Chapter</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Learn CSS School */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10243A]">
              Why Learn CSS School?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Built for hands-on visual learning with real CSS syntax checking, responsive previews,
              and companion courses in Python and HTML5.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl bg-[#F4F6FA] space-y-2.5">
              <Palette className="w-6 h-6 text-[#1572B6]" />
              <h3 className="font-display font-bold text-base text-[#10243A]">
                Live CSS3 Rule Validation
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Practice 110 coding exercises checked automatically against parsed selectors,
                declarations, and media queries.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F4F6FA] space-y-2.5">
              <Eye className="w-6 h-6 text-[#1572B6]" />
              <h3 className="font-display font-bold text-base text-[#10243A]">
                Multi-Viewport Preview
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Inspect your HTML and CSS side-by-side across Desktop, 768px Tablet, and 375px
                Mobile screens instantly.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F4F6FA] space-y-2.5">
              <Award className="w-6 h-6 text-[#1572B6]" />
              <h3 className="font-display font-bold text-base text-[#10243A]">
                Projects &amp; Completion Certificate
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Complete all 55 chapters and 10 UI projects, track quiz scores in your Dashboard, and
                generate a printable CSS Certificate.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              Want to practice HTML markup or Python programming alongside CSS?
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="./learn-html-school.html"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E34F26] text-white text-xs sm:text-sm font-semibold hover:bg-[#c8411c] transition-colors whitespace-nowrap"
              >
                <span>Open Learn HTML School</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="./"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0878E8] text-white text-xs sm:text-sm font-semibold hover:bg-[#0663C2] transition-colors whitespace-nowrap"
              >
                <span>Open Learn Python School</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function CssTutorialsPage({ progress }: { progress: CssProgressState }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<'All' | CssLessonLevel>('All');

  const completedSet = useMemo(() => new Set(progress.completedLessons), [progress.completedLessons]);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return (
    <div>
      <CssAdBanner />
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-sm font-semibold text-[#1572B6]">Complete CSS3 Syllabus</div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#10243A]">
              All 55 CSS Tutorials (Beginner to Advanced)
            </h1>
            <p className="text-slate-600 text-sm sm:text-base">
              Search or filter every CSS chapter below. Each chapter includes live HTML/CSS code
              examples, interactive previews, 2 graded exercises, and a 3-question quiz.
            </p>
          </div>

          <div className="text-sm font-semibold text-[#10243A] bg-white border border-slate-200 rounded-xl px-4 py-3 tabular-nums">
            Completed: {progress.completedLessons.length} / {TOTAL_CSS_LESSONS} Chapters (
            {Math.round((progress.completedLessons.length / TOTAL_CSS_LESSONS) * 100)}%)
          </div>
        </div>

        {/* Search & Level Filter Bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search CSS chapters by title, number, or topic (e.g. Flexbox, Grid, Box Model)..."
              aria-label="Filter CSS chapters"
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-200 bg-[#F4F6FA] text-[#10243A] focus:outline-none focus:border-[#1572B6] focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  levelFilter === lvl
                    ? 'bg-[#1572B6] text-white'
                    : 'bg-[#F4F6FA] text-slate-700 hover:bg-slate-200'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Grouped Chapter Grid */}
        <div className="space-y-10">
          {CSS_LESSON_GROUPS.map((group) => {
            if (levelFilter !== 'All' && group.level !== levelFilter) return null;
            const lessons = group.lessons.filter(
              (l) =>
                !normalizedQuery ||
                l.title.toLowerCase().includes(normalizedQuery) ||
                l.introduction.toLowerCase().includes(normalizedQuery) ||
                l.topicCategory.toLowerCase().includes(normalizedQuery) ||
                String(l.number) === normalizedQuery
            );
            if (lessons.length === 0) return null;

            return (
              <section key={group.level} className="space-y-4">
                <div className="border-b border-slate-200 pb-3">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#10243A]">
                    {group.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">{group.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {lessons.map((lesson) => {
                    const isDone = completedSet.has(lesson.slug);
                    const solvedCount = (progress.solvedExercises[lesson.slug] || []).length;
                    const quiz = progress.quizScores[lesson.slug];

                    return (
                      <Link
                        key={lesson.slug}
                        to={`/lessons/${lesson.slug}`}
                        className="bg-white border border-slate-200 rounded-xl p-5 hover:border-[#1572B6] transition-colors flex flex-col justify-between space-y-4"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#1572B6] tabular-nums">
                              Chapter {lesson.number} · {lesson.topicCategory}
                            </span>
                            {isDone ? (
                              <CheckCircle2
                                aria-label="Completed"
                                className="w-4 h-4 text-[#19C37D] shrink-0"
                              />
                            ) : (
                              <Circle aria-hidden="true" className="w-4 h-4 text-slate-300 shrink-0" />
                            )}
                          </div>
                          <h3 className="font-display font-bold text-base text-[#10243A]">
                            {lesson.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                            {lesson.introduction}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                          <span>{lesson.estimatedMinutes} min</span>
                          <span>
                            Ex: {solvedCount}/{lesson.exercises.length}
                            {quiz ? ` · Quiz: ${quiz.score}/${quiz.total}` : ''}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function CssLessonPage({
  progress,
  onToggleComplete,
  onVisitLesson,
  onExerciseSolved,
  onQuizSubmitted,
}: {
  progress: CssProgressState;
  onToggleComplete: (slug: string, forceValue?: boolean) => void;
  onVisitLesson: (slug: string) => void;
  onExerciseSolved: (lessonSlug: string, exerciseId: string) => void;
  onQuizSubmitted: (lessonSlug: string, score: number, total: number) => void;
}) {
  const { slug } = useParams<{ slug: string }>();
  const lesson = getCssLessonBySlug(slug);
  const [editorExternalHtml, setEditorExternalHtml] = useState<string | null>(null);
  const [editorExternalCss, setEditorExternalCss] = useState<string | null>(null);

  useEffect(() => {
    if (lesson) {
      onVisitLesson(lesson.slug);
      setEditorExternalHtml(lesson.htmlExample);
      setEditorExternalCss(lesson.cssExample);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [lesson?.slug, onVisitLesson]);

  if (!lesson) {
    return (
      <div className="max-w-[900px] mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-[#10243A]">CSS Lesson Not Found</h1>
        <p className="text-slate-600">
          The requested CSS chapter does not exist. Choose a lesson from the complete 55-chapter
          directory.
        </p>
        <Link
          to="/tutorials"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1572B6] text-white font-semibold text-sm"
        >
          Browse All 55 CSS Lessons
        </Link>
      </div>
    );
  }

  const { previous, next } = getAdjacentCssLessons(lesson.slug);
  const isCompleted = progress.completedLessons.includes(lesson.slug);
  const solvedIds = progress.solvedExercises[lesson.slug] || [];
  const bestQuiz = progress.quizScores[lesson.slug];

  const handleTryInEditor = (kind: 'html' | 'css', code: string) => {
    if (kind === 'html') {
      setEditorExternalHtml(code);
    } else {
      setEditorExternalCss(code);
    }
    const target = document.getElementById('css-interactive-playground');
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div>
      <CssAdBanner />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left / Main Content Area (~75% -> 9 cols) */}
          <main className="lg:col-span-9 space-y-8 min-w-0">
            {/* 1. Lesson Header & Completion Control */}
            <header className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs sm:text-sm font-semibold text-[#1572B6]">
                  Chapter {lesson.number} of {TOTAL_CSS_LESSONS} · {lesson.level} ·{' '}
                  {lesson.topicCategory} · {lesson.estimatedMinutes} min read
                </div>
                <button
                  type="button"
                  onClick={() => onToggleComplete(lesson.slug)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    isCompleted
                      ? 'bg-[#19C37D]/15 text-[#0F5132] border border-[#19C37D]/40'
                      : 'bg-[#10243A] text-white hover:bg-[#1b3654]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isCompleted ? 'Completed' : 'Mark Lesson Complete'}</span>
                </button>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#10243A] tracking-tight">
                {lesson.number}. {lesson.title}
              </h1>

              {/* 2. Short Introduction */}
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                {lesson.introduction}
              </p>

              {/* 3. What You Will Learn */}
              <div className="rounded-xl bg-[#F4F6FA] border border-slate-200 p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-display font-bold text-[#10243A]">
                  <BookOpen className="w-4 h-4 text-[#1572B6]" />
                  <span>What You Will Learn</span>
                </div>
                <ul className="space-y-1.5 text-sm text-slate-700">
                  {lesson.whatYouWillLearn.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#19C37D] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </header>

            {/* 4. Detailed Explanation */}
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#10243A]">
                How {lesson.title} Works
              </h2>
              <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
                {lesson.detailedExplanation.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* 5. CSS Syntax */}
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-[#1572B6]" />
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#10243A]">
                  {lesson.syntaxTitle}
                </h2>
              </div>
              <CssCodeSnippetBlock code={lesson.syntaxCode} title="syntax_reference.css" />
              <ul className="space-y-2 text-sm text-slate-600 pt-1">
                {lesson.syntaxNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#1572B6] font-bold">•</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 6 & 7. HTML Example & CSS Example */}
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#10243A]">
                  HTML &amp; CSS Example
                </h2>
                <span className="text-xs text-slate-500">
                  Click Try in Editor to load into the live studio below
                </span>
              </div>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <CssCodeSnippetBlock
                  code={lesson.htmlExample}
                  title="index.html"
                  onTryInEditor={(c) => handleTryInEditor('html', c)}
                />
                <CssCodeSnippetBlock
                  code={lesson.cssExample}
                  title="styles.css"
                  onTryInEditor={(c) => handleTryInEditor('css', c)}
                />
              </div>
            </section>

            {/* 8, 9 & 12. Interactive HTML + CSS Editor, Live Preview & Explain Code */}
            <section id="css-interactive-playground" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-[#10243A]">
                  Interactive CSS Editor &amp; Live Preview
                </h2>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <Sparkles className="w-3.5 h-3.5 text-[#1572B6]" />
                  Sandboxed live preview + responsive viewports
                </span>
              </div>
              <CssCodeEditor
                key={lesson.slug}
                initialHtml={lesson.htmlExample}
                initialCss={lesson.cssExample}
                externalHtml={editorExternalHtml}
                externalCss={editorExternalCss}
                defaultTab="css"
                title={`chapter_${lesson.number}`}
                explanationText={lesson.editorExplanation}
                editorHeightClass="h-64"
              />
            </section>

            {/* 10 & 11. Practice CSS Exercises + Quiz */}
            <CssExercisesAndQuiz
              lessonSlug={lesson.slug}
              exercises={lesson.exercises}
              quiz={lesson.quiz}
              solvedIds={solvedIds}
              bestQuiz={bestQuiz}
              onExerciseSolved={(exId) => onExerciseSolved(lesson.slug, exId)}
              onQuizSubmitted={(score, total) => onQuizSubmitted(lesson.slug, score, total)}
            />

            {/* 13. Previous / Next Lesson Navigation */}
            <nav
              aria-label="Lesson navigation"
              className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
            >
              {previous ? (
                <Link
                  to={`/lessons/${previous.slug}`}
                  className="inline-flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 hover:border-[#1572B6] hover:bg-[#1572B6]/[0.03] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 text-[#1572B6] shrink-0" />
                  <div className="text-left">
                    <div className="text-xs text-slate-500">Previous Chapter</div>
                    <div className="font-display font-semibold text-sm text-[#10243A]">
                      {previous.number}. {previous.title}
                    </div>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link
                  to={`/lessons/${next.slug}`}
                  onClick={() => onToggleComplete(lesson.slug, true)}
                  className="inline-flex items-center justify-end gap-3 px-5 py-3 rounded-xl bg-[#1572B6] text-white hover:bg-[#0f5c96] transition-colors"
                >
                  <div className="text-right">
                    <div className="text-xs text-white/80">Next Chapter</div>
                    <div className="font-display font-semibold text-sm">
                      {next.number}. {next.title}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              ) : (
                <Link
                  to="/projects"
                  onClick={() => onToggleComplete(lesson.slug, true)}
                  className="inline-flex items-center justify-end gap-3 px-5 py-3 rounded-xl bg-[#19C37D] text-[#10243A] font-semibold hover:bg-[#15ae6f] transition-colors"
                >
                  <div className="text-right">
                    <div className="text-xs">All 55 Chapters Done!</div>
                    <div className="font-display font-bold text-sm">Build the 10 CSS Projects</div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              )}
            </nav>
          </main>

          {/* Right Sidebar (~25% -> 3 cols) */}
          <div className="lg:col-span-3">
            <CssSidebar
              currentSlug={lesson.slug}
              completedLessons={progress.completedLessons}
              completedProjects={progress.completedProjects}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CssProjectsPage({ progress }: { progress: CssProgressState }) {
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | CssLessonLevel>('All');
  const completedSet = useMemo(
    () => new Set(progress.completedProjects),
    [progress.completedProjects]
  );

  const visibleProjects = CSS_PROJECTS.filter(
    (p) => difficultyFilter === 'All' || p.difficulty === difficultyFilter
  );

  return (
    <div>
      <CssAdBanner />
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-sm font-semibold text-[#1572B6]">Hands-On CSS Labs</div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#10243A]">
              10 Practical CSS Projects
            </h1>
            <p className="text-slate-600 text-sm sm:text-base">
              Practice real-world styling challenges—from profile cards and responsive navbars to
              pricing grids, landing pages, and dashboards.
            </p>
          </div>

          <div className="text-sm font-semibold text-[#10243A] bg-white border border-slate-200 rounded-xl px-4 py-3 tabular-nums">
            Projects Completed: {progress.completedProjects.length} / {CSS_PROJECTS.length}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setDifficultyFilter(lvl)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                difficultyFilter === lvl
                  ? 'bg-[#1572B6] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleProjects.map((project) => {
            const isDone = completedSet.has(project.slug);
            return (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="bg-white border border-slate-200 rounded-xl p-6 hover:border-[#1572B6] transition-colors flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#1572B6] tabular-nums">
                      Project {String(project.number).padStart(2, '0')} · {project.difficulty}
                    </span>
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 text-[#19C37D]" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-300" />
                    )}
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#10243A]">{project.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{project.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#1572B6]">
                  <span>{project.steps.length} guided steps</span>
                  <span className="inline-flex items-center gap-1">
                    Open Workspace <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function CssProjectWorkspacePage({
  progress,
  onToggleProjectComplete,
}: {
  progress: CssProgressState;
  onToggleProjectComplete: (slug: string) => void;
}) {
  const { slug } = useParams<{ slug: string }>();
  const project = getCssProjectBySlug(slug);
  const [externalHtml, setExternalHtml] = useState<string | null>(null);
  const [externalCss, setExternalCss] = useState<string | null>(null);
  const [modeLabel, setModeLabel] = useState<'starter' | 'completed'>('starter');

  useEffect(() => {
    if (project) {
      setExternalHtml(project.starterHtml);
      setExternalCss(project.starterCss);
      setModeLabel('starter');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [project?.slug]);

  if (!project) {
    return (
      <div className="max-w-[900px] mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-[#10243A]">CSS Project Not Found</h1>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1572B6] text-white font-semibold text-sm"
        >
          Browse All 10 CSS Projects
        </Link>
      </div>
    );
  }

  const isDone = progress.completedProjects.includes(project.slug);
  const projectIdx = CSS_PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = projectIdx > 0 ? CSS_PROJECTS[projectIdx - 1] : undefined;
  const nextProject =
    projectIdx < CSS_PROJECTS.length - 1 ? CSS_PROJECTS[projectIdx + 1] : undefined;

  const handleLoadCompleted = () => {
    setExternalHtml(project.completedHtml);
    setExternalCss(project.completedCss);
    setModeLabel('completed');
  };

  const handleResetStarter = () => {
    setExternalHtml(project.starterHtml);
    setExternalCss(project.starterCss);
    setModeLabel('starter');
  };

  return (
    <div>
      <CssAdBanner />
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <main className="lg:col-span-9 space-y-8 min-w-0">
            <header className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs sm:text-sm font-semibold text-[#1572B6]">
                  CSS Project {project.number} of {CSS_PROJECTS.length} · {project.difficulty}
                </div>
                <button
                  type="button"
                  onClick={() => onToggleProjectComplete(project.slug)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    isDone
                      ? 'bg-[#19C37D]/15 text-[#0F5132] border border-[#19C37D]/40'
                      : 'bg-[#10243A] text-white hover:bg-[#1b3654]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isDone ? 'Project Completed' : 'Mark Project Complete'}</span>
                </button>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#10243A]">
                {project.number}. {project.title}
              </h1>
              <p className="text-base text-slate-700 leading-relaxed">{project.description}</p>

              <div className="rounded-xl bg-[#F4F6FA] border border-slate-200 p-5 space-y-3">
                <div className="font-display font-bold text-sm text-[#10243A] flex items-center gap-2">
                  <FolderKanban className="w-4 h-4 text-[#1572B6]" />
                  <span>Step-by-Step Build Instructions</span>
                </div>
                <ol className="space-y-2 text-sm text-slate-700 list-decimal pl-5">
                  {project.steps.map((step, i) => (
                    <li key={i} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </header>

            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-bold text-[#10243A]">
                  Interactive Project Studio
                </h2>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleResetStarter}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                      modeLabel === 'starter'
                        ? 'border-[#1572B6] bg-[#1572B6]/10 text-[#1572B6]'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Load Starter Code</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadCompleted}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      modeLabel === 'completed'
                        ? 'bg-[#19C37D] text-[#10243A]'
                        : 'bg-[#1572B6] text-white hover:bg-[#0f5c96]'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Load Completed Example</span>
                  </button>
                </div>
              </div>

              <CssCodeEditor
                key={project.slug}
                initialHtml={project.starterHtml}
                initialCss={project.starterCss}
                externalHtml={externalHtml}
                externalCss={externalCss}
                defaultTab="css"
                title={`project_${project.number}_${project.slug}`}
                explanationText={`Viewing ${modeLabel === 'completed' ? 'the completed reference layout' : 'your starter workspace'} for ${project.title}. Toggle Desktop, 768px Tablet, and 375px Mobile previews above the output window.`}
                editorHeightClass="h-80"
              />
            </section>

            <nav
              aria-label="Project navigation"
              className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
            >
              {prevProject ? (
                <Link
                  to={`/projects/${prevProject.slug}`}
                  className="inline-flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 hover:border-[#1572B6]"
                >
                  <ArrowLeft className="w-4 h-4 text-[#1572B6] shrink-0" />
                  <div>
                    <div className="text-xs text-slate-500">Previous Project</div>
                    <div className="font-display font-semibold text-sm text-[#10243A]">
                      {prevProject.number}. {prevProject.title}
                    </div>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextProject ? (
                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="inline-flex items-center justify-end gap-3 px-5 py-3 rounded-xl bg-[#1572B6] text-white hover:bg-[#0f5c96]"
                >
                  <div className="text-right">
                    <div className="text-xs text-white/80">Next Project</div>
                    <div className="font-display font-semibold text-sm">
                      {nextProject.number}. {nextProject.title}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              ) : (
                <Link
                  to="/certificates"
                  className="inline-flex items-center justify-end gap-3 px-5 py-3 rounded-xl bg-[#19C37D] text-[#10243A] font-semibold"
                >
                  <div className="text-right">
                    <div className="text-xs">Projects Complete!</div>
                    <div className="font-display font-bold text-sm">View CSS Certificate</div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              )}
            </nav>
          </main>

          <div className="lg:col-span-3">
            <CssSidebar
              currentProjectSlug={project.slug}
              completedLessons={progress.completedLessons}
              completedProjects={progress.completedProjects}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CssDashboardPage({
  progress,
  onUpdateStudentName,
  onResetProgress,
}: {
  progress: CssProgressState;
  onUpdateStudentName: (name: string) => void;
  onResetProgress: () => void;
}) {
  const [confirmReset, setConfirmReset] = useState(false);

  const completedCount = progress.completedLessons.length;
  const remainingCount = Math.max(0, TOTAL_CSS_LESSONS - completedCount);
  const percent = Math.round((completedCount / TOTAL_CSS_LESSONS) * 100);
  const completedProjectsCount = progress.completedProjects.length;

  const quizEntries = Object.entries(progress.quizScores);
  const totalQuizScore = quizEntries.reduce((acc, [, v]) => acc + v.score, 0);
  const totalQuizQuestions = quizEntries.reduce((acc, [, v]) => acc + v.total, 0);
  const quizPercent =
    totalQuizQuestions > 0 ? Math.round((totalQuizScore / totalQuizQuestions) * 100) : 0;

  const nextIncompleteLesson =
    ALL_CSS_LESSONS.find((l) => !progress.completedLessons.includes(l.slug)) || ALL_CSS_LESSONS[0];

  const recentLessonObjs = progress.recentLessons
    .map((slug) => getCssLessonBySlug(slug))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <div>
      <CssAdBanner />
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1572B6]">
              <LayoutDashboard className="w-4 h-4" />
              <span>Student Progress Tracker</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#10243A]">
              Learn CSS School Dashboard
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Your lessons, exercises, quizzes, and CSS project progress are saved automatically in
              your browser.
            </p>
          </div>

          <Link
            to={`/lessons/${nextIncompleteLesson.slug}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1572B6] text-white text-sm font-semibold hover:bg-[#0f5c96] transition-colors whitespace-nowrap shrink-0"
          >
            <span>
              Continue Learning ({nextIncompleteLesson.number}. {nextIncompleteLesson.title})
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
            <div className="text-xs font-medium text-slate-500">Total CSS Lessons</div>
            <div className="font-display text-3xl font-bold text-[#10243A] tabular-nums">
              {TOTAL_CSS_LESSONS}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
            <div className="text-xs font-medium text-slate-500">Completed Lessons</div>
            <div className="font-display text-3xl font-bold text-[#19C37D] tabular-nums">
              {completedCount}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
            <div className="text-xs font-medium text-slate-500">Remaining Lessons</div>
            <div className="font-display text-3xl font-bold text-[#10243A] tabular-nums">
              {remainingCount}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
            <div className="text-xs font-medium text-slate-500">Completion Progress</div>
            <div className="font-display text-3xl font-bold text-[#1572B6] tabular-nums">
              {percent}%
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
            <div className="text-xs font-medium text-slate-500">CSS Projects Done</div>
            <div className="font-display text-3xl font-bold text-[#10243A] tabular-nums">
              {completedProjectsCount}/{CSS_PROJECTS.length}
            </div>
          </div>
        </div>

        {/* Overall Progress Bar + Student Name */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#10243A]">
                Overall Curriculum Progress
              </h2>
              <span className="text-sm font-semibold text-[#1572B6] tabular-nums">{percent}%</span>
            </div>
            <div className="w-full h-3.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-[#19C37D] transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {CSS_LESSON_GROUPS.map((group) => {
                const doneInGroup = group.lessons.filter((l) =>
                  progress.completedLessons.includes(l.slug)
                ).length;
                return (
                  <div
                    key={group.level}
                    className="rounded-xl bg-[#F4F6FA] border border-slate-200 p-3.5 space-y-1"
                  >
                    <div className="text-xs font-semibold text-[#1572B6]">{group.level}</div>
                    <div className="font-display text-lg font-bold text-[#10243A] tabular-nums">
                      {doneInGroup} / {group.lessons.length}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#10243A]">
              Student Profile &amp; Certificate Name
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Set your name for the Learn CSS School Certificate of Completion.
            </p>
            <input
              type="text"
              value={progress.studentName}
              onChange={(e) => onUpdateStudentName(e.target.value)}
              placeholder="Enter student full name..."
              aria-label="Student full name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#10243A] focus:outline-none focus:border-[#1572B6]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <Link
                to="/certificates"
                className="text-xs sm:text-sm font-semibold text-[#1572B6] hover:underline"
              >
                Open Certificate Status →
              </Link>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="text-xs text-slate-500 hover:text-red-600 transition-colors"
                >
                  Reset CSS progress
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                    }}
                    className="px-2.5 py-1 rounded bg-red-600 text-white text-xs font-semibold"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2.5 py-1 rounded border border-slate-300 text-xs text-slate-700"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Recently Visited Lessons & Quiz Scores */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#10243A]">
              Recently Visited CSS Lessons
            </h2>
            {recentLessonObjs.length === 0 ? (
              <p className="text-sm text-slate-500">
                No lessons visited yet. Start with Chapter 1: Introduction to CSS!
              </p>
            ) : (
              <ul className="space-y-2">
                {recentLessonObjs.map((l) => {
                  const done = progress.completedLessons.includes(l.slug);
                  return (
                    <li key={l.slug}>
                      <Link
                        to={`/lessons/${l.slug}`}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-slate-200 hover:border-[#1572B6] transition-colors"
                      >
                        <span className="text-sm font-medium text-[#10243A]">
                          {l.number}. {l.title}
                        </span>
                        {done ? (
                          <CheckCircle2 className="w-4 h-4 text-[#19C37D] shrink-0" />
                        ) : (
                          <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#10243A]">Quiz Scores</h2>
              <span className="text-xs font-semibold text-[#1572B6] tabular-nums">
                {quizEntries.length} quizzes taken · {quizPercent}% avg
              </span>
            </div>
            {quizEntries.length === 0 ? (
              <p className="text-sm text-slate-500">
                Complete the 3-question quiz at the bottom of any chapter to record your score here.
              </p>
            ) : (
              <ul className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {quizEntries.map(([slug, result]) => {
                  const lessonObj = getCssLessonBySlug(slug);
                  return (
                    <li
                      key={slug}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-[#F4F6FA] text-sm"
                    >
                      <Link
                        to={`/lessons/${slug}`}
                        className="font-medium text-[#10243A] hover:text-[#1572B6] truncate"
                      >
                        {lessonObj ? `${lessonObj.number}. ${lessonObj.title}` : slug}
                      </Link>
                      <span className="font-semibold text-[#1572B6] tabular-nums shrink-0">
                        {result.score} / {result.total}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function CssCertificatesPage({
  progress,
  onUpdateStudentName,
}: {
  progress: CssProgressState;
  onUpdateStudentName: (name: string) => void;
}) {
  const completedCount = progress.completedLessons.filter((slug) =>
    Boolean(getCssLessonBySlug(slug))
  ).length;
  const eligible = completedCount >= TOTAL_CSS_LESSONS;

  const [studentNameInput, setStudentNameInput] = useState(progress.studentName || '');
  const [activeCert, setActiveCert] = useState<CssCertificateRecord | null>(() =>
    loadCssCertificate()
  );

  const remainingLessons = ALL_CSS_LESSONS.filter(
    (l) => !progress.completedLessons.includes(l.slug)
  );

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = studentNameInput.trim();
    if (!eligible || !cleanName) return;
    onUpdateStudentName(cleanName);
    const cert: CssCertificateRecord = {
      certificateId: `LCSS-${Date.now().toString(36).toUpperCase()}`,
      studentName: cleanName,
      courseName: 'Complete CSS3 Styling & Modern Layout Curriculum',
      completionDate: new Date().toISOString().slice(0, 10),
      lessonsCompleted: completedCount,
      projectsCompleted: progress.completedProjects.length,
    };
    saveCssCertificate(cert);
    setActiveCert(cert);
  };

  const handleDownloadPng = (cert: CssCertificateRecord) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 980;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#10243A';
    ctx.lineWidth = 14;
    ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

    ctx.strokeStyle = '#1572B6';
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 56, canvas.width - 112, canvas.height - 112);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#1572B6';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('LEARN CSS SCHOOL', 700, 150);

    ctx.fillStyle = '#10243A';
    ctx.font = 'bold 54px sans-serif';
    ctx.fillText('Certificate of Completion', 700, 235);

    ctx.fillStyle = '#475569';
    ctx.font = '24px sans-serif';
    ctx.fillText('This certifies that', 700, 325);

    ctx.fillStyle = '#10243A';
    ctx.font = 'bold 52px sans-serif';
    ctx.fillText(cert.studentName, 700, 410);

    ctx.strokeStyle = '#19C37D';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(360, 438);
    ctx.lineTo(1040, 438);
    ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.font = '24px sans-serif';
    ctx.fillText(
      `has successfully completed all ${TOTAL_CSS_LESSONS} interactive chapters and assessments in`,
      700,
      510
    );

    ctx.fillStyle = '#1572B6';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(cert.courseName, 700, 570);

    ctx.fillStyle = '#475569';
    ctx.font = '20px sans-serif';
    ctx.fillText(`Completion Date: ${cert.completionDate}`, 420, 760);
    ctx.fillText(`Certificate ID: ${cert.certificateId}`, 980, 760);

    ctx.fillStyle = '#64748B';
    ctx.font = '16px sans-serif';
    ctx.fillText(
      'Issued by Learn CSS School as a curriculum completion record (not an accredited academic qualification).',
      700,
      885
    );

    const link = document.createElement('a');
    link.download = `${cert.certificateId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div>
      <CssAdBanner />
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="no-print space-y-3">
          <div className="text-sm font-semibold text-[#1572B6]">Course Completion</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#10243A]">
            Learn CSS School Certificates
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl">
            Complete all {TOTAL_CSS_LESSONS} CSS chapters to generate your personalized completion
            certificate. Please note that this certificate recognizes completion of the Learn CSS
            School curriculum and is not an officially accredited qualification.
          </p>
        </div>

        {/* Eligibility & Generator Card */}
        <section className="no-print bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="flex items-center gap-3">
              {eligible ? (
                <CheckCircle2 className="w-6 h-6 text-[#19C37D]" />
              ) : (
                <Lock className="w-6 h-6 text-amber-500" />
              )}
              <div>
                <h2 className="font-display text-lg font-bold text-[#10243A]">
                  {eligible
                    ? `All ${TOTAL_CSS_LESSONS} CSS Chapters Completed — Ready to Issue Certificate`
                    : `Progress: ${completedCount} of ${TOTAL_CSS_LESSONS} CSS Chapters Completed`}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  {eligible
                    ? 'Enter your full name below to generate and download your certificate.'
                    : `Complete the remaining ${remainingLessons.length} chapters to unlock certificate generation.`}
                </p>
              </div>
            </div>

            {!eligible && remainingLessons[0] && (
              <Link
                to={`/lessons/${remainingLessons[0].slug}`}
                className="px-4 py-2.5 rounded-lg bg-[#1572B6] text-white text-sm font-semibold hover:bg-[#0f5c96] whitespace-nowrap"
              >
                Continue Next Lesson ({remainingLessons[0].number}. {remainingLessons[0].title})
              </Link>
            )}
          </div>

          <form onSubmit={handleGenerate} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="css-cert-name" className="block text-xs font-semibold text-slate-700">
                Student Name on Certificate
              </label>
              <input
                id="css-cert-name"
                type="text"
                value={studentNameInput}
                onChange={(e) => setStudentNameInput(e.target.value)}
                placeholder="Enter your full name"
                disabled={!eligible}
                required
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#10243A] disabled:bg-slate-100"
              />
            </div>

            <button
              type="submit"
              disabled={!eligible || !studentNameInput.trim()}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1572B6] text-white text-sm font-semibold hover:bg-[#0f5c96] disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              <Award className="w-4 h-4" />
              <span>Generate Certificate</span>
            </button>
          </form>
        </section>

        {/* Rendered Certificate Preview */}
        {activeCert && (
          <section className="space-y-4">
            <div className="no-print flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-bold text-[#10243A]">
                Your Issued CSS Certificate
              </h2>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleDownloadPng(activeCert)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1572B6] text-white text-sm font-semibold hover:bg-[#0f5c96]"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PNG</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-[#10243A] text-sm font-semibold hover:bg-slate-50"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>

            <div className="bg-white border-8 border-[#10243A] rounded-2xl p-8 sm:p-12 shadow-sm">
              <div className="border-2 border-[#1572B6] rounded-xl p-6 sm:p-10 text-center space-y-6">
                <div className="flex justify-center">
                  <CssBrandLogo />
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-widest text-[#1572B6]">
                    Course Completion Certificate
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#10243A]">
                    Certificate of Completion
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-slate-600">This certifies that</p>

                <div className="font-display text-3xl sm:text-4xl font-bold text-[#10243A] pb-3 border-b-2 border-[#19C37D] max-w-md mx-auto">
                  {activeCert.studentName}
                </div>

                <p className="text-sm sm:text-base text-slate-700 max-w-xl mx-auto leading-relaxed">
                  has successfully completed all {activeCert.lessonsCompleted} interactive chapters
                  and practice assessments in{' '}
                  <strong className="text-[#1572B6]">{activeCert.courseName}</strong>.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-200 max-w-lg mx-auto text-xs sm:text-sm text-slate-600">
                  <div>
                    <div className="font-semibold text-[#10243A]">Completion Date</div>
                    <div className="tabular-nums">{activeCert.completionDate}</div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#10243A]">Certificate ID</div>
                    <div className="font-mono">{activeCert.certificateId}</div>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 pt-2">
                  Issued by Learn CSS School as a curriculum completion record (not an accredited
                  academic qualification).
                </p>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function CssFooter() {
  return (
    <footer className="no-print bg-[#10243A] text-slate-300 border-t border-slate-800 mt-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <CssBrandLogo inverted />
            <p className="text-sm text-slate-300/90 leading-relaxed max-w-xs">
              Learn CSS step by step with 55 interactive chapters, 10 UI projects, live CodeMirror
              editing, and responsive browser previews.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">CSS Tracks</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/tutorials" className="hover:text-white transition-colors">
                  All 55 CSS Tutorials
                </Link>
              </li>
              <li>
                <Link to="/lessons/introduction-to-css" className="hover:text-white transition-colors">
                  Beginner Track (1–19)
                </Link>
              </li>
              <li>
                <Link to="/lessons/css-display" className="hover:text-white transition-colors">
                  Intermediate Track (20–40)
                </Link>
              </li>
              <li>
                <Link to="/lessons/css-flexbox" className="hover:text-white transition-colors">
                  Advanced Track (41–55)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Projects &amp; Portal</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  10 CSS Projects
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/certificates" className="hover:text-white transition-colors">
                  CSS Completion Certificate
                </Link>
              </li>
              <li>
                <Link to="/lessons/css-accessibility" className="hover:text-white transition-colors">
                  CSS Accessibility
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Schools</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="./" className="hover:text-white transition-colors">
                  Learn Python School
                </a>
              </li>
              <li>
                <a href="./learn-html-school.html" className="hover:text-white transition-colors">
                  Learn HTML School
                </a>
              </li>
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Learn CSS School Home
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Learn CSS School · Part of Learn Python School.</p>
          <div className="flex items-center gap-6">
            <a href="./" className="hover:text-white transition-colors">
              Learn Python School
            </a>
            <a href="./learn-html-school.html" className="hover:text-white transition-colors">
              Learn HTML School
            </a>
            <Link to="/tutorials" className="hover:text-white transition-colors">
              55 CSS Chapters
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function CssSchoolShell() {
  const [progress, setProgress] = useState<CssProgressState>(() => loadCssProgress());

  const updateProgress = useCallback(
    (updater: (prev: CssProgressState) => CssProgressState) => {
      setProgress((prev) => {
        const next = updater(prev);
        saveCssProgress(next);
        return next;
      });
    },
    []
  );

  const handleToggleComplete = useCallback(
    (slug: string, forceValue?: boolean) => {
      updateProgress((prev) => {
        const exists = prev.completedLessons.includes(slug);
        const shouldComplete = forceValue !== undefined ? forceValue : !exists;
        const completedLessons = shouldComplete
          ? exists
            ? prev.completedLessons
            : [...prev.completedLessons, slug]
          : prev.completedLessons.filter((s) => s !== slug);
        return { ...prev, completedLessons };
      });
    },
    [updateProgress]
  );

  const handleVisitLesson = useCallback(
    (slug: string) => {
      updateProgress((prev) => {
        const recentLessons = [slug, ...prev.recentLessons.filter((s) => s !== slug)].slice(0, 8);
        return { ...prev, recentLessons };
      });
    },
    [updateProgress]
  );

  const handleExerciseSolved = useCallback(
    (lessonSlug: string, exerciseId: string) => {
      updateProgress((prev) => {
        const current = prev.solvedExercises[lessonSlug] || [];
        if (current.includes(exerciseId)) return prev;
        return {
          ...prev,
          solvedExercises: {
            ...prev.solvedExercises,
            [lessonSlug]: [...current, exerciseId],
          },
        };
      });
    },
    [updateProgress]
  );

  const handleQuizSubmitted = useCallback(
    (lessonSlug: string, score: number, total: number) => {
      updateProgress((prev) => {
        const existing = prev.quizScores[lessonSlug];
        const bestScore = existing ? Math.max(existing.score, score) : score;
        return {
          ...prev,
          quizScores: {
            ...prev.quizScores,
            [lessonSlug]: { score: bestScore, total },
          },
        };
      });
    },
    [updateProgress]
  );

  const handleToggleProjectComplete = useCallback(
    (slug: string) => {
      updateProgress((prev) => {
        const exists = prev.completedProjects.includes(slug);
        const completedProjects = exists
          ? prev.completedProjects.filter((s) => s !== slug)
          : [...prev.completedProjects, slug];
        return { ...prev, completedProjects };
      });
    },
    [updateProgress]
  );

  const handleUpdateStudentName = useCallback(
    (studentName: string) => {
      updateProgress((prev) => ({ ...prev, studentName }));
    },
    [updateProgress]
  );

  const handleResetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    saveCssProgress(DEFAULT_PROGRESS);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6FA] text-[#10243A]">
      <CssHeader completedCount={progress.completedLessons.length} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<CssHomePage progress={progress} />} />
          <Route path="/tutorials" element={<CssTutorialsPage progress={progress} />} />
          <Route
            path="/lessons/:slug"
            element={
              <CssLessonPage
                progress={progress}
                onToggleComplete={handleToggleComplete}
                onVisitLesson={handleVisitLesson}
                onExerciseSolved={handleExerciseSolved}
                onQuizSubmitted={handleQuizSubmitted}
              />
            }
          />
          <Route path="/projects" element={<CssProjectsPage progress={progress} />} />
          <Route
            path="/projects/:slug"
            element={
              <CssProjectWorkspacePage
                progress={progress}
                onToggleProjectComplete={handleToggleProjectComplete}
              />
            }
          />
          <Route
            path="/dashboard"
            element={
              <CssDashboardPage
                progress={progress}
                onUpdateStudentName={handleUpdateStudentName}
                onResetProgress={handleResetProgress}
              />
            }
          />
          <Route
            path="/certificates"
            element={
              <CssCertificatesPage
                progress={progress}
                onUpdateStudentName={handleUpdateStudentName}
              />
            }
          />
          <Route path="*" element={<CssHomePage progress={progress} />} />
        </Routes>
      </div>
      <CssFooter />
    </div>
  );
}

export function CssSchoolApp() {
  return (
    <HashRouter>
      <CssSchoolShell />
    </HashRouter>
  );
}
