import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UserState {
  name: string;
  xp: number;
  streak: number;
  hearts: number;
  maxHearts: number;
  lastActiveDate: string;
  selectedCategory: string;

  addXp: (amount: number) => void;
  loseHeart: () => void;
  refillHearts: () => void;
  checkStreak: () => void;
  setSelectedCategory: (id: string) => void;
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      name: '학습자',
      xp: 0,
      streak: 0,
      hearts: 5,
      maxHearts: 5,
      lastActiveDate: '',
      selectedCategory: 'basic-cs',

      addXp: (amount) =>
        set((s) => ({ xp: s.xp + amount })),

      loseHeart: () =>
        set((s) => ({ hearts: Math.max(0, s.hearts - 1) })),

      refillHearts: () =>
        set((s) => ({ hearts: s.maxHearts })),

      setSelectedCategory: (id) => set({ selectedCategory: id }),

      checkStreak: () => {
        const today = todayStr();
        const { lastActiveDate, streak } = get();

        if (lastActiveDate === today) return;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().slice(0, 10);

        if (lastActiveDate === yesterdayStr) {
          set({ streak: streak + 1, lastActiveDate: today });
        } else if (lastActiveDate === '') {
          set({ streak: 1, lastActiveDate: today });
        } else {
          set({ streak: 1, lastActiveDate: today });
        }
      },
    }),
    { name: 'techlingo-user' },
  ),
);
