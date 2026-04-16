import { create } from 'zustand';

import type { AnswerRecord, Question } from '@/types/quiz';

interface SessionState {
  questions: Question[];
  currentIndex: number;
  answers: AnswerRecord[];
  phase: 'idle' | 'quiz' | 'feedback' | 'complete';
  sessionStartTime: number;
  questionStartTime: number;

  startSession: (questions: Question[]) => void;
  answerCurrent: (correct: boolean) => void;
  nextQuestion: () => void;
  completeSession: () => void;
  resetSession: () => void;

  currentQuestion: () => Question | undefined;
  progress: () => number;
  correctCount: () => number;
  totalTimeMs: () => number;
}

export const useSessionStore = create<SessionState>()((set, get) => ({
  questions: [],
  currentIndex: 0,
  answers: [],
  phase: 'idle',
  sessionStartTime: 0,
  questionStartTime: 0,

  startSession: (questions) =>
    set({
      questions,
      currentIndex: 0,
      answers: [],
      phase: 'quiz',
      sessionStartTime: Date.now(),
      questionStartTime: Date.now(),
    }),

  answerCurrent: (correct) => {
    const { questions, currentIndex, questionStartTime } = get();
    const q = questions[currentIndex];
    if (!q) return;

    set((s) => ({
      answers: [...s.answers, { questionId: q.id, correct, timeMs: Date.now() - questionStartTime }],
      phase: 'feedback',
    }));
  },

  nextQuestion: () => {
    const { currentIndex, questions } = get();
    if (currentIndex + 1 >= questions.length) {
      set({ phase: 'complete' });
    } else {
      set({
        currentIndex: currentIndex + 1,
        phase: 'quiz',
        questionStartTime: Date.now(),
      });
    }
  },

  completeSession: () => set({ phase: 'complete' }),

  resetSession: () =>
    set({
      questions: [],
      currentIndex: 0,
      answers: [],
      phase: 'idle',
      sessionStartTime: 0,
      questionStartTime: 0,
    }),

  currentQuestion: () => {
    const { questions, currentIndex } = get();
    return questions[currentIndex];
  },

  progress: () => {
    const { currentIndex, questions } = get();
    if (questions.length === 0) return 0;
    return Math.round((currentIndex / questions.length) * 100);
  },

  correctCount: () => get().answers.filter((a) => a.correct).length,

  totalTimeMs: () => get().answers.reduce((sum, a) => sum + a.timeMs, 0),
}));
