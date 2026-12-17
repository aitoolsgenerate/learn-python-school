export type CssLessonLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type CssTopicCategory =
  | 'CSS Basics'
  | 'Box Model & Typography'
  | 'Layout & Positioning'
  | 'Selectors & Visual Effects'
  | 'Flexbox & Grid'
  | 'Responsive & Transforms'
  | 'Architecture & Accessibility';

export interface CssExerciseCheck {
  /** CSS selector to match inside parsed student stylesheet (e.g. "h1", ".card:hover", "@media") */
  selector: string;
  /** CSS property name (lowercase, e.g. "color", "text-align") */
  property: string;
  /** Optional list of accepted value substrings / normalized values */
  acceptedValues?: string[];
  /** Optional regex pattern tested against the declaration value */
  valuePattern?: string;
  /** Human-readable check error message */
  message: string;
}

export interface CssExercise {
  id: string;
  title: string;
  prompt: string;
  starterHtml: string;
  starterCss: string;
  solutionCss: string;
  hint: string;
  checks: CssExerciseCheck[];
  /** Optional raw CSS regex check (e.g. CSS comment or @keyframes or !important) */
  rawMustInclude?: { pattern: string; message: string }[];
  explanation: string;
}

export interface CssQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CssLesson {
  number: number;
  slug: string;
  title: string;
  level: CssLessonLevel;
  topicCategory: CssTopicCategory;
  estimatedMinutes: number;
  whatYouWillLearn: string[];
  introduction: string;
  detailedExplanation: string[];
  syntaxTitle: string;
  syntaxCode: string;
  syntaxNotes: string[];
  htmlExample: string;
  cssExample: string;
  editorExplanation: string;
  exercises: CssExercise[];
  quiz: CssQuizQuestion[];
}

export interface CssProject {
  number: number;
  slug: string;
  title: string;
  difficulty: CssLessonLevel;
  description: string;
  steps: string[];
  starterHtml: string;
  starterCss: string;
  completedHtml: string;
  completedCss: string;
}

export interface CssProgressState {
  completedLessons: string[];
  recentLessons: string[];
  solvedExercises: Record<string, string[]>;
  quizScores: Record<string, { score: number; total: number }>;
  completedProjects: string[];
  studentName: string;
}
