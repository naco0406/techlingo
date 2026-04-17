import { useCallback, useEffect, useRef, useState } from 'react';

import { useNavigate } from 'react-router-dom';

import {
  Check,
  ChevronDown,
  Code,
  Database,
  Flame,
  Globe,
  Heart,
  Lock,
  Server,
  X,
  Zap,
} from 'lucide-react';

import { ProgressBar } from '@/components/ui/progress-bar';
import { curriculum } from '@/data/curriculum';
import { cn } from '@/lib/utils';
import { useUserStore } from '@/store/user-store';

/* ── Types ─────────────────────────────────────────────────── */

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

/* ── Helpers ───────────────────────────────────────────────── */

interface StatProps {
  icon: React.ReactNode;
  value: number;
  className?: string;
}

function Stat({ icon, value, className }: StatProps) {
  return (
    <div className={cn('flex items-center gap-1 font-display text-[13px] font-bold', className)}>
      {icon}
      <span>{value}</span>
    </div>
  );
}

const categoryIcons: Record<string, React.ReactNode> = {
  code: <Code className="size-4" />,
  globe: <Globe className="size-4" />,
  server: <Server className="size-4" />,
  database: <Database className="size-4" />,
};

/* ── Category Selector ─────────────────────────────────────── */

function CategorySelector(): React.ReactElement {
  const selectedCategory = useUserStore((s) => s.selectedCategory);
  const setSelectedCategory = useUserStore((s) => s.setSelectedCategory);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggle = useCallback(() => {
    setOpen((prev) => !prev);
  }, []);

  const handleSelect = useCallback(
    (id: string) => {
      setSelectedCategory(id);
      setOpen(false);
    },
    [setSelectedCategory],
  );

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent): void => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  const current = curriculum.find((c) => c.id === selectedCategory);
  if (!current) return <></>;


  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-label="카테고리 선택"
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-button bg-secondary px-3 py-1.5 transition-colors active:scale-[0.97]"
      >
        <div className="text-primary">{categoryIcons[current.icon]}</div>
        <span className="font-display text-xs font-bold text-foreground">{current.title}</span>
        <ChevronDown className={cn('size-3.5 text-muted-foreground transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-56 rounded-card bg-card p-2 shadow-[var(--shadow-elevated)]">
          {curriculum.map((cat) => {
            const isSelected = cat.id === selectedCategory;
            const isEmpty = cat.lessons.length === 0;

            return (
              <button
                key={cat.id}
                type="button"
                disabled={isEmpty}
                onClick={() => handleSelect(cat.id)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-button px-3 py-3 text-left transition-colors',
                  isSelected && 'bg-primary-surface',
                  !isSelected && !isEmpty && 'hover:bg-secondary active:bg-secondary',
                  isEmpty && 'opacity-40',
                )}
              >
                <div className={cn('flex size-8 items-center justify-center rounded-button', isSelected ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground')}>
                  {categoryIcons[cat.icon]}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{cat.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {isEmpty ? '준비 중' : `${cat.lessons.length}개 레슨`}
                  </p>
                </div>
                {isSelected && <Check className="size-4 text-primary" />}
                {isEmpty && <Lock className="size-4 text-muted-foreground" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ── TopBar ─────────────────────────────────────────────────── */

export function TopBar(props: TopBarProps): React.ReactElement {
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
    <header className="flex shrink-0 items-center gap-3 px-4 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))]">
      <CategorySelector />
      <div className="flex-1" />
      <Stat
        icon={<Zap className="size-[18px] fill-xp text-xp" />}
        value={props.xp}
        className="text-foreground"
      />
      <Stat
        icon={<Flame className="size-[18px] fill-warning text-warning" />}
        value={props.streak}
        className="text-foreground"
      />
      <Stat
        icon={<Heart className="size-[18px] fill-danger text-danger" />}
        value={props.hearts}
        className="text-danger"
      />
    </header>
  );
}
