import { useCallback, useEffect, useState } from 'react';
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
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  Check,
  Eye,
  Layers,
  Menu,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { HtmlBrandLogo, Html5ShieldIcon } from './components/HtmlBrandLogo';
import { HtmlCodeEditor } from './components/HtmlCodeEditor';
import { HtmlExercisesAndQuiz } from './components/HtmlExercisesAndQuiz';
import { HtmlSidebar } from './components/HtmlSidebar';
import {
  ALL_HTML_LESSONS,
  HTML_LESSON_GROUPS,
  TOTAL_HTML_LESSONS,
  getAdjacentHtmlLessons,
  getHtmlLessonBySlug,
} from './data';
import type { HtmlLessonLevel, HtmlProgressState } from './types';

const STORAGE_KEY = 'lhs_html_progress_v1';

const DEFAULT_PROGRESS: HtmlProgressState = {
  completedLessons: [],
  recentLessons: [],
  solvedExercises: {},
  quizScores: {},
};

function loadHtmlProgress(): HtmlProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<HtmlProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      recentLessons: Array.isArray(parsed.recentLessons) ? parsed.recentLessons : [],
      solvedExercises:
        parsed.solvedExercises && typeof parsed.solvedExercises === 'object'
          ? parsed.solvedExercises
          : {},
      quizScores:
        parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function saveHtmlProgress(state: HtmlProgressState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or sandbox restrictions
  }
}

const HTML_TOPIC_BAR = [
  { label: 'HTML5', to: '/tutorials' },
  { label: 'HTML Basics', to: '/lessons/introduction-to-html' },
  { label: 'Links & Media', to: '/lessons/html-links' },
  { label: 'Tables & Lists', to: '/lessons/html-tables' },
  { label: 'Forms & Inputs', to: '/lessons/html-forms' },
  { label: 'Semantic HTML', to: '/lessons/html-semantic-elements' },
  { label: 'Canvas & SVG', to: '/lessons/html-canvas' },
  { label: 'SEO & Accessibility', to: '/lessons/html-accessibility' },
];

const DEMO_HTML_CODE = `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 20px; color: #10243A;">
    <h1 style="color: #E34F26; margin-top: 0;">Hello from Learn HTML School!</h1>
    <p>Edit this <strong>HTML5 markup</strong> and click <em>Run Code</em> to preview live changes.</p>
    <ul>
      <li>48 Interactive HTML5 Chapters</li>
      <li>96 DOM-Verified Practice Exercises</li>
      <li>Live Sandboxed Browser Rendering</li>
    </ul>
  </body>
</html>`;

const POPULAR_HTML_SLUGS = [
  'introduction-to-html',
  'html-basic-structure',
  'html-links',
  'html-images',
  'html-tables',
  'html-forms',
  'html-semantic-elements',
  'html-accessibility',
];

