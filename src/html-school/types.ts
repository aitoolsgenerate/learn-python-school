export type HtmlLessonLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type HtmlTopicCategory =
  | 'HTML5'
  | 'HTML Basics'
  | 'Forms & Inputs'
  | 'Semantic HTML'
  | 'Media & Graphics'
  | 'HTML5 APIs'
  | 'SEO & Accessibility';

export interface HtmlExample {
  title: string;
  description: string;
  code: string;
  explanation: string;
}

export interface HtmlExerciseCheck {
  /** CSS selector to verify exists in parsed document */
  selector: string;
  /** Optional minimum count of matching elements */
  minCount?: number;
  /** Optional attribute check on first matched element */
  attr?: { name: string; value?: string; nonEmpty?: boolean };
  /** Optional case-insensitive text substring required */
  textIncludes?: string;
  /** Human-readable description shown if assertion fails */
  message: string;
}

export interface HtmlExercise {
  id: string;
  title: string;
  prompt: string;
  starterCode: string;
  solutionCode: string;
  hint: string;
  checks: HtmlExerciseCheck[];
  /** Optional raw code requirement (e.g. DOCTYPE or HTML comment check) */
  rawMustInclude?: { pattern: string; message: string }[];
  explanation: string;
}

export interface HtmlQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface HtmlLesson {
  number: number;
  slug: string;
  title: string;
  level: HtmlLessonLevel;
  topicCategory: HtmlTopicCategory;
  estimatedMinutes: number;
  whatYouWillLearn: string[];
  introduction: string;
  detailedExplanation: string[];
  syntaxTitle: string;
  syntaxCode: string;
  syntaxNotes: string[];
  examples: HtmlExample[];
  starterCode: string;
  editorExplanation: string;
  exercises: HtmlExercise[];
  quiz: HtmlQuizQuestion[];
}

export interface HtmlProgressState {
  completedLessons: string[];
  recentLessons: string[];
  solvedExercises: Record<string, string[]>;
  quizScores: Record<string, { score: number; total: number }>;
}
