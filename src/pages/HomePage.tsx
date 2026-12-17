import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Compass,
  Award,
  Layers,
  Terminal,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { PythonEditor } from '../components/PythonEditor';
import { ALL_LESSONS, LESSON_GROUPS } from '../data/lessons';
import { Html5ShieldIcon } from '../html-school/components/HtmlBrandLogo';
import { Css3ShieldIcon } from '../css-school/components/CssBrandLogo';
import { resolveAssetPath, usePageMeta } from '../utils/seo';

const HERO_IMG = resolveAssetPath('/src/assets/images/hero_python_learning_1797507470725.jpg');

const DEMO_CODE = `# Try editing this Python snippet and click Run Code!
lessons = ["Hello, World!", "Loops", "Functions", "Decorators"]

for index, title in enumerate(lessons, start=1):
    print(f"Step {index}: Mastering {title}")

print("Python runs directly in your browser!")`;

const POPULAR_SLUGS = [
  'hello-world',
  'variables-and-types',
  'lists',
  'loops',
  'functions',
  'dictionaries',
  'list-comprehensions',
  'decorators',
];

const FAQS = [
  {
    q: 'Do I need to install Python on my computer to use Learn Python School?',
    a: 'No. Every lesson includes an interactive Python 3 code editor powered by Pyodide (Python compiled to WebAssembly) that executes real Python directly inside your browser.',
  },
  {
    q: 'Can I learn without creating an account?',
    a: 'Yes. All 27 Python chapters, interactive code editors, coding exercises, and multiple-choice quizzes are open to everyone. Progress is automatically saved in your browser via localStorage, or you can sign in to sync progress across devices.',
  },
  {
    q: 'How do coding exercises verify my answers?',
    a: 'When you click Submit Answer, our Pyodide runner executes your solution against real Python unit test assertions—verifying return values, logic, and edge cases rather than relying on simple text matching.',
  },
  {
    q: 'How do I earn a completion certificate?',
    a: 'Complete all 27 Python chapters and visit the Certificates page to generate and print or download your personalized certificate of completion. Please note this is a school completion record rather than an accredited academic degree.',
  },
];

