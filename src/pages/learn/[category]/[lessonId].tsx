import { useEffect, useRef, useState } from 'react';

import { useNavigate, useParams } from 'react-router-dom';

import { AnimatePresence, motion } from 'framer-motion';

import { Teki } from '@/components/mascot/teki';
import { FillInBlank } from '@/components/quiz/fill-in-blank';
import { MultipleChoice } from '@/components/quiz/multiple-choice';
import { QuizFeedback } from '@/components/quiz/quiz-feedback';
import { SessionResult } from '@/components/quiz/session-result';
import { TrueFalse } from '@/components/quiz/true-false';
import { useLesson } from '@/hooks/use-lesson';
import { useSessionStore } from '@/store/session-store';

export default function LessonPage() {
  const { category = '', lessonId = '' } = useParams();
  const navigate = useNavigate();

  const {
    found,
    currentQuestion,
    currentIndex,
    totalQuestions,
    phase,
    answers,
    handleAnswer,
    handleContinue,
    finishSession,
  } = useLesson(category, lessonId);

  // Finalize session exactly once when phase transitions to 'complete'
  const finalizedRef = useRef(false);
  const [sessionResult, setSessionResult] = useState<ReturnType<typeof finishSession>>(undefined);

  useEffect(() => {
    if (phase === 'complete' && !finalizedRef.current) {
      finalizedRef.current = true;
      setSessionResult(finishSession());
    }
  }, [phase, finishSession]);

  // Cleanup on unmount only
  useEffect(() => {
    return () => {
      useSessionStore.getState().resetSession();
    };
  }, []);

  if (!found) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
        <Teki mood="sad" size={80} />
        <div>
          <p className="font-display text-lg font-bold text-foreground">레슨을 찾을 수 없습니다</p>
          <p className="mt-1 text-sm text-muted-foreground">다른 레슨을 찾아볼까요?</p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/learn')}
          className="text-sm font-semibold text-primary"
        >
          학습 페이지로 돌아가기
        </button>
      </div>
    );
  }

  if (phase === 'complete' && sessionResult) {
    return (
      <SessionResult
        answers={answers}
        totalQuestions={totalQuestions}
        xpEarned={sessionResult.xpEarned}
      />
    );
  }

  if (!currentQuestion) return null;

  const feedbackResult =
    phase === 'feedback'
      ? (answers[answers.length - 1]?.correct ? 'correct' : 'incorrect')
      : null;

  return (
    <div className="relative flex flex-1 flex-col">
      {/* Question counter */}
      <div className="px-5 pt-2">
        <p className="text-xs font-medium text-muted-foreground">
          {currentIndex + 1} / {totalQuestions}
        </p>
      </div>

      {/* Question with transition */}
      <div className="flex flex-1 flex-col px-5 py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {currentQuestion.type === 'multiple-choice' && (
              <MultipleChoice question={currentQuestion} onAnswer={handleAnswer} />
            )}
            {currentQuestion.type === 'true-false' && (
              <TrueFalse question={currentQuestion} onAnswer={handleAnswer} />
            )}
            {currentQuestion.type === 'fill-in-blank' && (
              <FillInBlank question={currentQuestion} onAnswer={handleAnswer} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Feedback bar */}
      <QuizFeedback
        result={feedbackResult}
        explanation={currentQuestion.explanation}
        onContinue={handleContinue}
      />
    </div>
  );
}
