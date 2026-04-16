import { useState } from 'react';

import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

import { CodeBlock } from '@/components/ui/code-block';
import { cn } from '@/lib/utils';
import type { MultipleChoiceQuestion } from '@/types/quiz';

export interface MultipleChoiceProps {
  question: MultipleChoiceQuestion;
  onAnswer: (correct: boolean) => void;
}

export function MultipleChoice({ question, onAnswer }: MultipleChoiceProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;
  const isCorrect = selected === question.correctIndex;

  function handleSelect(index: number) {
    if (answered) return;
    setSelected(index);

    const correct = index === question.correctIndex;

    if (correct && navigator.vibrate) {
      navigator.vibrate(50);
    }

    onAnswer(correct);
  }

  function getOptionState(index: number) {
    if (!answered) return 'idle';
    if (index === selected && isCorrect) return 'correct';
    if (index === selected && !isCorrect) return 'incorrect';
    if (index === question.correctIndex && !isCorrect) return 'reveal';
    return 'dimmed';
  }

  const stateStyles: Record<string, string> = {
    idle: 'border-border bg-card active:scale-[0.98]',
    correct: 'border-success bg-success-surface',
    incorrect: 'border-danger bg-danger-surface',
    reveal: 'border-success/50 bg-success-surface/50',
    dimmed: 'border-border bg-card opacity-40',
  };

  return (
    <div className="flex flex-col gap-5">
      <h2 className="font-display text-xl font-bold leading-tight text-foreground">
        {question.question}
      </h2>

      {question.codeSnippet && <CodeBlock code={question.codeSnippet} />}

      <div className="flex flex-col gap-3">
        {question.options.map((option, i) => {
          const state = getOptionState(i);
          return (
            <motion.button
              key={i}
              type="button"
              aria-label={`${String.fromCharCode(65 + i)}: ${option}`}
              onClick={() => handleSelect(i)}
              disabled={answered}
              animate={
                state === 'incorrect'
                  ? { x: [0, -8, 8, -8, 8, 0] }
                  : state === 'correct'
                    ? { scale: [1, 1.03, 1] }
                    : {}
              }
              transition={{ duration: 0.4 }}
              className={cn(
                'flex items-center gap-3 rounded-button border-2 p-4 text-left text-sm font-medium transition-colors',
                stateStyles[state],
              )}
            >
              <span
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-pill text-xs font-bold',
                  state === 'correct' && 'bg-success text-success-foreground',
                  state === 'incorrect' && 'bg-danger text-danger-foreground',
                  state === 'reveal' && 'bg-success/20 text-success',
                  (state === 'idle' || state === 'dimmed') && 'bg-secondary text-secondary-foreground',
                )}
              >
                {state === 'correct' ? <Check className="size-4" /> :
                 state === 'incorrect' ? <X className="size-4" /> :
                 String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1 text-foreground">{option}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
