export type CategoryId =
  | 'general-knowledge'
  | 'technology'
  | 'science'
  | 'programming';

export type AppView = 'home' | 'quiz' | 'results' | 'review';

export interface Question {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctAnswer: string;
  explanation: string;
}

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  shortDescription: string;
  durationSeconds: number;
  imageUrl: string;
  imageAlt: string;
  difficultyLabel: string;
  questions: Question[];
}

export interface AnswerReviewItem {
  question: Question;
  selectedAnswer: string | null;
  isCorrect: boolean;
  isUnanswered: boolean;
}

export interface QuizResult {
  id: string;
  categoryId: CategoryId;
  categoryName: string;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unansweredQuestions: number;
  score: number;
  percentage: number;
  timeTakenSeconds: number;
  timeLimitSeconds: number;
  autoSubmitted: boolean;
  completedAt: string;
  reviewItems: AnswerReviewItem[];
}

export interface QuizAttempt {
  id: string;
  categoryId: CategoryId;
  categoryName: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unansweredQuestions: number;
  timeTakenSeconds: number;
  autoSubmitted: boolean;
  completedAt: string;
}

export interface PerformanceFeedback {
  label: string;
  message: string;
  tone: 'excellent' | 'great' | 'good' | 'practice';
}
