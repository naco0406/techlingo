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

function Stat({
  icon,
  value,
  className,
}: {
  icon: React.ReactNode;
  value: number;
  className?: string;
}) {
  return (
    <div className={cn('flex items-center gap-1 font-display text-[13px] font-bold', className)}>
      {icon}
      <span>{value}</span>
    </div>
  );
}

export function TopBar(props: TopBarProps) {
  const navigate = useNavigate();

  if (props.mode === 'lesson') {
    return (
      <header className="flex shrink-0 items-center gap-4 px-4 pb-2.5 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <button
          type="button"
          onClick={props.onClose ?? (() => navigate(-1))}
          className="flex size-11 items-center justify-center rounded-pill text-muted-foreground transition-colors hover:bg-secondary active:scale-95"
          aria-label="레슨 나가기"
        >
          <X className="size-5" />
        </button>
        <ProgressBar value={props.progress} className="flex-1" />
        <Stat
          icon={<Heart className="size-[18px] fill-danger text-danger" />}
          value={props.hearts}
          className="text-danger"
        />
      </header>
    );
  }

  return (
    <header className="flex shrink-0 items-center justify-between px-5 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))]">
      <Stat
        icon={<Zap className="size-[22px] fill-xp text-xp" />}
        value={props.xp}
        className="text-foreground"
      />
      <Stat
        icon={<Flame className="size-[22px] fill-warning text-warning" />}
        value={props.streak}
        className="text-foreground"
      />
      <Stat
        icon={<Heart className="size-[22px] fill-danger text-danger" />}
        value={props.hearts}
        className="text-foreground"
      />
    </header>
  );
}
