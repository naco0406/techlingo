import { useCallback, useEffect } from 'react';

import { getLessonById } from '@/data/curriculum';
import { useLessonContext } from '@/lib/lesson-context';
import { useProgressStore } from '@/store/progress-store';
import { useSessionStore } from '@/store/session-store';
import { useUserStore } from '@/store/user-store';

const XP_PER_CORRECT = 15;
const XP_BONUS_PERFECT = 30;

export function useLesson(categoryId: string, lessonId: string) {
  const data = getLessonById(categoryId, lessonId);
  const lesson = data?.lesson;
  const category = data?.category;

  // Select individual values to avoid full-store reference changes
  const phase = useSessionStore((s) => s.phase);
  const currentIndex = useSessionStore((s) => s.currentIndex);
  const questions = useSessionStore((s) => s.questions);
  const answers = useSessionStore((s) => s.answers);
  const currentQuestion = useSessionStore((s) => s.currentQuestion());
  const hearts = useUserStore((s) => s.hearts);

  const lessonCtx = useLessonContext();

  // Start session on mount
  useEffect(() => {
    if (lesson && phase === 'idle') {
      useSessionStore.getState().startSession(lesson.questions);
      useUserStore.getState().refillHearts();
      lessonCtx.setProgress(0);
      lessonCtx.setHearts(useUserStore.getState().maxHearts);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on mount
  }, [lesson?.id]);

  // Sync progress to TopBar
  useEffect(() => {
    if (phase !== 'idle' && questions.length > 0) {
      lessonCtx.setProgress(Math.round((currentIndex / questions.length) * 100));
    }
  }, [currentIndex, questions.length, phase, lessonCtx]);

  // Sync hearts to TopBar
  useEffect(() => {
    lessonCtx.setHearts(hearts);
  }, [hearts, lessonCtx]);

  const handleAnswer = useCallback((correct: boolean) => {
    useSessionStore.getState().answerCurrent(correct);
    if (!correct) {
      useUserStore.getState().loseHeart();
    }
  }, []);

  const handleContinue = useCallback(() => {
    useSessionStore.getState().nextQuestion();
  }, []);

  const finishSession = useCallback(() => {
    if (!lesson || !category) return undefined;

    const store = useSessionStore.getState();
    const correctCount = store.correctCount();
    const total = store.questions.length;
    const isPerfect = correctCount === total;
    const xpEarned = correctCount * XP_PER_CORRECT + (isPerfect ? XP_BONUS_PERFECT : 0) + lesson.xpReward;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    useUserStore.getState().addXp(xpEarned);
    useUserStore.getState().checkStreak();
    useProgressStore.getState().completeLesson(category.id, lesson.id, xpEarned, accuracy);
    lessonCtx.setProgress(100);

    return { xpEarned, correctCount, total, accuracy, totalTimeMs: store.totalTimeMs() };
  }, [lesson, category, lessonCtx]);

  return {
    lesson,
    category,
    found: !!data,
    currentQuestion,
    currentIndex,
    totalQuestions: questions.length,
    phase,
    answers,
    handleAnswer,
    handleContinue,
    finishSession,
  };
}
