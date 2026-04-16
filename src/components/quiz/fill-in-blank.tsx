import { useState } from 'react';

import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { FillInBlankQuestion } from '@/types/quiz';

export interface FillInBlankProps {
  question: FillInBlankQuestion;
  onAnswer: (correct: boolean) => void;
}

export function FillInBlank({ question, onAnswer }: FillInBlankProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const answered = selected !== null;
  const isCorrect = selected === question.correctOption;

  function handleSelect(option: string) {
    if (answered) return;
    setSelected(option);

    const correct = option === question.correctOption;

    if (correct && navigator.vibrate) {
      navigator.vibrate(50);
    }

    onAnswer(correct);
  }

  const filledCode = answered
    ? question.codeTemplate.replace('___', selected ?? '___')
    : question.codeTemplate;

  return (
    <div className="flex flex-col gap-5">
      <h2 className="font-display text-xl font-bold leading-tight text-foreground">
        {question.question}
      </h2>

      {/* Code with blank */}
      <motion.pre
        animate={answered && !isCorrect ? { x: [0, -6, 6, -6, 6, 0] } : {}}
        transition={{ duration: 0.4 }}
        className={cn(
          'overflow-x-auto rounded-button border-2 bg-code-bg p-4 text-sm leading-relaxed',
          !answered && 'border-border',
          answered && isCorrect && 'border-success',
          answered && !isCorrect && 'border-danger',
        )}
      >
        <code className="font-mono text-code-text">
          {filledCode.split('___').map((part, i, arr) => (
            <span key={i}>
              {part}
              {i < arr.length - 1 && (
                <span
                  className={cn(
                    'inline-block min-w-[4ch] rounded border-b-2 px-1.5 py-0.5 text-center',
                    !answered && 'border-primary/40 bg-primary/10 text-primary',
                    answered && isCorrect && 'border-success bg-success/20 text-success',
                    answered && !isCorrect && 'border-danger bg-danger/20 text-danger',
                  )}
                >
                  {selected ?? '\u00A0___\u00A0'}
                </span>
              )}
            </span>
          ))}
        </code>
      </motion.pre>

      {/* Show correct answer when wrong */}
      {answered && !isCorrect && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-success"
        >
          정답: <span className="font-mono font-bold">{question.correctOption}</span>
        </motion.p>
      )}

      {/* Option chips */}
      <div className="flex flex-wrap gap-2">
        {question.options.map((option) => {
          const isThis = selected === option;
          const isAnswer = option === question.correctOption;

          let chipState: 'idle' | 'correct' | 'incorrect' | 'reveal' | 'dimmed' = 'idle';
          if (answered) {
            if (isThis && isCorrect) chipState = 'correct';
            else if (isThis && !isCorrect) chipState = 'incorrect';
            else if (isAnswer && !isCorrect) chipState = 'reveal';
            else chipState = 'dimmed';
          }

          return (
            <motion.button
              key={option}
              type="button"
              aria-label={`빈칸에 ${option} 선택`}
              onClick={() => handleSelect(option)}
              disabled={answered}
              animate={chipState === 'correct' ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 0.3 }}
              className={cn(
                'flex items-center gap-1.5 rounded-pill border-2 px-4 py-2.5 font-mono text-sm font-medium transition-colors',
                chipState === 'idle' && 'border-border bg-card active:scale-[0.97]',
                chipState === 'correct' && 'border-success bg-success-surface text-success',
                chipState === 'incorrect' && 'border-danger bg-danger-surface text-danger',
                chipState === 'reveal' && 'border-success/50 bg-success-surface/50 text-success',
                chipState === 'dimmed' && 'border-border bg-card opacity-40',
              )}
            >
              {chipState === 'correct' && <Check className="size-3.5" />}
              {chipState === 'incorrect' && <X className="size-3.5" />}
              {option}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
