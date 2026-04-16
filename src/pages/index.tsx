import { useEffect, useState } from 'react';

import { Link } from 'react-router-dom';

import {
  BookOpen,
  ChevronRight,
  Clock,
  Code,
  Database,
  Flame,
  Globe,
  Lock,
  Server,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { CircularProgress } from '@/components/ui/circular-progress';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

/* ── Mock data ──────────────────────────────────────────────── */

interface UserData {
  name: string;
  dailyXpEarned: number;
  dailyXpGoal: number;
  streak: number;
  totalXp: number;
  completedLessons: number;
  accuracy: number;
}

interface TodayLesson {
  category: string;
  categoryLabel: string;
  title: string;
  description: string;
  duration: string;
  href: string;
  continuing: 'resume' | 'start';
}

interface CategoryData {
  id: string;
  title: string;
  icon: React.ReactNode;
  completed: number;
  total: number;
  accentBg: string;
  accentText: string;
  status: 'unlocked' | 'locked';
}

const mockUser: UserData = {
  name: '학습자',
  dailyXpEarned: 35,
  dailyXpGoal: 50,
  streak: 7,
  totalXp: 920,
  completedLessons: 11,
  accuracy: 87,
};

const mockTodayLesson: TodayLesson = {
  category: 'basic-cs',
  categoryLabel: 'Basic CS',
  title: '해시 테이블',
  description: '해시 함수와 충돌 해결 방법을 알아보세요',
  duration: '5분',
  href: '/learn/basic-cs/lesson-3',
  continuing: 'resume',
};

const mockCategories: CategoryData[] = [
  { id: 'basic-cs', title: 'Basic CS', icon: <Code className="size-5" />, completed: 8, total: 24, accentBg: 'bg-primary-surface', accentText: 'text-primary', status: 'unlocked' },
  { id: 'frontend', title: 'Frontend', icon: <Globe className="size-5" />, completed: 3, total: 20, accentBg: 'bg-warning-surface', accentText: 'text-warning', status: 'unlocked' },
  { id: 'backend', title: 'Backend', icon: <Server className="size-5" />, completed: 0, total: 22, accentBg: 'bg-success-surface', accentText: 'text-success', status: 'unlocked' },
  { id: 'infra', title: 'Infra', icon: <Database className="size-5" />, completed: 0, total: 18, accentBg: 'bg-danger-surface', accentText: 'text-danger', status: 'locked' },
];

/* ── Sub-components ─────────────────────────────────────────── */

function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-5 p-4">
      <div className="flex items-center gap-4">
        <Skeleton className="size-20 rounded-pill" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <Skeleton className="h-40 w-full" />
      <div className="grid grid-cols-2 gap-3">
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <Skeleton className="h-20" />
        <Skeleton className="h-20" />
        <Skeleton className="h-20" />
      </div>
    </div>
  );
}

function HeaderSection({ user }: { user: UserData }) {
  const dailyPercent = Math.round((user.dailyXpEarned / user.dailyXpGoal) * 100);

  return (
    <section className="flex items-center gap-4">
      <CircularProgress value={dailyPercent} size={80} strokeWidth={7} color="xp">
        <span className="font-display text-lg font-bold text-foreground">{dailyPercent}%</span>
      </CircularProgress>

      <div className="flex flex-1 flex-col gap-1">
        <h1 className="font-display text-lg font-bold text-foreground">
          안녕하세요, {user.name}님!
        </h1>
        <p className="text-xs text-muted-foreground">
          오늘 목표: {user.dailyXpEarned}/{user.dailyXpGoal} XP
        </p>
        <div className="mt-1 flex items-center gap-1.5 rounded-pill bg-warning-surface px-2.5 py-1 self-start">
          <Flame className="size-3.5 fill-warning text-warning" />
          <span className="font-display text-xs font-bold text-warning">{user.streak}일 연속</span>
        </div>
      </div>
    </section>
  );
}

function TodayLessonCard({ lesson }: { lesson: TodayLesson }) {
  return (
    <section>
      <h2 className="mb-3 font-display text-base font-bold text-foreground">오늘의 학습</h2>
      <Link
        to={lesson.href}
        className="group flex flex-col gap-4 rounded-card bg-card p-5 shadow-sm transition-all active:scale-[0.98]"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-button bg-primary-surface">
              <Target className="size-4 text-primary" />
            </div>
            <span className="rounded-pill bg-primary-surface px-2.5 py-0.5 text-[10px] font-semibold text-primary">
              {lesson.categoryLabel}
            </span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="size-3.5" />
            <span className="text-xs">{lesson.duration}</span>
          </div>
        </div>

        <div>
          <h3 className="font-display text-xl font-bold text-foreground">{lesson.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{lesson.description}</p>
        </div>

        <Button size="lg" className="w-full">
          {lesson.continuing === 'resume' ? '계속하기' : '시작하기'}
          <ChevronRight className="size-4" />
        </Button>
      </Link>
    </section>
  );
}

function CategoryGrid({ categories }: { categories: CategoryData[] }) {
  return (
    <section>
      <h2 className="mb-3 font-display text-base font-bold text-foreground">카테고리</h2>
      <div className="grid grid-cols-2 gap-3">
        {categories.map((cat) => {
          const percent = cat.total > 0 ? Math.round((cat.completed / cat.total) * 100) : 0;
          const isLocked = cat.status === 'locked';

          const content = (
            <div
              className={cn(
                'flex flex-col gap-3 rounded-card bg-card p-4 shadow-sm transition-all',
                !isLocked && 'active:scale-[0.97]',
                isLocked && 'opacity-50',
              )}
            >
              <div className="flex items-start justify-between">
                <div className={cn('flex size-10 items-center justify-center rounded-button', cat.accentBg)}>
                  <div className={cat.accentText}>{cat.icon}</div>
                </div>
                {isLocked && <Lock className="size-4 text-muted-foreground" />}
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-foreground">{cat.title}</h3>
                <p className="text-[10px] text-muted-foreground">
                  {cat.completed}/{cat.total} 레슨
                </p>
              </div>
              <ProgressBar value={percent} className="h-1.5" />
            </div>
          );

          if (isLocked) return <div key={cat.id}>{content}</div>;

          return (
            <Link key={cat.id} to={`/learn/${cat.id}`}>
              {content}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function StatsSection({ user }: { user: UserData }) {
  const stats = [
    { icon: <Zap className="size-4 fill-xp text-xp" />, label: '총 XP', value: user.totalXp.toLocaleString() },
    { icon: <BookOpen className="size-4 text-primary" />, label: '완료 레슨', value: String(user.completedLessons) },
    { icon: <Trophy className="size-4 text-warning" />, label: '정답률', value: `${user.accuracy}%` },
  ];

  return (
    <section>
      <h2 className="mb-3 font-display text-base font-bold text-foreground">나의 통계</h2>
      <div className="grid grid-cols-3 gap-2">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1.5 rounded-card bg-card p-3 shadow-sm">
            {stat.icon}
            <span className="font-display text-lg font-bold text-foreground">{stat.value}</span>
            <span className="text-[10px] text-muted-foreground">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Page ────────────────────────────────────────────────────── */

export default function HomePage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="flex flex-col gap-6 p-4 pb-6">
      <HeaderSection user={mockUser} />
      <TodayLessonCard lesson={mockTodayLesson} />
      <CategoryGrid categories={mockCategories} />
      <StatsSection user={mockUser} />
    </div>
  );
}
