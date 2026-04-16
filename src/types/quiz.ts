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
