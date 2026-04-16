import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface QuizFeedbackProps {
  result: 'correct' | 'incorrect' | null;
  explanation: string;
  onContinue: () => void;
}

export function QuizFeedback({ result, explanation, onContinue }: QuizFeedbackProps) {
  return (
    <AnimatePresence>
      {result && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className={cn(
            'absolute inset-x-0 bottom-0 rounded-t-[24px] px-5 pb-8 pt-5',
            result === 'correct' && 'bg-success-surface',
            result === 'incorrect' && 'bg-danger-surface',
          )}
        >
          <div className="flex items-start gap-3">
            {result === 'correct' ? (
              <CheckCircle className="mt-0.5 size-6 shrink-0 text-success" />
            ) : (
              <XCircle className="mt-0.5 size-6 shrink-0 text-danger" />
            )}
            <div className="flex flex-1 flex-col gap-1">
              <p
                className={cn(
                  'font-display text-base font-bold',
                  result === 'correct' ? 'text-success' : 'text-danger',
                )}
              >
                {result === 'correct' ? '정답!' : '오답'}
              </p>
              <p className="text-sm text-foreground/80">{explanation}</p>
            </div>
          </div>

          <Button
            variant={result === 'correct' ? 'primary' : 'destructive'}
            size="lg"
            className="mt-4 w-full"
            onClick={onContinue}
          >
            계속
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
