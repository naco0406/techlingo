import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface LessonProgress {
  completed: boolean;
  bestScore: number;
  bestAccuracy: number;
  attempts: number;
}

interface ProgressState {
  /** lessonProgress["basic-cs/big-o"] → progress */
  lessonProgress: Record<string, LessonProgress>;

  completeLesson: (categoryId: string, lessonId: string, score: number, accuracy: number) => void;
  isLessonCompleted: (categoryId: string, lessonId: string) => boolean;
  getLessonProgress: (categoryId: string, lessonId: string) => LessonProgress | undefined;
  getCompletedCount: (categoryId: string) => number;
  resetProgress: () => void;
}

function key(categoryId: string, lessonId: string): string {
  return `${categoryId}/${lessonId}`;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      lessonProgress: {},

      completeLesson: (categoryId, lessonId, score, accuracy) =>
        set((s) => {
          const k = key(categoryId, lessonId);
          const prev = s.lessonProgress[k];
          return {
            lessonProgress: {
              ...s.lessonProgress,
              [k]: {
                completed: true,
                bestScore: Math.max(prev?.bestScore ?? 0, score),
                bestAccuracy: Math.max(prev?.bestAccuracy ?? 0, accuracy),
                attempts: (prev?.attempts ?? 0) + 1,
              },
            },
          };
        }),

      isLessonCompleted: (categoryId, lessonId) =>
        get().lessonProgress[key(categoryId, lessonId)]?.completed ?? false,

      getLessonProgress: (categoryId, lessonId) =>
        get().lessonProgress[key(categoryId, lessonId)],

      getCompletedCount: (categoryId) => {
        const prefix = `${categoryId}/`;
        return Object.entries(get().lessonProgress).filter(
          ([k, v]) => k.startsWith(prefix) && v.completed,
        ).length;
      },

      resetProgress: () => set({ lessonProgress: {} }),
    }),
    { name: 'techlingo-progress' },
  ),
);
