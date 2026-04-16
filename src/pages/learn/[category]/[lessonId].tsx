import { useCallback, useEffect, useRef, useState } from 'react';

import { useParams } from 'react-router-dom';

import { AnimatePresence, motion } from 'framer-motion';

import { FillInBlank } from '@/components/quiz/fill-in-blank';
import { MultipleChoice } from '@/components/quiz/multiple-choice';
import { QuizFeedback } from '@/components/quiz/quiz-feedback';
import { SessionResult } from '@/components/quiz/session-result';
import { TrueFalse } from '@/components/quiz/true-false';
import { useLessonContext } from '@/lib/lesson-context';
import type { AnswerRecord, Question } from '@/types/quiz';

/* ── Mock questions ─────────────────────────────────────────── */

const mockQuestions: Question[] = [
  {
    id: 'q1',
    type: 'multiple-choice',
    question: '배열에서 특정 인덱스의 요소에 접근하는 시간 복잡도는?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctIndex: 0,
    explanation: '배열은 연속된 메모리 공간을 사용하므로 인덱스로 직접 접근 가능합니다.',
  },
  {
    id: 'q2',
    type: 'true-false',
    question: '스택(Stack)은 FIFO(First In, First Out) 자료구조이다.',
    correctAnswer: false,
    explanation: '스택은 LIFO(Last In, First Out) 구조입니다. FIFO는 큐(Queue)의 특성이에요.',
  },
  {
    id: 'q3',
    type: 'fill-in-blank',
    question: '해시 테이블에서 키를 저장 위치로 변환하는 함수는?',
    codeTemplate: 'index = ___(key) % table_size',
    options: ['hash', 'sort', 'search', 'map'],
    correctOption: 'hash',
    explanation: '해시 함수(hash function)는 키를 고정 크기의 값으로 변환합니다.',
  },
  {
    id: 'q4',
    type: 'multiple-choice',
    question: '다음 코드의 출력값은?',
    codeSnippet: 'const arr = [1, 2, 3];\nconsole.log(arr.pop());',
    options: ['1', '2', '3', 'undefined'],
    correctIndex: 2,
    explanation: 'pop()은 배열의 마지막 요소를 제거하고 반환합니다.',
  },
  {
    id: 'q5',
    type: 'true-false',
    question: '이진 탐색(Binary Search)의 시간 복잡도는 O(log n)이다.',
    correctAnswer: true,
    explanation: '이진 탐색은 매 단계마다 탐색 범위를 절반으로 줄여 O(log n)입니다.',
  },
  {
    id: 'q6',
    type: 'fill-in-blank',
    question: '연결 리스트에서 새 노드를 만들 때 사용하는 키워드는?',
    codeTemplate: 'const node = ___ ListNode(value);',
    options: ['new', 'create', 'make', 'init'],
    correctOption: 'new',
    explanation: 'JavaScript에서 new 키워드로 클래스 인스턴스를 생성합니다.',
  },
  {
    id: 'q7',
    type: 'multiple-choice',
    question: '재귀 함수에서 반드시 필요한 것은?',
    options: ['반복문', '기저 조건 (Base Case)', '전역 변수', '클래스'],
    correctIndex: 1,
    explanation: '기저 조건이 없으면 무한 재귀에 빠져 스택 오버플로우가 발생합니다.',
  },
  {
    id: 'q8',
    type: 'true-false',
    question: 'Big-O 표기법에서 O(n) + O(n²) = O(n²)이다.',
    correctAnswer: true,
    explanation: '가장 높은 차수의 항만 남기므로 O(n + n²) = O(n²)입니다.',
  },
];

const XP_PER_CORRECT = 15;
const XP_BONUS_PERFECT = 30;

/* ── Session page ───────────────────────────────────────────── */

export default function LessonPage() {
  const { category } = useParams();
  const { setProgress, setHearts } = useLessonContext();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedbackResult, setFeedbackResult] = useState<'correct' | 'incorrect' | null>(null);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [phase, setPhase] = useState<'quiz' | 'complete'>('quiz');
  const questionStartRef = useRef(Date.now());

  const questions = mockQuestions;
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion -- index is bounded by questions.length
  const current = questions[currentIndex]!;

  // Sync progress to AppShell TopBar
  useEffect(() => {
    if (phase === 'quiz') {
      setProgress(Math.round((currentIndex / questions.length) * 100));
    }
  }, [currentIndex, questions.length, setProgress, phase]);

  const handleAnswer = useCallback(
    (correct: boolean) => {
      const timeMs = Date.now() - questionStartRef.current;

      setAnswers((prev) => [...prev, { questionId: current.id, correct, timeMs }]);
      setFeedbackResult(correct ? 'correct' : 'incorrect');

      if (!correct) {
        setHearts((prev) => Math.max(0, prev - 1));
      }
    },
    [current.id, setHearts],
  );

  function handleContinue() {
    setFeedbackResult(null);

    if (currentIndex + 1 >= questions.length) {
      setProgress(100);
      setPhase('complete');
    } else {
      setCurrentIndex((prev) => prev + 1);
      questionStartRef.current = Date.now();
    }
  }

  // Reset on mount
  useEffect(() => {
    setProgress(0);
    setHearts(5);
    return () => {
      setProgress(0);
      setHearts(5);
    };
  }, [setProgress, setHearts]);

  if (phase === 'complete') {
    const correctCount = answers.filter((a) => a.correct).length;
    const isPerfect = correctCount === questions.length;
    const xpEarned = correctCount * XP_PER_CORRECT + (isPerfect ? XP_BONUS_PERFECT : 0);

    return (
      <SessionResult
        answers={answers}
        totalQuestions={questions.length}
        xpEarned={xpEarned}
        categoryPath={`/learn/${category}`}
      />
    );
  }

  return (
    <div className="relative flex flex-1 flex-col">
      {/* Question counter */}
      <div className="px-5 pt-2">
        <p className="text-xs font-medium text-muted-foreground">
          {currentIndex + 1} / {questions.length}
        </p>
      </div>

      {/* Question area with transition */}
      <div className="flex flex-1 flex-col px-5 py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {current.type === 'multiple-choice' && (
              <MultipleChoice question={current} onAnswer={handleAnswer} />
            )}
            {current.type === 'true-false' && (
              <TrueFalse question={current} onAnswer={handleAnswer} />
            )}
            {current.type === 'fill-in-blank' && (
              <FillInBlank question={current} onAnswer={handleAnswer} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Feedback bar — slides up from bottom */}
      <QuizFeedback
        result={feedbackResult}
        explanation={current.explanation}
        onContinue={handleContinue}
      />
    </div>
  );
}
