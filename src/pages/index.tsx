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
import { curriculum } from '@/data/curriculum';
import { cn } from '@/lib/utils';
import { useProgressStore } from '@/store/progress-store';
import { useUserStore } from '@/store/user-store';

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

const DAILY_XP_GOAL = 50;

const iconMap: Record<string, React.ReactNode> = {
  code: <Code className="size-5" />,
  globe: <Globe className="size-5" />,
  server: <Server className="size-5" />,
  database: <Database className="size-5" />,
};

const colorMap: Record<string, { bg: string; text: string }> = {
  primary: { bg: 'bg-primary-surface', text: 'text-primary' },
  warning: { bg: 'bg-warning-surface', text: 'text-warning' },
  success: { bg: 'bg-success-surface', text: 'text-success' },
  danger: { bg: 'bg-danger-surface', text: 'text-danger' },
};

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
        className="group flex flex-col gap-4 rounded-card bg-card p-5 shadow-[var(--shadow-card)] transition-all active:scale-[0.98]"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-button bg-primary-surface">
              <Target className="size-4 text-primary" />
            </div>
            <span className="rounded-pill bg-primary-surface px-2.5 py-0.5 text-xs font-semibold text-primary">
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
                'flex flex-col gap-3 rounded-card bg-card p-4 shadow-[var(--shadow-card)] transition-all',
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
                <p className="text-xs text-muted-foreground">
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
          <div key={stat.label} className="flex flex-col items-center gap-1.5 rounded-card bg-card p-3 shadow-[var(--shadow-card)]">
            {stat.icon}
            <span className="font-display text-lg font-bold text-foreground">{stat.value}</span>
            <span className="text-xs text-muted-foreground">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Page ────────────────────────────────────────────────────── */

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const userName = useUserStore((s) => s.name);
  const userXp = useUserStore((s) => s.xp);
  const userStreak = useUserStore((s) => s.streak);
  const lessonProgress = useProgressStore((s) => s.lessonProgress);

  useEffect(() => {
    useUserStore.getState().checkStreak();
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <DashboardSkeleton />;

  // Helper: count completed lessons for a category
  function countCompleted(catId: string): number {
    return Object.entries(lessonProgress).filter(
      ([k, v]) => k.startsWith(`${catId}/`) && v.completed,
    ).length;
  }
  function isComplete(catId: string, lId: string): boolean {
    return lessonProgress[`${catId}/${lId}`]?.completed ?? false;
  }

  const totalCompleted = curriculum.reduce(
    (sum, cat) => sum + countCompleted(cat.id),
    0,
  );

  // Build user data from store
  const userData: UserData = {
    name: userName,
    dailyXpEarned: Math.min(userXp % DAILY_XP_GOAL, DAILY_XP_GOAL),
    dailyXpGoal: DAILY_XP_GOAL,
    streak: userStreak,
    totalXp: userXp,
    completedLessons: totalCompleted,
    accuracy: 87, // TODO: compute from progress store
  };

  // Find next incomplete lesson for "today's lesson"
  const basicCs = curriculum.find((c) => c.id === 'basic-cs');
  const nextLesson = basicCs?.lessons.find(
    (l) => !isComplete('basic-cs', l.id),
  );
  const todayLesson: TodayLesson | null = nextLesson
    ? {
        category: 'basic-cs',
        categoryLabel: 'Basic CS',
        title: nextLesson.title,
        description: nextLesson.description,
        duration: `${Math.max(3, nextLesson.questions.length)}분`,
        href: `/learn/basic-cs/${nextLesson.id}`,
        continuing: countCompleted('basic-cs') > 0 ? 'resume' : 'start',
      }
    : null;

  // Build category cards from curriculum
  const categories: CategoryData[] = curriculum.map((cat) => {
    const defaultColor = { bg: 'bg-primary-surface', text: 'text-primary' };
    const colors = colorMap[cat.color] ?? defaultColor;
    const completed = countCompleted(cat.id);
    return {
      id: cat.id,
      title: cat.title,
      icon: iconMap[cat.icon] ?? <Code className="size-5" />,
      completed,
      total: cat.lessons.length,
      accentBg: colors.bg,
      accentText: colors.text,
      status: cat.lessons.length > 0 ? 'unlocked' : 'locked',
    };
  });

  return (
    <div className="flex flex-col gap-6 p-4 pb-6">
      <HeaderSection user={userData} />
      {todayLesson && <TodayLessonCard lesson={todayLesson} />}
      <CategoryGrid categories={categories} />
      <StatsSection user={userData} />
    </div>
  );
}