function HtmlAdBanner() {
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

function HtmlCodeSnippetBlock({
  code,
  title = 'example.html',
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
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#E34F26] text-white hover:bg-[#c8411c] text-xs font-semibold transition-colors whitespace-nowrap"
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

function HtmlHeader({ completedCount }: { completedCount: number }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="no-print sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <HtmlBrandLogo onClick={() => navigate('/')} />

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Learn HTML School navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                isActive
                  ? 'text-[#E34F26] border-[#E34F26] font-semibold'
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

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                isActive
                  ? 'text-[#E34F26] border-[#E34F26] font-semibold'
                  : 'border-transparent hover:text-[#10243A] hover:border-slate-300'
              }`
            }
          >
            Learn HTML School
          </NavLink>

          <NavLink
            to="/tutorials"
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                isActive
                  ? 'text-[#E34F26] border-[#E34F26] font-semibold'
                  : 'border-transparent hover:text-[#10243A] hover:border-slate-300'
              }`
            }
          >
            HTML Tutorials
          </NavLink>

          <a
            href="./learn-css-school.html"
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-[#1572B6] font-semibold hover:border-[#1572B6] transition-colors"
          >
            Learn CSS School
          </a>
        </nav>

        {/* Action Zone */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <span className="text-xs font-semibold text-slate-600 tabular-nums whitespace-nowrap">
            Progress: {completedCount}/{TOTAL_HTML_LESSONS}
          </span>
          <Link
            to="/lessons/introduction-to-html"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E34F26] text-white text-sm font-semibold hover:bg-[#c8411c] transition-colors whitespace-nowrap shrink-0"
          >
            Start HTML5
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

      {/* Orange HTML5 Topic Navigation Bar */}
      <div className="bg-[#E34F26] text-white border-t border-[#c8411c]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="HTML5 programming topics"
            className="flex items-center gap-1 overflow-x-auto py-1.5"
          >
            {HTML_TOPIC_BAR.map((topic) => {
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
                isActive ? 'bg-[#E34F26]/10 text-[#E34F26] font-semibold' : 'text-slate-700'
              }`
            }
          >
            Home
          </NavLink>
          <a
            href="./"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#0878E8] hover:bg-slate-50"
          >
            Learn Python School
          </a>
          <NavLink
            to="/"
            end
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#E34F26]/10 text-[#E34F26] font-semibold' : 'text-slate-700'
              }`
            }
          >
            Learn HTML School
          </NavLink>
          <NavLink
            to="/tutorials"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#E34F26]/10 text-[#E34F26] font-semibold' : 'text-slate-700'
              }`
            }
          >
            HTML Tutorials
          </NavLink>
          <a
            href="./learn-css-school.html"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[#1572B6] hover:bg-slate-50"
          >
            Learn CSS School
          </a>
        </div>
      )}
    </header>
  );
}

function HtmlHomePage({ progress }: { progress: HtmlProgressState }) {
  const popularLessons = ALL_HTML_LESSONS.filter((l) => POPULAR_HTML_SLUGS.includes(l.slug));
  const beginnerPreview = HTML_LESSON_GROUPS[0].lessons.slice(0, 10);
  const completedCount = progress.completedLessons.length;
  const percent = Math.round((completedCount / TOTAL_HTML_LESSONS) * 100);

  return (
    <div className="space-y-16 pb-8">
      <HtmlAdBanner />

      {/* Hero Section */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#E34F26]">
              <Html5ShieldIcon size={20} />
              <span>HTML5 Curriculum · Beginner to Advanced</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#10243A] tracking-tight leading-[1.12] [text-wrap:balance]">
              Learn HTML from Beginner to Advanced
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Learn HTML from beginner to advanced. Explore interactive tutorials, write HTML code,
              build webpages, and practice with live previews across 48 structured chapters.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/lessons/introduction-to-html"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#E34F26] text-white font-semibold text-sm sm:text-base hover:bg-[#c8411c] transition-colors whitespace-nowrap"
              >
                <span>Start Learning HTML</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/tutorials"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 bg-white text-[#10243A] font-semibold text-sm sm:text-base hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <span>Explore All 48 Lessons</span>
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 max-w-lg">
              <div>
                <div className="font-display text-2xl font-bold text-[#10243A] tabular-nums">48</div>
                <div className="text-xs text-slate-500">HTML5 Chapters</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#10243A] tabular-nums">96</div>
                <div className="text-xs text-slate-500">DOM Exercises</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#19C37D] tabular-nums">
                  {percent}%
                </div>
                <div className="text-xs text-slate-500">
                  Your Progress ({completedCount}/48)
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-xl bg-[#10243A] text-white p-7 space-y-5 border border-slate-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Html5ShieldIcon size={36} />
                  <div>
                    <div className="font-display font-bold text-lg">HTML5 Interactive Lab</div>
                    <div className="text-xs text-slate-300">CodeMirror 6 + Live Iframe Preview</div>
                  </div>
                </div>
              </div>
              <pre className="p-4 rounded-lg bg-[#0A1522] border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto leading-6">
{`<!DOCTYPE html>
<html lang="en">
  <body>
    <main>
      <h1>Build the Web</h1>
      <p>Clean semantic HTML5.</p>
    </main>
  </body>
</html>`}
              </pre>
              <div className="flex items-center justify-between text-xs text-slate-300 pt-1">
                <span>Beginner · Intermediate · Advanced</span>
                <a href="./" className="text-[#60A5FA] hover:underline font-medium">
                  Switch to Python →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live HTML Sandbox */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10243A]">
            Try Live HTML Right Now
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Edit the HTML5 markup on the left and click <strong>Run Code</strong> to see the
            sandboxed browser preview update instantly on the right.
          </p>
        </div>

        <HtmlCodeEditor
          initialCode={DEMO_HTML_CODE}
          title="sandbox_demo.html"
          explanationText="This HTML5 document declares <!DOCTYPE html>, sets lang='en', and styles an <h1>, <p>, and <ul> inside <body>."
          editorHeightClass="h-64"
        />
      </section>

      {/* Three Learning Tracks */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10243A]">
              Structured HTML5 Learning Tracks
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Master markup step by step from Chapter 1 (Introduction to HTML) to Chapter 48 (Best
              Practices).
            </p>
          </div>
          <Link
            to="/tutorials"
            className="text-sm font-semibold text-[#E34F26] hover:underline whitespace-nowrap"
          >
            Browse all 48 chapters →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HTML_LESSON_GROUPS.map((group) => (
            <div
              key={group.level}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#E34F26]">
                  {group.level} Track · {group.lessons.length} Chapters
                </div>
                <h3 className="font-display text-xl font-bold text-[#10243A]">{group.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{group.description}</p>
              </div>
              <Link
                to={`/lessons/${group.lessons[0].slug}`}
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#F4F6FA] hover:bg-[#E34F26] text-[#10243A] hover:text-white text-sm font-semibold transition-colors"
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
              First 10 Beginner HTML Milestones
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Start building real semantic web pages from your very first chapter.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {beginnerPreview.map((lesson) => (
              <Link
                key={lesson.slug}
                to={`/lessons/${lesson.slug}`}
                className="group border border-slate-200 rounded-xl p-4 hover:border-[#E34F26] hover:bg-[#E34F26]/[0.03] transition-colors space-y-1.5"
              >
                <div className="text-xs font-semibold text-[#E34F26] tabular-nums">
                  Chapter {String(lesson.number).padStart(2, '0')}
                </div>
                <div className="font-display font-semibold text-sm text-[#10243A] group-hover:text-[#E34F26]">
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

      {/* Popular HTML Lessons */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10243A]">
              Popular HTML Lessons
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Jump directly into core HTML5 topics practiced by web developers.
            </p>
          </div>
          <Link
            to="/tutorials"
            className="text-sm font-semibold text-[#E34F26] hover:underline whitespace-nowrap"
          >
            View all 48 lessons →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularLessons.map((lesson) => (
            <Link
              key={lesson.slug}
              to={`/lessons/${lesson.slug}`}
              className="bg-white border border-slate-200 rounded-xl p-5 hover:border-[#E34F26] transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="text-xs text-slate-500">
                  Chapter {lesson.number} · {lesson.level}
                </div>
                <h3 className="font-display text-lg font-bold text-[#10243A]">{lesson.title}</h3>
                <p className="text-sm text-slate-600 line-clamp-2">{lesson.introduction}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E34F26]">
                Open Lesson <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Learn HTML School */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#10243A] text-white rounded-2xl p-6 sm:p-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Why Learn HTML School?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Built for hands-on practice with live HTML5 previews, automated DOM verification, and
              modern web standards.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-2.5">
              <Eye className="w-5 h-5 text-[#E34F26]" />
              <h3 className="font-display font-bold text-base">Instant Live Preview</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Write HTML5 with CodeMirror syntax highlighting and render updates safely inside a
                sandboxed preview pane.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#19C37D]" />
              <h3 className="font-display font-bold text-base">DOM-Verified Exercises</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Every chapter tests your submitted markup against real HTML DOM parser selectors and
                attributes.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-2.5">
              <Layers className="w-5 h-5 text-[#F06529]" />
              <h3 className="font-display font-bold text-base">48 Complete Chapters</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Covers tags, tables, forms, semantics, Canvas, SVG, HTML5 APIs, accessibility, SEO,
                and validation.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-2.5">
              <Award className="w-5 h-5 text-[#19C37D]" />
              <h3 className="font-display font-bold text-base">Persistent Progress</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Completed chapters, passed exercises, and quiz scores save automatically in your
                browser.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function HtmlTutorialsPage({ progress }: { progress: HtmlProgressState }) {
  const [filter, setFilter] = useState<'All' | HtmlLessonLevel>('All');
  const [search, setSearch] = useState('');

  const completedSet = new Set(progress.completedLessons);
  const q = search.trim().toLowerCase();

  return (
    <div className="pb-16 space-y-8">
      <HtmlAdBanner />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#E34F26]">
                Complete HTML5 Curriculum · 48 Chapters
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#10243A]">
                All HTML Tutorials
              </h1>
            </div>
            <div className="text-sm font-semibold text-[#10243A] tabular-nums">
              {progress.completedLessons.length} / {TOTAL_HTML_LESSONS} Completed
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                    filter === tab
                      ? 'bg-[#E34F26] text-white'
                      : 'bg-[#F4F6FA] text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search HTML lessons..."
                aria-label="Search HTML tutorials"
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 bg-[#F4F6FA] text-[#10243A] focus:outline-none focus:border-[#E34F26] focus:bg-white"
              />
            </div>
          </div>
        </div>

        <div className="space-y-10">
          {HTML_LESSON_GROUPS.filter((g) => filter === 'All' || g.level === filter).map((group) => {
            const visible = group.lessons.filter(
              (l) =>
                !q ||
                l.title.toLowerCase().includes(q) ||
                l.topicCategory.toLowerCase().includes(q) ||
                String(l.number).includes(q)
            );
            if (visible.length === 0) return null;

            return (
              <section key={group.level} className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl font-bold text-[#10243A]">{group.title}</h2>
                  <span className="text-sm text-slate-500">{group.rangeLabel}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {visible.map((lesson) => {
                    const isDone = completedSet.has(lesson.slug);
                    return (
                      <Link
                        key={lesson.slug}
                        to={`/lessons/${lesson.slug}`}
                        className="bg-white border border-slate-200 rounded-xl p-5 hover:border-[#E34F26] transition-colors flex flex-col justify-between space-y-4"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                            <span>
                              Chapter {String(lesson.number).padStart(2, '0')} · {lesson.topicCategory}
                            </span>
                            {isDone && (
                              <CheckCircle2
                                aria-label="Completed"
                                className="w-4 h-4 text-[#19C37D] shrink-0"
                              />
                            )}
                          </div>
                          <h3 className="font-display text-lg font-bold text-[#10243A]">
                            {lesson.title}
                          </h3>
                          <p className="text-sm text-slate-600 line-clamp-2">
                            {lesson.introduction}
                          </p>
                        </div>
                        <div className="flex items-center justify-between text-xs font-semibold text-[#E34F26] pt-1">
                          <span>Open Chapter</span>
                          <span>{lesson.estimatedMinutes} min →</span>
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

function HtmlLessonPage({
  progress,
  onToggleComplete,
  onVisitLesson,
  onExerciseSolved,
  onQuizSubmitted,
}: {
  progress: HtmlProgressState;
  onToggleComplete: (slug: string, forceValue?: boolean) => void;
  onVisitLesson: (slug: string) => void;
  onExerciseSolved: (lessonSlug: string, exerciseId: string) => void;
  onQuizSubmitted: (lessonSlug: string, score: number, total: number) => void;
}) {
  const { slug } = useParams<{ slug: string }>();
  const lesson = slug ? getHtmlLessonBySlug(slug) : undefined;
  const { prev, next } = slug ? getAdjacentHtmlLessons(slug) : { prev: null, next: null };
  const [editorInjectedCode, setEditorInjectedCode] = useState<string | null>(null);

  useEffect(() => {
    if (lesson) {
      onVisitLesson(lesson.slug);
      setEditorInjectedCode(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      document.title = `${lesson.title} – Learn HTML School`;
    }
  }, [lesson?.slug, onVisitLesson]);

  if (!lesson) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-lg mx-auto bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold text-[#10243A]">HTML Lesson Not Found</h1>
          <p className="text-sm text-slate-600">
            The requested HTML chapter does not exist. Explore all 48 chapters in Learn HTML
            School.
          </p>
          <Link
            to="/tutorials"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E34F26] text-white text-sm font-semibold hover:bg-[#c8411c] transition-colors"
          >
            Browse All 48 HTML Tutorials
          </Link>
        </div>
      </div>
    );
  }

  const isCompleted = progress.completedLessons.includes(lesson.slug);
  const solvedIds = progress.solvedExercises[lesson.slug] || [];
  const bestQuiz = progress.quizScores[lesson.slug];

  const handleLoadInEditor = (snippet: string) => {
    setEditorInjectedCode(snippet);
    const editorEl = document.getElementById('html-interactive-editor');
    editorEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pb-16">
      <HtmlAdBanner />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Content (~75% -> 9 cols) */}
          <main className="lg:col-span-9 space-y-8 min-w-0">
            <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
                    <span className="font-semibold text-[#E34F26] tabular-nums">
                      Chapter {lesson.number} of {TOTAL_HTML_LESSONS}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{lesson.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lesson.topicCategory}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{lesson.estimatedMinutes} min read</span>
                  </div>
                  <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#10243A] tracking-tight">
                    {lesson.title}
                  </h1>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleComplete(lesson.slug)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                    isCompleted
                      ? 'bg-[#19C37D]/10 border-[#19C37D] text-[#0F5132]'
                      : 'bg-white border-slate-300 text-[#10243A] hover:border-[#E34F26] hover:text-[#E34F26]'
                  }`}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#118A56]" />
                      <span>Completed</span>
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4 text-slate-400" />
                      <span>Mark as Complete</span>
                    </>
                  )}
                </button>
              </div>

              {/* What You Will Learn */}
              <section aria-labelledby="html-wyl-heading" className="bg-[#F4F6FA] rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-[#10243A]">
                  <BookOpen className="w-4 h-4 text-[#E34F26]" />
                  <h2 id="html-wyl-heading" className="font-display text-base font-bold">
                    What You Will Learn
                  </h2>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                  {lesson.whatYouWillLearn.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#19C37D] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Introduction */}
              <section aria-labelledby="html-intro-heading" className="space-y-3">
                <h2 id="html-intro-heading" className="font-display text-xl font-bold text-[#10243A]">
                  Introduction
                </h2>
                <p className="text-base text-slate-700 leading-relaxed">{lesson.introduction}</p>
              </section>

              {/* Detailed Explanation */}
              <section aria-labelledby="html-exp-heading" className="space-y-3">
                <h2 id="html-exp-heading" className="font-display text-xl font-bold text-[#10243A]">
                  Detailed Explanation
                </h2>
                <div className="space-y-3 text-base text-slate-700 leading-relaxed">
                  {lesson.detailedExplanation.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </section>

              {/* Syntax Explanation */}
              <section aria-labelledby="html-syntax-heading" className="space-y-4">
                <h2 id="html-syntax-heading" className="font-display text-xl font-bold text-[#10243A]">
                  Syntax Reference: {lesson.syntaxTitle}
                </h2>
                <HtmlCodeSnippetBlock
                  code={lesson.syntaxCode}
                  title="syntax_reference.html"
                  onTryInEditor={handleLoadInEditor}
                />
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-700">
                  {lesson.syntaxNotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              </section>

              {/* HTML Examples */}
              <section aria-labelledby="html-examples-heading" className="space-y-6 pt-2">
                <h2 id="html-examples-heading" className="font-display text-xl font-bold text-[#10243A]">
                  HTML Code Examples
                </h2>
                <div className="space-y-6">
                  {lesson.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="space-y-3 border-t border-slate-100 pt-5 first:border-t-0 first:pt-0"
                    >
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#10243A]">
                          Example {idx + 1}: {ex.title}
                        </h3>
                        <p className="text-sm text-slate-600 mt-1">{ex.description}</p>
                      </div>
                      <HtmlCodeSnippetBlock
                        code={ex.code}
                        title={`example_${idx + 1}.html`}
                        onTryInEditor={handleLoadInEditor}
                      />
                      <p className="text-sm text-slate-600 leading-relaxed">{ex.explanation}</p>
                    </div>
                  ))}
                </div>
              </section>
            </article>

            {/* Interactive HTML Code Editor & Live Preview */}
            <section
              id="html-interactive-editor"
              aria-labelledby="html-editor-heading"
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Code2 className="w-5 h-5 text-[#E34F26]" />
                  <h2 id="html-editor-heading" className="font-display text-2xl font-bold text-[#10243A]">
                    Interactive HTML Code Editor
                  </h2>
                </div>
                <span className="text-xs text-slate-500">
                  CodeMirror 6 HTML5 editor + live browser preview
                </span>
              </div>
              <p className="text-sm text-slate-600">
                Edit the HTML below and click <strong>Run Code</strong> to render your changes
                live, or click <strong>Explain Code</strong> for a guided summary.
              </p>

              <HtmlCodeEditor
                initialCode={lesson.starterCode}
                externalCode={editorInjectedCode}
                title={`${lesson.slug.replace(/-/g, '_')}.html`}
                explanationText={lesson.editorExplanation}
                editorHeightClass="h-72"
              />
            </section>

            {/* Practical Exercises & Quiz */}
            <HtmlExercisesAndQuiz
              lessonSlug={lesson.slug}
              exercises={lesson.exercises}
              quiz={lesson.quiz}
              solvedIds={solvedIds}
              bestQuiz={bestQuiz}
              onExerciseSolved={(exId) => onExerciseSolved(lesson.slug, exId)}
              onQuizSubmitted={(score, total) => onQuizSubmitted(lesson.slug, score, total)}
            />

            {/* Previous & Next Navigation */}
            <nav
              aria-label="HTML lesson navigation"
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-5"
            >
              {prev ? (
                <Link
                  to={`/lessons/${prev.slug}`}
                  className="inline-flex items-center gap-3 px-4 py-3 rounded-lg border border-slate-200 hover:border-[#E34F26] hover:bg-[#E34F26]/5 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 text-[#E34F26] shrink-0" />
                  <div className="text-left">
                    <div className="text-xs text-slate-500">Previous Chapter</div>
                    <div className="text-sm font-semibold text-[#10243A]">
                      {prev.number}. {prev.title}
                    </div>
                  </div>
                </Link>
              ) : (
                <Link
                  to="/tutorials"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-slate-200 hover:border-[#E34F26] text-sm font-medium text-slate-700"
                >
                  <ArrowLeft className="w-4 h-4 text-[#E34F26]" />
                  <span>All 48 HTML Tutorials</span>
                </Link>
              )}

              <button
                type="button"
                onClick={() => onToggleComplete(lesson.slug, true)}
                className="px-4 py-2.5 rounded-lg bg-[#19C37D]/15 text-[#0F5132] text-sm font-semibold hover:bg-[#19C37D]/25 transition-colors whitespace-nowrap"
              >
                {isCompleted ? 'Chapter Completed' : 'Mark Chapter Complete'}
              </button>

              {next ? (
                <Link
                  to={`/lessons/${next.slug}`}
                  className="inline-flex items-center justify-end gap-3 px-4 py-3 rounded-lg bg-[#E34F26] text-white hover:bg-[#c8411c] transition-colors"
                >
                  <div className="text-right">
                    <div className="text-xs text-white/80">Next Chapter</div>
                    <div className="text-sm font-semibold">
                      {next.number}. {next.title}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              ) : (
                <Link
                  to="/tutorials"
                  className="inline-flex items-center justify-end gap-3 px-4 py-3 rounded-lg bg-[#10243A] text-white hover:bg-[#193554] transition-colors"
                >
                  <div className="text-right">
                    <div className="text-xs text-white/80">Curriculum Complete</div>
                    <div className="text-sm font-semibold">Explore All 48 Chapters</div>
                  </div>
                  <Sparkles className="w-4 h-4 shrink-0" />
                </Link>
              )}
            </nav>
          </main>

          {/* Right Sidebar (~25% -> 3 cols) */}
          <div className="lg:col-span-3">
            <HtmlSidebar
              currentSlug={lesson.slug}
              completedLessons={progress.completedLessons}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function HtmlFooter() {
  return (
    <footer className="no-print bg-[#10243A] text-slate-300 border-t border-slate-800 mt-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <HtmlBrandLogo inverted />
            <p className="text-sm text-slate-300/90 leading-relaxed max-w-xs">
              Learn HTML from beginner to advanced with 48 interactive lessons, live CodeMirror
              editing, and instant sandboxed previews.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">HTML Tracks</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/tutorials" className="hover:text-white transition-colors">
                  All 48 HTML Tutorials
                </Link>
              </li>
              <li>
                <Link
                  to="/lessons/introduction-to-html"
                  className="hover:text-white transition-colors"
                >
                  Beginner Track (1–16)
                </Link>
              </li>
              <li>
                <Link to="/lessons/html-forms" className="hover:text-white transition-colors">
                  Intermediate Track (17–31)
                </Link>
              </li>
              <li>
                <Link
                  to="/lessons/html5-introduction"
                  className="hover:text-white transition-colors"
                >
                  Advanced Track (32–48)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Key Topics</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/lessons/html-semantic-elements"
                  className="hover:text-white transition-colors"
                >
                  Semantic HTML5
                </Link>
              </li>
              <li>
                <Link to="/lessons/html-canvas" className="hover:text-white transition-colors">
                  HTML5 Canvas &amp; SVG
                </Link>
              </li>
              <li>
                <Link
                  to="/lessons/html-accessibility"
                  className="hover:text-white transition-colors"
                >
                  Web Accessibility
                </Link>
              </li>
              <li>
                <Link
                  to="/lessons/html-best-practices"
                  className="hover:text-white transition-colors"
                >
                  HTML Best Practices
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
                <Link to="/" className="hover:text-white transition-colors">
                  Learn HTML School Home
                </Link>
              </li>
              <li>
                <a href="./learn-css-school.html" className="hover:text-white transition-colors">
                  Learn CSS School
                </a>
              </li>
              <li>
                <Link to="/tutorials" className="hover:text-white transition-colors">
                  HTML Curriculum Index
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Learn HTML School · Part of Learn Python School.</p>
          <div className="flex items-center gap-6">
            <a href="./" className="hover:text-white transition-colors">
              Learn Python School
            </a>
            <a href="./learn-css-school.html" className="hover:text-white transition-colors">
              Learn CSS School
            </a>
            <Link to="/tutorials" className="hover:text-white transition-colors">
              48 HTML Chapters
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function HtmlSchoolShell() {
  const [progress, setProgress] = useState<HtmlProgressState>(() => loadHtmlProgress());

  const updateProgress = useCallback(
    (updater: (prev: HtmlProgressState) => HtmlProgressState) => {
      setProgress((prev) => {
        const next = updater(prev);
        saveHtmlProgress(next);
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

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6FA] text-[#10243A]">
      <HtmlHeader completedCount={progress.completedLessons.length} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HtmlHomePage progress={progress} />} />
          <Route path="/tutorials" element={<HtmlTutorialsPage progress={progress} />} />
          <Route
            path="/lessons/:slug"
            element={
              <HtmlLessonPage
                progress={progress}
                onToggleComplete={handleToggleComplete}
                onVisitLesson={handleVisitLesson}
                onExerciseSolved={handleExerciseSolved}
                onQuizSubmitted={handleQuizSubmitted}
              />
            }
          />
          <Route path="*" element={<HtmlHomePage progress={progress} />} />
        </Routes>
      </div>
      <HtmlFooter />
    </div>
  );
}

export function HtmlSchoolApp() {
  return (
    <HashRouter>
      <HtmlSchoolShell />
    </HashRouter>
  );
}
