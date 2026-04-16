import { useEffect, useRef, useState } from 'react';

import { Link } from 'react-router-dom';

import { motion } from 'framer-motion';
import { Clock, Target, Trophy, Zap } from 'lucide-react';

import { Button } from '@/components/ui/button';
import type { AnswerRecord } from '@/types/quiz';

export interface SessionResultProps {
  answers: AnswerRecord[];
  totalQuestions: number;
  xpEarned: number;
  categoryPath: string;
}

function useCountUp(target: number, durationMs: number) {
  const [value, setValue] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const start = performance.now();
    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    }
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [target, durationMs]);

  return value;
}

function formatTime(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function SessionResult({ answers, totalQuestions, xpEarned, categoryPath }: SessionResultProps) {
  const correctCount = answers.filter((a) => a.correct).length;
  const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const totalTime = answers.reduce((sum, a) => sum + a.timeMs, 0);

  const animatedXp = useCountUp(xpEarned, 1500);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 p-6">
      {/* Trophy animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.2 }}
        className="flex size-24 items-center justify-center rounded-pill bg-xp-surface"
      >
        <Trophy className="size-12 fill-xp text-xp" />
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-center"
      >
        <h1 className="font-display text-2xl font-bold text-foreground">세션 완료!</h1>
        <p className="mt-1 text-sm text-muted-foreground">잘했어요, 계속 이렇게!</p>
      </motion.div>

      {/* XP earned — count-up animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, type: 'spring', damping: 15 }}
        className="flex items-center gap-2"
      >
        <Zap className="size-8 fill-xp text-xp" />
        <span className="font-display text-5xl font-bold text-foreground">+{animatedXp}</span>
        <span className="text-lg font-semibold text-muted-foreground">XP</span>
      </motion.div>

      {/* Stats grid */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="grid w-full grid-cols-3 gap-3"
      >
        <div className="flex flex-col items-center gap-1 rounded-card bg-card p-3 shadow-[var(--shadow-card)]">
          <Target className="size-5 text-primary" />
          <span className="font-display text-lg font-bold text-foreground">{accuracy}%</span>
          <span className="text-xs text-muted-foreground">정답률</span>
        </div>
        <div className="flex flex-col items-center gap-1 rounded-card bg-card p-3 shadow-[var(--shadow-card)]">
          <Trophy className="size-5 text-success" />
          <span className="font-display text-lg font-bold text-foreground">
            {correctCount}/{totalQuestions}
          </span>
          <span className="text-xs text-muted-foreground">정답</span>
        </div>
        <div className="flex flex-col items-center gap-1 rounded-card bg-card p-3 shadow-[var(--shadow-card)]">
          <Clock className="size-5 text-info" />
          <span className="font-display text-lg font-bold text-foreground">{formatTime(totalTime)}</span>
          <span className="text-xs text-muted-foreground">소요 시간</span>
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="flex w-full flex-col gap-3"
      >
        <Button asChild size="lg" className="w-full">
          <Link to="/">홈으로</Link>
        </Button>
        <Button asChild variant="secondary" size="md" className="w-full">
          <Link to={categoryPath}>다시 풀기</Link>
        </Button>
      </motion.div>
    </div>
  );
}
