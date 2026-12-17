import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Lightbulb,
  Eye,
  EyeOff,
  Send,
  Loader2,
  HelpCircle,
} from 'lucide-react';
import type { CodingExercise, QuizQuestion } from '../types/curriculum';
import { PythonEditor } from './PythonEditor';
import { runExerciseTests, type ExerciseTestResult } from '../lib/pyodideRunner';
import { useAuthProgress } from '../context/AuthProgressContext';

function ExerciseCard({
  lessonSlug,
  exercise,
  index,
  alreadySolved,
  onSolved,
}: {
  lessonSlug: string;
  exercise: CodingExercise;
  index: number;
  alreadySolved: boolean;
  onSolved: () => void;
}) {
  const [code, setCode] = useState(exercise.starterCode);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [checking, setChecking] = useState(false);
  const [testResult, setTestResult] = useState<ExerciseTestResult | null>(null);

  useEffect(() => {
    setCode(exercise.starterCode);
    setShowHint(false);
    setShowSolution(false);
    setTestResult(null);
  }, [lessonSlug, exercise.id, exercise.starterCode]);

  const handleSubmitAnswer = async () => {
    if (checking) return;
    setChecking(true);
    try {
      const res = await runExerciseTests(code, exercise.testCode);
      setTestResult(res);
      if (res.passed) {
        onSolved();
      }
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-lg font-semibold text-[#10243A]">
          Exercise {index + 1}: {exercise.title}
        </h3>
        {alreadySolved && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#118A56]">
            <CheckCircle2 className="w-4 h-4" />
            Passed
          </span>
        )}
      </div>

      <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{exercise.prompt}</p>

      <PythonEditor
        initialCode={exercise.starterCode}
        title={`exercise_${index + 1}.py`}
        explanationText={exercise.explanation}
        minHeightClass="h-48"
        onCodeChange={setCode}
      />

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => void handleSubmitAnswer()}
          disabled={checking}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0878E8] text-white text-sm font-semibold hover:bg-[#0663C2] disabled:opacity-60 transition-colors whitespace-nowrap"
        >
          {checking ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          <span>{checking ? 'Checking Tests...' : 'Submit Answer'}</span>
        </button>

        <button
          type="button"
          onClick={() => setShowHint((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap"
        >
          <Lightbulb className="w-4 h-4 text-amber-500" />
          <span>{showHint ? 'Hide Hint' : 'Beginner Hint'}</span>
        </button>

        <button
          type="button"
          onClick={() => setShowSolution((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap"
        >
          {showSolution ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>{showSolution ? 'Hide Solution' : 'Show Solution'}</span>
        </button>
      </div>

      {/* Automated Test Case Feedback */}
      {testResult && (
        <div
          role="status"
          className={`rounded-lg border p-4 text-sm ${
            testResult.passed
              ? 'bg-[#19C37D]/10 border-[#19C37D]/40 text-[#0F5132]'
              : 'bg-red-50 border-red-200 text-red-900'
          }`}
        >
          <div className="flex items-center gap-2 font-semibold mb-1">
            {testResult.passed ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-[#118A56] shrink-0" />
                <span>Correct Answer — All Test Cases Passed</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>Test Check Failed — Review and Try Again</span>
              </>
            )}
          </div>
          <p className="text-xs sm:text-sm leading-relaxed">{testResult.message}</p>
          {testResult.stdout && (
            <pre className="mt-2 p-2.5 rounded bg-white/80 border border-slate-200 font-mono text-xs text-slate-800 whitespace-pre-wrap">
              {testResult.stdout}
            </pre>
          )}
        </div>
      )}

      {showHint && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <div className="font-semibold mb-1">Hint</div>
          <p>{exercise.hint}</p>
        </div>
      )}

      {showSolution && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
          <div className="text-sm font-semibold text-[#10243A]">Reference Solution</div>
          <pre className="p-3.5 rounded-lg bg-[#0D1B2A] text-slate-100 font-mono text-xs sm:text-[13px] overflow-x-auto leading-6">
            {exercise.solutionCode}
          </pre>
          <p className="text-xs sm:text-sm text-slate-600">{exercise.explanation}</p>
        </div>
      )}
    </div>
  );
}

export function LessonExercisesAndQuiz({
  lessonSlug,
  exercises,
  quiz,
}: {
  lessonSlug: string;
  exercises: CodingExercise[];
  quiz: QuizQuestion[];
}) {
  const { progress, recordExerciseSolved, recordQuizScore } = useAuthProgress();
  const lessonState = progress.lessonProgress[lessonSlug];
  const solvedIds = lessonState?.solvedExercises || [];

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
  }, [lessonSlug]);

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (quizSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleCheckQuiz = () => {
    setQuizSubmitted(true);
    let score = 0;
    for (const q of quiz) {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score++;
      }
    }
    void recordQuizScore(lessonSlug, score, quiz.length);
  };

  const handleRetakeQuiz = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
  };

  const currentScore = quiz.reduce(
    (acc, q) => (selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <div className="space-y-10">
      {/* Practical Coding Exercises */}
      <section aria-labelledby="exercises-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="exercises-heading" className="font-display text-2xl font-bold text-[#10243A]">
            Practice Coding Exercises
          </h2>
          <span className="text-sm text-slate-600 tabular-nums">
            {solvedIds.filter((id) => exercises.some((ex) => ex.id === id)).length} /{' '}
            {exercises.length} exercises passed
          </span>
        </div>

        <div className="space-y-6">
          {exercises.map((exercise, idx) => (
            <ExerciseCard
              key={exercise.id}
              lessonSlug={lessonSlug}
              exercise={exercise}
              index={idx}
              alreadySolved={solvedIds.includes(exercise.id)}
              onSolved={() => void recordExerciseSolved(lessonSlug, exercise.id)}
            />
          ))}
        </div>
      </section>

      {/* Multiple-Choice Quiz */}
      <section
        aria-labelledby="quiz-heading"
        className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 text-[#0878E8]" />
            <h2 id="quiz-heading" className="font-display text-xl sm:text-2xl font-bold text-[#10243A]">
              Lesson Knowledge Quiz
            </h2>
          </div>
          {lessonState && lessonState.quizTotal > 0 && (
            <span className="text-sm font-medium text-slate-600 tabular-nums">
              Best Score: {lessonState.quizScore} / {lessonState.quizTotal}
            </span>
          )}
        </div>

        <div className="space-y-6">
          {quiz.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div key={q.id} className="space-y-3">
                <p className="font-medium text-[#10243A] text-sm sm:text-base">
                  <span className="tabular-nums text-slate-500 mr-1.5">{qIdx + 1}.</span>
                  {q.question}
                </p>

                <div className="grid grid-cols-1 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const isSelected = chosen === oIdx;
                    let optionStyle =
                      'border-slate-200 bg-white text-slate-700 hover:border-[#0878E8]/60';
                    if (quizSubmitted) {
                      if (oIdx === q.correctIndex) {
                        optionStyle =
                          'border-[#19C37D] bg-[#19C37D]/10 text-[#0F5132] font-medium';
                      } else if (isSelected && oIdx !== q.correctIndex) {
                        optionStyle = 'border-red-400 bg-red-50 text-red-900';
                      }
                    } else if (isSelected) {
                      optionStyle =
                        'border-[#0878E8] bg-[#0878E8]/5 text-[#10243A] font-medium';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => handleSelectOption(q.id, oIdx)}
                        disabled={quizSubmitted}
                        className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 ${optionStyle}`}
                      >
                        <span>{opt}</span>
                        {quizSubmitted && oIdx === q.correctIndex && (
                          <CheckCircle2 className="w-4 h-4 text-[#118A56] shrink-0" />
                        )}
                        {quizSubmitted && isSelected && oIdx !== q.correctIndex && (
                          <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <p
                    className={`text-xs sm:text-sm px-3.5 py-2.5 rounded-lg ${
                      isCorrect
                        ? 'bg-[#19C37D]/10 text-[#0F5132]'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <strong>{isCorrect ? 'Correct:' : 'Explanation:'}</strong> {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
          {!quizSubmitted ? (
            <button
              type="button"
              onClick={handleCheckQuiz}
              disabled={Object.keys(selectedAnswers).length < quiz.length}
              className="px-5 py-2.5 rounded-lg bg-[#0878E8] text-white text-sm font-semibold hover:bg-[#0663C2] disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              Check Quiz Answers
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-4">
              <div className="text-sm font-semibold text-[#10243A] tabular-nums">
                Quiz Result: {currentScore} / {quiz.length} correct (
                {Math.round((currentScore / quiz.length) * 100)}%)
              </div>
              <button
                type="button"
                onClick={handleRetakeQuiz}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                Retake Quiz
              </button>
            </div>
          )}
          {!quizSubmitted && Object.keys(selectedAnswers).length < quiz.length && (
            <span className="text-xs text-slate-500">
              Answer all {quiz.length} questions to check your score.
            </span>
          )}
        </div>
      </section>
    </div>
  );
}
