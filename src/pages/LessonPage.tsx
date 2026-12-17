import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  BookOpen,
  Code2,
} from 'lucide-react';
import { getAdjacentLessons, getLessonBySlug } from '../data/lessons';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { LessonSidebar } from '../components/LessonSidebar';
import { CodeSnippetBlock } from '../components/PythonSyntaxHighlighter';
import { PythonEditor } from '../components/PythonEditor';
import { LessonExercisesAndQuiz } from '../components/LessonExercisesAndQuiz';
import { useAuthProgress } from '../context/AuthProgressContext';
import { usePageMeta } from '../utils/seo';

export function LessonPage() {
  const { slug } = useParams<{ slug: string }>();
  const lesson = slug ? getLessonBySlug(slug) : undefined;
  const { prev, next } = slug ? getAdjacentLessons(slug) : { prev: null, next: null };

  const { progress, markLessonVisited, toggleLessonComplete } = useAuthProgress();
  const [editorInjectedCode, setEditorInjectedCode] = useState<string | null>(null);

  usePageMeta(
    lesson
      ? `${lesson.title} – Learn Python School`
      : 'Lesson Not Found – Learn Python School',
    lesson
      ? `${lesson.introduction.slice(0, 145)}...`
      : 'Browse our 27 interactive Python programming lessons.'
  );

  useEffect(() => {
    if (lesson) {
      void markLessonVisited(lesson.slug);
      setEditorInjectedCode(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [lesson?.slug, markLessonVisited]);

  if (!lesson) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-lg mx-auto bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold text-[#10243A]">Lesson Not Found</h1>
          <p className="text-sm text-slate-600">
            The requested Python chapter does not exist. Explore all 27 lessons in our curriculum.
          </p>
          <Link
            to="/tutorials"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0878E8] text-white text-sm font-semibold hover:bg-[#0663C2] transition-colors"
          >
            Browse All Tutorials
          </Link>
        </div>
      </div>
    );
  }

  const isCompleted = progress.completedLessons.includes(lesson.slug);

  const handleLoadInEditor = (snippet: string) => {
    setEditorInjectedCode(snippet);
    const editorEl = document.getElementById('interactive-editor-section');
    editorEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pb-16">
      <AdPlaceholder />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left / Main Content Area (~75% -> 9 cols) */}
          <main className="lg:col-span-9 space-y-8 min-w-0">
            {/* Lesson Header Card */}
            <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
                    <span className="font-semibold text-[#0878E8] tabular-nums">
                      Chapter {lesson.number} of 27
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
                  onClick={() => void toggleLessonComplete(lesson.slug)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                    isCompleted
                      ? 'bg-[#19C37D]/10 border-[#19C37D] text-[#0F5132]'
                      : 'bg-white border-slate-300 text-[#10243A] hover:border-[#0878E8] hover:text-[#0878E8]'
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

              {/* 2. What You Will Learn */}
              <section aria-labelledby="wyl-heading" className="bg-[#F4F6FA] rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-[#10243A]">
                  <BookOpen className="w-4 h-4 text-[#0878E8]" />
                  <h2 id="wyl-heading" className="font-display text-base font-bold">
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

              {/* 3. Introduction */}
              <section aria-labelledby="intro-heading" className="space-y-3">
                <h2 id="intro-heading" className="font-display text-xl font-bold text-[#10243A]">
                  Introduction
                </h2>
                <p className="text-base text-slate-700 leading-relaxed">{lesson.introduction}</p>
              </section>

              {/* 4. Detailed Explanation */}
              <section aria-labelledby="explanation-heading" className="space-y-3">
                <h2 id="explanation-heading" className="font-display text-xl font-bold text-[#10243A]">
                  Detailed Explanation
                </h2>
                <div className="space-y-3 text-base text-slate-700 leading-relaxed">
                  {lesson.detailedExplanation.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </section>

              {/* 5. Syntax Explanation */}
              <section aria-labelledby="syntax-heading" className="space-y-4">
                <h2 id="syntax-heading" className="font-display text-xl font-bold text-[#10243A]">
                  Syntax Explanation: {lesson.syntaxTitle}
                </h2>
                <CodeSnippetBlock
                  code={lesson.syntaxCode}
                  title="syntax_reference.py"
                  onTryInEditor={handleLoadInEditor}
                />
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-700">
                  {lesson.syntaxNotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              </section>

              {/* 6. Python Code Examples */}
              <section aria-labelledby="examples-heading" className="space-y-6 pt-2">
                <h2 id="examples-heading" className="font-display text-xl font-bold text-[#10243A]">
                  Python Code Examples
                </h2>
                <div className="space-y-6">
                  {lesson.examples.map((ex, idx) => (
                    <div key={idx} className="space-y-3 border-t border-slate-100 pt-5 first:border-t-0 first:pt-0">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#10243A]">
                          Example {idx + 1}: {ex.title}
                        </h3>
                        <p className="text-sm text-slate-600 mt-1">{ex.description}</p>
                      </div>
                      <CodeSnippetBlock
                        code={ex.code}
                        title={`example_${idx + 1}.py`}
                        onTryInEditor={handleLoadInEditor}
                      />
                      <div className="rounded-lg bg-[#F4F6FA] border border-slate-200 p-3.5 space-y-1">
                        <div className="text-xs font-semibold text-slate-500">Expected Output</div>
                        <pre className="font-mono text-xs sm:text-[13px] text-[#10243A] whitespace-pre-wrap">
                          {ex.expectedOutput}
                        </pre>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{ex.explanation}</p>
                    </div>
                  ))}
                </div>
              </section>
            </article>

            {/* 7-13. Interactive Python Code Editor & Output Console */}
            <section
              id="interactive-editor-section"
              aria-labelledby="editor-heading"
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Code2 className="w-5 h-5 text-[#0878E8]" />
                  <h2 id="editor-heading" className="font-display text-2xl font-bold text-[#10243A]">
                    Interactive Python Code Editor
                  </h2>
                </div>
                <span className="text-xs text-slate-500">
                  Real Python 3 executed in your browser via WebAssembly
                </span>
              </div>
              <p className="text-sm text-slate-600">
                Modify the code below and click <strong>Run Code</strong> to see live Python
                execution, or click <strong>Explain Code</strong> for a guided breakdown.
              </p>

              <PythonEditor
                initialCode={lesson.editorStarterCode}
                externalCode={editorInjectedCode}
                title={`${lesson.slug.replace(/-/g, '_')}.py`}
                expectedOutput={lesson.editorExpectedOutput}
                explanationText={lesson.editorExplanation}
                minHeightClass="h-64"
              />
            </section>

            {/* Practice Exercises & Quiz */}
            <LessonExercisesAndQuiz
              lessonSlug={lesson.slug}
              exercises={lesson.exercises}
              quiz={lesson.quiz}
            />

            {/* 14-15. Previous & Next Tutorial Navigation */}
            <nav
              aria-label="Lesson navigation"
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-5"
            >
              {prev ? (
                <Link
                  to={`/lessons/${prev.slug}`}
                  className="inline-flex items-center gap-3 px-4 py-3 rounded-lg border border-slate-200 hover:border-[#0878E8] hover:bg-[#0878E8]/5 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 text-[#0878E8] shrink-0" />
                  <div className="text-left">
                    <div className="text-xs text-slate-500">Previous Tutorial</div>
                    <div className="text-sm font-semibold text-[#10243A]">
                      {prev.number}. {prev.title}
                    </div>
                  </div>
                </Link>
              ) : (
                <Link
                  to="/tutorials"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-slate-200 hover:border-[#0878E8] text-sm font-medium text-slate-700"
                >
                  <ArrowLeft className="w-4 h-4 text-[#0878E8]" />
                  <span>All Tutorials</span>
                </Link>
              )}

              <button
                type="button"
                onClick={() => void toggleLessonComplete(lesson.slug, true)}
                className="px-4 py-2.5 rounded-lg bg-[#19C37D]/15 text-[#0F5132] text-sm font-semibold hover:bg-[#19C37D]/25 transition-colors whitespace-nowrap"
              >
                {isCompleted ? 'Lesson Completed' : 'Complete Lesson'}
              </button>

              {next ? (
                <Link
                  to={`/lessons/${next.slug}`}
                  className="inline-flex items-center justify-end gap-3 px-4 py-3 rounded-lg bg-[#0878E8] text-white hover:bg-[#0663C2] transition-colors"
                >
                  <div className="text-right">
                    <div className="text-xs text-white/80">Next Tutorial</div>
                    <div className="text-sm font-semibold">
                      {next.number}. {next.title}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              ) : (
                <Link
                  to="/resources/datacamp"
                  className="inline-flex items-center justify-end gap-3 px-4 py-3 rounded-lg bg-[#0878E8] text-white hover:bg-[#0663C2] transition-colors"
                >
                  <div className="text-right">
                    <div className="text-xs text-white/80">Next Section</div>
                    <div className="text-sm font-semibold">28. DataCamp Resources</div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              )}
            </nav>
          </main>

          {/* Right Sidebar (~25% -> 3 cols) */}
          <div className="lg:col-span-3">
            <LessonSidebar currentSlug={lesson.slug} />
          </div>
        </div>
      </div>
    </div>
  );
}
