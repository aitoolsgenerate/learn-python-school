import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  LogOut,
  MailCheck,
  User as UserIcon,
  ArrowRight,
} from 'lucide-react';
import { ALL_LESSONS, LESSONS_BY_SLUG, TOTAL_CORE_LESSONS } from '../data/lessons';
import { useAuthProgress } from '../context/AuthProgressContext';
import { usePageMeta } from '../utils/seo';

export function DashboardPage() {
  usePageMeta(
    'Student Dashboard – Learn Python School',
    'Track your Python learning progress, completed chapters, quiz scores, and earned certificates.'
  );

  const {
    user,
    progress,
    certificates,
    syncNotice,
    logout,
    resendVerificationEmail,
    updateStudentDisplayName,
    toggleLessonComplete,
  } = useAuthProgress();

  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(user?.displayName || '');
  const [profileFeedback, setProfileFeedback] = useState<string | null>(null);

  const completedValid = progress.completedLessons.filter((slug) => Boolean(LESSONS_BY_SLUG[slug]));
  const completedCount = completedValid.length;
  const remainingCount = Math.max(0, TOTAL_CORE_LESSONS - completedCount);
  const percentage = Math.round((completedCount / TOTAL_CORE_LESSONS) * 100);
  const isCourseFinished = completedCount >= TOTAL_CORE_LESSONS;

  const recentLessons = progress.recentLessons
    .map((slug) => LESSONS_BY_SLUG[slug])
    .filter(Boolean);

  const quizEntries = Object.values(progress.lessonProgress).filter(
    (lp) => lp.quizTotal > 0 && Boolean(LESSONS_BY_SLUG[lp.lessonSlug])
  );

  const totalQuizEarned = quizEntries.reduce((acc, q) => acc + q.quizScore, 0);
  const totalQuizPossible = quizEntries.reduce((acc, q) => acc + q.quizTotal, 0);

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateStudentDisplayName(nameInput);
    setEditingName(false);
    setProfileFeedback('Profile name updated.');
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header & Student Profile Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium text-[#0878E8]">
            <UserIcon className="w-4 h-4" />
            <span>{user ? 'Authenticated Student Account' : 'Guest Mode (Saved Locally)'}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#10243A]">
            {user ? `Welcome back, ${user.displayName || user.email}` : 'Student Dashboard'}
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            {user
              ? `Signed in as ${user.email}. Your completed lessons, exercise checks, and quiz scores sync automatically.`
              : 'Your learning progress is saved automatically in this browser. Sign in or create a free account to sync progress across devices.'}
          </p>
          {syncNotice && (
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2.5">
              <span>{syncNotice}</span>
              <button
                type="button"
                onClick={() => void resendVerificationEmail()}
                className="inline-flex items-center gap-1 font-semibold underline"
              >
                <MailCheck className="w-3.5 h-3.5" />
                Resend Verification Email
              </button>
            </div>
          )}
          {profileFeedback && (
            <p className="text-xs font-medium text-[#118A56]">{profileFeedback}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {user ? (
            <>
              {!editingName ? (
                <button
                  type="button"
                  onClick={() => {
                    setNameInput(user.displayName || '');
                    setEditingName(true);
                  }}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-[#10243A] hover:bg-slate-50 whitespace-nowrap"
                >
                  Edit Name
                </button>
              ) : (
                <form onSubmit={(e) => void handleSaveName(e)} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Full name"
                    required
                    className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-lg bg-[#0878E8] text-white text-sm font-semibold"
                  >
                    Save
                  </button>
                </form>
              )}
              <button
                type="button"
                onClick={() => void logout()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 text-sm font-medium whitespace-nowrap"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-[#10243A] hover:bg-slate-50 whitespace-nowrap"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2.5 rounded-lg bg-[#0878E8] text-white text-sm font-semibold hover:bg-[#0663C2] whitespace-nowrap"
              >
                Create Account
              </Link>
            </>
          )}
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="text-xs font-medium text-slate-500">Total Lessons</div>
          <div className="font-display text-3xl font-bold text-[#10243A] tabular-nums">
            {TOTAL_CORE_LESSONS}
          </div>
          <div className="text-xs text-slate-500">Core Python chapters</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="text-xs font-medium text-slate-500">Completed Lessons</div>
          <div className="font-display text-3xl font-bold text-[#19C37D] tabular-nums">
            {completedCount}
          </div>
          <div className="text-xs text-slate-500">Marked complete</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="text-xs font-medium text-slate-500">Remaining Lessons</div>
          <div className="font-display text-3xl font-bold text-[#10243A] tabular-nums">
            {remainingCount}
          </div>
          <div className="text-xs text-slate-500">Left to graduate</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="text-xs font-medium text-slate-500">Course Status</div>
          <div className="font-display text-xl sm:text-2xl font-bold text-[#0878E8] pt-1">
            {isCourseFinished ? 'Completed' : completedCount > 0 ? 'In Progress' : 'Not Started'}
          </div>
          <div className="text-xs text-slate-500 tabular-nums">{percentage}% overall progress</div>
        </div>
      </div>

      {/* Visual Progress Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-[#10243A]">
            Overall Learning Progress
          </h2>
          <span className="text-sm font-semibold text-[#0878E8] tabular-nums">{percentage}%</span>
        </div>
        <div className="w-full h-3.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-[#19C37D] transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-slate-600">
          <span>
            {isCourseFinished
              ? 'All 27 lessons completed! Your course certificate is ready.'
              : `Complete ${remainingCount} more lesson${remainingCount === 1 ? '' : 's'} to unlock your certificate.`}
          </span>
          <Link to="/certificates" className="font-semibold text-[#0878E8] hover:underline">
            {certificates.length > 0 ? 'View My Certificates →' : 'Go to Certificates →'}
          </Link>
        </div>
      </div>

      {/* Recently Visited + Quiz Scores */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#0878E8]" />
            <h2 className="font-display text-lg font-bold text-[#10243A]">
              Recently Visited Lessons
            </h2>
          </div>

          {recentLessons.length === 0 ? (
            <div className="text-sm text-slate-500 py-4 space-y-3">
              <p>You have not opened any chapters yet.</p>
              <Link
                to="/lessons/hello-world"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0878E8] hover:underline"
              >
                Start with Lesson 1: Hello, World! <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentLessons.slice(0, 6).map((lesson) => (
                <li key={lesson.slug} className="py-3 flex items-center justify-between gap-3">
                  <Link
                    to={`/lessons/${lesson.slug}`}
                    className="text-sm font-medium text-[#10243A] hover:text-[#0878E8] truncate"
                  >
                    {lesson.number}. {lesson.title}
                  </Link>
                  <span className="text-xs text-slate-500 shrink-0">{lesson.level}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#19C37D]" />
              <h2 className="font-display text-lg font-bold text-[#10243A]">Quiz Scores</h2>
            </div>
            {totalQuizPossible > 0 && (
              <span className="text-xs font-semibold text-[#0878E8] tabular-nums">
                Total: {totalQuizEarned} / {totalQuizPossible} (
                {Math.round((totalQuizEarned / totalQuizPossible) * 100)}%)
              </span>
            )}
          </div>

          {quizEntries.length === 0 ? (
            <p className="text-sm text-slate-500 py-4">
              Complete the 3-question quiz at the bottom of any lesson to track your scores here.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 max-h-72 overflow-y-auto pr-1">
              {quizEntries.map((entry) => {
                const lesson = LESSONS_BY_SLUG[entry.lessonSlug];
                if (!lesson) return null;
                return (
                  <li
                    key={entry.lessonSlug}
                    className="py-3 flex items-center justify-between gap-3 text-sm"
                  >
                    <Link
                      to={`/lessons/${lesson.slug}`}
                      className="font-medium text-[#10243A] hover:text-[#0878E8] truncate"
                    >
                      {lesson.number}. {lesson.title}
                    </Link>
                    <span className="font-semibold text-[#118A56] tabular-nums shrink-0">
                      {entry.quizScore} / {entry.quizTotal}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      {/* Full Chapter Progress Checklist */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#0878E8]" />
          <h2 className="font-display text-lg font-bold text-[#10243A]">
            All 27 Chapters Checklist
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {ALL_LESSONS.map((lesson) => {
            const done = completedValid.includes(lesson.slug);
            return (
              <div
                key={lesson.slug}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border border-slate-200"
              >
                <Link
                  to={`/lessons/${lesson.slug}`}
                  className="text-sm font-medium text-[#10243A] hover:text-[#0878E8] truncate"
                >
                  {lesson.number}. {lesson.title}
                </Link>
                <button
                  type="button"
                  onClick={() => void toggleLessonComplete(lesson.slug)}
                  aria-label={`Mark ${lesson.title} as ${done ? 'incomplete' : 'complete'}`}
                  className={`text-xs font-semibold px-2.5 py-1 rounded whitespace-nowrap shrink-0 ${
                    done
                      ? 'bg-[#19C37D]/15 text-[#0F5132]'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {done ? (
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Done
                    </span>
                  ) : (
                    'Mark Done'
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
