export type LessonLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'External Resource';

export type TopicNavCategory =
  | 'Python'
  | 'Python Basics'
  | 'Data Types'
  | 'Conditions'
  | 'Loops'
  | 'Functions'
  | 'OOP'
  | 'Advanced Python';

export interface LessonExample {
  title: string;
  description: string;
  code: string;
  expectedOutput: string;
  explanation: string;
}

export interface CodingExercise {
  id: string;
  title: string;
  prompt: string;
  starterCode: string;
  solutionCode: string;
  hint: string;
  /** Python test code executed after student code; prints PASS_ALL or raises AssertionError */
  testCode: string;
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  number: number;
  slug: string;
  title: string;
  level: LessonLevel;
  topicCategory: TopicNavCategory;
  estimatedMinutes: number;
  whatYouWillLearn: string[];
  introduction: string;
  detailedExplanation: string[];
  syntaxTitle: string;
  syntaxCode: string;
  syntaxNotes: string[];
  examples: LessonExample[];
  editorStarterCode: string;
  editorExpectedOutput: string;
  editorExplanation: string;
  exercises: CodingExercise[];
  quiz: QuizQuestion[];
}

export interface LessonProgressRecord {
  lessonSlug: string;
  completed: boolean;
  solvedExercises: string[];
  quizScore: number;
  quizTotal: number;
  updatedAt?: string;
}

export interface StudentProgressState {
  completedLessons: string[];
  recentLessons: string[];
  lessonProgress: Record<string, LessonProgressRecord>;
}

export interface CertificateRecord {
  certificateId: string;
  studentName: string;
  courseName: string;
  completionDate: string;
  lessonsCompleted: number;
}
