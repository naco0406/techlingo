export interface BaseQuestion {
  id: string;
  type: 'multiple-choice' | 'true-false' | 'fill-in-blank';
  question: string;
  codeSnippet?: string;
  explanation: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple-choice';
  options: string[];
  correctIndex: number;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true-false';
  correctAnswer: boolean;
}

export interface FillInBlankQuestion extends BaseQuestion {
  type: 'fill-in-blank';
  codeTemplate: string;
  options: string[];
  correctOption: string;
}

export type Question = MultipleChoiceQuestion | TrueFalseQuestion | FillInBlankQuestion;

export interface AnswerRecord {
  questionId: string;
  correct: boolean;
  timeMs: number;
}

/* ── Curriculum ─────────────────────────────────────────────── */

export interface Lesson {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  order: number;
  questions: Question[];
  xpReward: number;
}

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: 'primary' | 'warning' | 'success' | 'danger';
  lessons: Lesson[];
}

export type CategoryId = 'basic-cs' | 'frontend' | 'backend' | 'infra';
