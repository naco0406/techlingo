import { Link, useLocation } from 'react-router-dom';

import { ChevronRight, Code, Database, Globe, Server } from 'lucide-react';

import { cn } from '@/lib/utils';

interface CategoryTileProps {
  to: string;
  title: string;
  lessons: number;
  completed: number;
  icon: React.ReactNode;
  accentBg: string;
  accentText: string;
}

function CategoryTile({ to, title, lessons, completed, icon, accentBg, accentText }: CategoryTileProps) {
  return (
    <Link
      to={to}
      className="flex flex-col gap-3 rounded-card bg-card p-5 shadow-[var(--shadow-card)] transition-all active:scale-[0.98]"
    >
      <div className="flex items-start justify-between">
        <div className={cn('flex size-11 items-center justify-center rounded-button', accentBg)}>
          <div className={accentText}>{icon}</div>
        </div>
        <ChevronRight className="size-4 text-muted-foreground" />
      </div>
      <div>
        <h3 className="font-display text-base font-bold text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground">
          {completed}/{lessons} 레슨 완료
        </p>
      </div>
    </Link>
  );
}

const categoriesData: CategoryTileProps[] = [
  {
    to: 'basic-cs',
    title: 'Basic CS',
    lessons: 24,
    completed: 8,
    icon: <Code className="size-5" />,
    accentBg: 'bg-primary-surface',
    accentText: 'text-primary',
  },
  {
    to: 'frontend',
    title: 'Frontend',
    lessons: 20,
    completed: 3,
    icon: <Globe className="size-5" />,
    accentBg: 'bg-warning-surface',
    accentText: 'text-warning',
  },
  {
    to: 'backend',
    title: 'Backend',
    lessons: 22,
    completed: 0,
    icon: <Server className="size-5" />,
    accentBg: 'bg-success-surface',
    accentText: 'text-success',
  },
  {
    to: 'infra',
    title: 'Infra',
    lessons: 18,
    completed: 0,
    icon: <Database className="size-5" />,
    accentBg: 'bg-danger-surface',
    accentText: 'text-danger',
  },
];

export default function LearnPage() {
  const { pathname } = useLocation();

  return (
    <div className="flex flex-col gap-5 p-4">
      <div>
        <h1 className="font-display text-xl font-bold text-foreground">학습</h1>
        <p className="text-sm text-muted-foreground">카테고리를 선택해서 학습을 시작하세요</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {categoriesData.map((cat) => (
          <CategoryTile key={cat.to} {...cat} to={`${pathname}/${cat.to}`} />
        ))}
      </div>
    </div>
  );
}