export function HomePage() {
  usePageMeta(
    'Learn Python School – Learn Python Step by Step',
    'Learn Python from Zero to Advanced with 27 interactive tutorials, live in-browser Python execution, practical exercises, quizzes, and certificates.'
  );

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const popularLessons = ALL_LESSONS.filter((l) => POPULAR_SLUGS.includes(l.slug));
  const beginnerRoadmap = LESSON_GROUPS[0].lessons;

  return (
    <div className="space-y-16 pb-8">
      <AdPlaceholder />

      {/* Hero Section */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="text-sm font-semibold text-[#0878E8]">
              Learn Python Step by Step · Practice, Code, and Become a Programmer
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#10243A] tracking-tight leading-[1.12] [text-wrap:balance]">
              Learn Python from Zero to Advanced
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Master Python programming with easy tutorials, interactive coding lessons, practical
              exercises, and real-time code execution.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/lessons/hello-world"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0878E8] text-white font-semibold text-sm sm:text-base hover:bg-[#0663C2] transition-colors whitespace-nowrap"
              >
                <span>Start Learning Python</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/tutorials"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 bg-white text-[#10243A] font-semibold text-sm sm:text-base hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <span>Explore All Lessons</span>
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 max-w-lg">
              <div>
                <div className="font-display text-2xl font-bold text-[#10243A] tabular-nums">27</div>
                <div className="text-xs text-slate-500">Interactive Chapters</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#10243A] tabular-nums">54</div>
                <div className="text-xs text-slate-500">Tested Exercises</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#19C37D] tabular-nums">100%</div>
                <div className="text-xs text-slate-500">Browser Python</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            {!heroImgFailed ? (
              <img
                src={HERO_IMG}
                alt="Editorial illustration of Python programming pathways and student workstation"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full max-h-[380px] object-cover rounded-xl border border-slate-200"
              />
            ) : (
              <div className="w-full h-72 rounded-xl bg-gradient-to-br from-[#10243A] to-[#0878E8] flex flex-col items-center justify-center p-8 text-white text-center space-y-3">
                <Code2 className="w-12 h-12 text-[#19C37D]" />
                <div className="font-display text-xl font-bold">Interactive Python Sandbox</div>
                <p className="text-sm text-white/80">Write and execute real Python 3 in browser</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Coding Demonstration */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10243A]">
            Try Live Python Right Now
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            No downloads or setup required. Edit the program below and click{' '}
            <strong>Run Code</strong> to execute real Python inside your browser.
          </p>
        </div>

        <PythonEditor
          initialCode={DEMO_CODE}
          title="welcome_demo.py"
          explanationText="This script creates a list of 4 chapter titles, iterates through them using enumerate(lessons, start=1), and prints each formatted line using f-strings."
          minHeightClass="h-52"
        />
      </section>

      {/* Course Categories */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10243A]">
              Structured Learning Tracks
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Progress smoothly from your first print statement to decorators and CSV data pipelines.
            </p>
          </div>
          <Link
            to="/courses"
            className="text-sm font-semibold text-[#0878E8] hover:underline whitespace-nowrap"
          >
            Compare all tracks →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LESSON_GROUPS.map((group) => (
            <div
              key={group.level}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#0878E8]">
                  {group.level} Track · {group.lessons.length} Chapters
                </div>
                <h3 className="font-display text-xl font-bold text-[#10243A]">{group.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {group.level === 'Beginner' &&
                    'Build a rock-solid foundation covering variables, lists, operators, strings, conditions, loops, functions, and OOP.'}
                  {group.level === 'Intermediate' &&
                    'Master dictionaries, modules, file I/O, generators, comprehensions, lambdas, regex, and exception handling.'}
                  {group.level === 'Advanced' &&
                    'Level up with sets, JSON serialization, partial functions, introspection, closures, decorators, and CSV parsing.'}
                </p>
              </div>
              <Link
                to={`/lessons/${group.lessons[0].slug}`}
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#F4F6FA] hover:bg-[#0878E8] text-[#10243A] hover:text-white text-sm font-semibold transition-colors"
              >
                <span>Start {group.level} Track</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        {/* Companion School Cards: Learn HTML School & Learn CSS School */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-[#F4F6FA] border border-slate-200 shrink-0">
                <Html5ShieldIcon size={34} />
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[#E34F26]">
                  HTML5 · 48 Interactive Chapters
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#10243A]">
                  Learn HTML School
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Learn HTML from beginner to advanced. Explore interactive tutorials, write HTML
                  code, build webpages, and practice with live previews.
                </p>
              </div>
            </div>
            <div>
              <a
                href="./learn-html-school.html"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#E34F26] text-white text-sm font-semibold hover:bg-[#c8411c] transition-colors whitespace-nowrap"
              >
                <span>Start Learning HTML</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-[#F4F6FA] border border-slate-200 shrink-0">
                <Css3ShieldIcon size={34} />
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[#1572B6]">
                  CSS3 · 55 Interactive Chapters &amp; 10 Projects
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#10243A]">
                  Learn CSS School
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Learn CSS from beginner to advanced. Style modern websites, practice Flexbox and
                  CSS Grid, explore interactive examples, and preview designs live.
                </p>
              </div>
            </div>
            <div>
              <a
                href="./learn-css-school.html"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#1572B6] text-white text-sm font-semibold hover:bg-[#0f5c96] transition-colors whitespace-nowrap"
              >
                <span>Start Learning CSS</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Beginner Learning Roadmap */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10243A]">
              Beginner Python Roadmap
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Your first 10 step-by-step milestones from zero coding experience to Object-Oriented
              Programming.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {beginnerRoadmap.map((lesson) => (
              <Link
                key={lesson.slug}
                to={`/lessons/${lesson.slug}`}
                className="group border border-slate-200 rounded-xl p-4 hover:border-[#0878E8] hover:bg-[#0878E8]/[0.03] transition-colors space-y-1.5"
              >
                <div className="text-xs font-semibold text-[#0878E8] tabular-nums">
                  Step {String(lesson.number).padStart(2, '0')}
                </div>
                <div className="font-display font-semibold text-sm text-[#10243A] group-hover:text-[#0878E8]">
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

      {/* Popular Lessons */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10243A]">
              Popular Lessons
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Jump directly into the most frequently practiced chapters.
            </p>
          </div>
          <Link
            to="/tutorials"
            className="text-sm font-semibold text-[#0878E8] hover:underline whitespace-nowrap"
          >
            View all 27 lessons →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularLessons.map((lesson) => (
            <Link
              key={lesson.slug}
              to={`/lessons/${lesson.slug}`}
              className="bg-white border border-slate-200 rounded-xl p-5 hover:border-[#0878E8] transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="text-xs text-slate-500">
                  Chapter {lesson.number} · {lesson.level}
                </div>
                <h3 className="font-display text-lg font-bold text-[#10243A]">{lesson.title}</h3>
                <p className="text-sm text-slate-600 line-clamp-2">{lesson.introduction}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0878E8]">
                Open Lesson <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Learn Python School & Benefits */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#10243A] text-white rounded-2xl p-6 sm:p-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Why Learn Python School?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Built for clear conceptual understanding and active coding practice rather than passive
              video watching.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-2.5">
              <Terminal className="w-5 h-5 text-[#19C37D]" />
              <h3 className="font-display font-bold text-base">Real Browser Execution</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Powered by Pyodide WebAssembly so you get genuine Python 3 tracebacks, modules, and
                file I/O.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#19C37D]" />
              <h3 className="font-display font-bold text-base">Test-Driven Exercises</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Every chapter includes 2 hands-on coding exercises graded by real Python test
                assertions.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-2.5">
              <Layers className="w-5 h-5 text-[#0878E8]" />
              <h3 className="font-display font-bold text-base">Complete 27-Step Path</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Covers fundamentals, OOP, comprehensions, closures, decorators, and CSV parsing in
                logical sequence.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-2.5">
              <Award className="w-5 h-5 text-[#19C37D]" />
              <h3 className="font-display font-bold text-base">Dashboard & Certificates</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Track completed chapters and quiz scores locally or with a free student account, and
                print your certificate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0878E8]">
            <Compass className="w-4 h-4" />
            <span>Student Questions</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10243A]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-display font-semibold text-[#10243A] hover:bg-slate-50 transition-colors"
                >
                  <span>{item.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
