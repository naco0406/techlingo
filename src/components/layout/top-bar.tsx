import { useNavigate } from 'react-router-dom';

import { Flame, Heart, X, Zap } from 'lucide-react';

import { ProgressBar } from '@/components/ui/progress-bar';
import { cn } from '@/lib/utils';

export interface TopBarDefaultProps {
  mode: 'default';
  xp: number;
  streak: number;
  hearts: number;
}

export interface TopBarLessonProps {
  mode: 'lesson';
  progress: number;
  hearts: number;
  onClose?: () => void;
}

export type TopBarProps = TopBarDefaultProps | TopBarLessonProps;

function StatPill({
  icon,
  value,
  className,
}: {
  icon: React.ReactNode;
  value: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex items-center gap-1.5 rounded-pill bg-card px-3 py-1.5 font-display text-sm font-bold shadow-[var(--shadow-card)]',
        className,
      )}
    >
      {icon}
      <span>{value}</span>
    </div>
  );
}

export function TopBar(props: TopBarProps) {
  const navigate = useNavigate();

  if (props.mode === 'lesson') {
    return (
      <header className="flex shrink-0 items-center gap-3 bg-card px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <button
          type="button"
          onClick={props.onClose ?? (() => navigate(-1))}
          className="flex size-11 items-center justify-center rounded-pill text-muted-foreground transition-colors hover:bg-secondary active:scale-95"
          aria-label="레슨 나가기"
        >
          <X className="size-5" />
        </button>
        <ProgressBar value={props.progress} className="flex-1" />
        <StatPill
          icon={<Heart className="size-4 fill-danger text-danger" />}
          value={props.hearts}
          className="text-danger"
        />
      </header>
    );
  }

  return (
    <header className="flex shrink-0 items-center justify-between bg-card px-5 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
      <StatPill
        icon={<Zap className="size-5 fill-xp text-xp" />}
        value={props.xp}
        className="text-foreground"
      />
      <StatPill
        icon={<Flame className="size-5 fill-warning text-warning" />}
        value={props.streak}
        className="text-foreground"
      />
      <StatPill
        icon={<Heart className="size-5 fill-danger text-danger" />}
        value={props.hearts}
        className="text-foreground"
      />
    </header>
  );
}
