import { useState } from 'react';

import { motion } from 'framer-motion';

import { CodeBlock } from '@/components/ui/code-block';
import { cn } from '@/lib/utils';
import type { TrueFalseQuestion } from '@/types/quiz';

export interface TrueFalseProps {
  question: TrueFalseQuestion;
  onAnswer: (correct: boolean) => void;
}

export function TrueFalse({ question, onAnswer }: TrueFalseProps) {
  const [selected, setSelected] = useState<boolean | null>(null);
  const answered = selected !== null;
  const isCorrect = selected === question.correctAnswer;

  function handleSelect(value: boolean) {
    if (answered) return;
    setSelected(value);

    const correct = value === question.correctAnswer;

    if (correct && navigator.vibrate) {
      navigator.vibrate(50);
    }

    onAnswer(correct);
  }

  function getState(value: boolean) {
    if (!answered) return 'idle';
    if (selected === value && isCorrect) return 'correct';
    if (selected === value && !isCorrect) return 'incorrect';
    if (value === question.correctAnswer && !isCorrect) return 'reveal';
    return 'dimmed';
  }

  const buttons: Array<{ value: boolean; label: string; symbol: string }> = [
    { value: true, label: '맞아요', symbol: 'O' },
    { value: false, label: '아니에요', symbol: 'X' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-display text-xl font-bold leading-tight text-foreground">
        {question.question}
      </h2>

      {question.codeSnippet && <CodeBlock code={question.codeSnippet} />}

      <div className="grid grid-cols-2 gap-4">
        {buttons.map(({ value, label, symbol }) => {
          const state = getState(value);
          return (
            <motion.button
              key={symbol}
              type="button"
              aria-label={label}
              onClick={() => handleSelect(value)}
              disabled={answered}
              animate={
                state === 'incorrect'
                  ? { x: [0, -6, 6, -6, 6, 0] }
                  : state === 'correct'
                    ? { scale: [1, 1.05, 1] }
                    : {}
              }
              transition={{ duration: 0.4 }}
              className={cn(
                'flex flex-col items-center gap-2 rounded-card border-2 py-8 transition-colors',
                state === 'idle' && 'border-border bg-card active:scale-[0.97]',
                state === 'correct' && 'border-success bg-success-surface',
                state === 'incorrect' && 'border-danger bg-danger-surface',
                state === 'reveal' && 'border-success/50 bg-success-surface/50',
                state === 'dimmed' && 'border-border bg-card opacity-40',
              )}
            >
              <span
                className={cn(
                  'font-display text-5xl font-bold',
                  state === 'correct' && 'text-success',
                  state === 'incorrect' && 'text-danger',
                  state === 'reveal' && 'text-success/60',
                  (state === 'idle' || state === 'dimmed') && (symbol === 'O' ? 'text-primary' : 'text-danger'),
                )}
              >
                {symbol}
              </span>
              <span className="text-sm font-medium text-muted-foreground">{label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
