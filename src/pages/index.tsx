import { useEffect, useState } from 'react';

import { Link } from 'react-router-dom';

import { BookOpen, CheckCircle, Circle, Flame, Lock, Trophy, Zap } from 'lucide-react';

import { Teki } from '@/components/mascot/teki';
import { Button } from '@/components/ui/button';
import { CircularProgress } from '@/components/ui/circular-progress';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Skeleton } from '@/components/ui/skeleton';
import { getCategoryById } from '@/data/curriculum';
import { cn } from '@/lib/utils';
import { useProgressStore } from '@/store/progress-store';
import { useUserStore } from '@/store/user-store';

/* ── Types ──────────────────────────────────────────────────── */

type LessonStatus = 'completed' | 'available' | 'locked';

interface LessonItemData {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  status: LessonStatus;
}

/* ── Skeleton ───────────────────────────────────────────────── */

function HomeSkeleton(): React.ReactElement {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex items-center gap-4">
        <Skeleton className="size-16 rounded-pill" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <Skeleton className="h-3 w-full" />
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={`skel-${i}`} className="h-20 w-full" />
      ))}
    </div>
  );
}

/* ── Header ─────────────────────────────────────────────────── */

const DAILY_XP_GOAL = 50;

interface HeaderProps {
  name: string;
  dailyXp: number;
  streak: number;
}

function Header({ name, dailyXp, streak }: HeaderProps): React.ReactElement {
  const dailyPercent = Math.round((dailyXp / DAILY_XP_GOAL) * 100);

  return (
    <section className="flex items-center gap-4">
      <div className="animate-teki-float">
        <Teki mood="idle" size={64} />
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <h1 className="font-display text-lg font-bold text-foreground">
          안녕하세요, {name}님!
        </h1>
        <div className="flex items-center gap-3">
          <CircularProgress value={dailyPercent} size={32} strokeWidth={4} color="xp">
            <span className="font-display text-[9px] font-bold text-foreground">{dailyPercent}%</span>
          </CircularProgress>
          <p className="text-xs text-muted-foreground">
            오늘 {dailyXp}/{DAILY_XP_GOAL} XP
          </p>
          <div className="flex items-center gap-1 rounded-pill bg-warning-surface px-2 py-0.5">
            <Flame className="size-3 fill-warning text-warning" />
            <span className="font-display text-xs font-bold text-warning">{streak}일</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Category Progress ──────────────────────────────────────── */

interface CategoryProgressProps {
  title: string;
  completed: number;
  total: number;
}

function CategoryProgress({ title, completed, total }: CategoryProgressProps): React.ReactElement {
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-base font-bold text-foreground">{title}</h2>
        <span className="text-xs font-medium text-muted-foreground">
          {completed}/{total} 레슨 완료
        </span>
      </div>
      <ProgressBar value={percent} color="primary" className="h-2" />
    </section>
  );
}

/* ── Lesson Item ────────────────────────────────────────────── */

const statusConfig: Record<LessonStatus, { icon: React.ReactNode; style: string }> = {
  completed: {
    icon: <CheckCircle className="size-6 fill-success text-card" />,
    style: 'border-success/30 bg-success-surface',
  },
  available: {
    icon: <Circle className="size-6 text-primary" />,
    style: 'border-primary/30 bg-card shadow-[var(--shadow-card)]',
  },
  locked: {
    icon: <Lock className="size-5 text-muted-foreground" />,
    style: 'border-border bg-secondary opacity-50',
  },
};

interface LessonCardProps {
  lesson: LessonItemData;
  categoryId: string;
}

function LessonCard({ lesson, categoryId }: LessonCardProps): React.ReactElement {
  const config = statusConfig[lesson.status];

  const content = (
    <div
      className={cn(
        'flex items-center gap-4 rounded-card border p-4 transition-all',
        config.style,
        lesson.status === 'available' && 'active:scale-[0.98]',
      )}
    >
      <div className="flex size-10 shrink-0 items-center justify-center">{config.icon}</div>
      <div className="flex-1">
        <p className={cn('text-sm font-semibold', lesson.status === 'locked' ? 'text-muted-foreground' : 'text-foreground')}>
          {lesson.title}
        </p>
        <p className="text-xs text-muted-foreground">{lesson.description}</p>
      </div>
      <span className={cn('text-xs font-bold', lesson.status === 'locked' ? 'text-muted-foreground' : 'text-primary')}>
        +{lesson.xpReward} XP
      </span>
    </div>
  );

  if (lesson.status === 'available') {
    return <Link to={`/learn/${categoryId}/${lesson.id}`}>{content}</Link>;
  }
  return content;
}

/* ── Empty Category ─────────────────────────────────────────── */

function EmptyCategory(): React.ReactElement {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 py-16">
      <Teki mood="thinking" size={80} />
      <div className="text-center">
        <p className="font-display text-base font-bold text-foreground">준비 중이에요!</p>
        <p className="mt-1 text-sm text-muted-foreground">곧 새로운 레슨이 추가됩니다</p>
      </div>
    </div>
  );
}

/* ── Stats ───────────────────────────────────────────────────── */

interface StatsProps {
  totalXp: number;
  completedLessons: number;
  accuracy: number;
}

function Stats({ totalXp, completedLessons, accuracy }: StatsProps): React.ReactElement {
  const stats = [
    { icon: <Zap className="size-4 fill-xp text-xp" />, label: '총 XP', value: totalXp.toLocaleString() },
    { icon: <BookOpen className="size-4 text-primary" />, label: '완료 레슨', value: String(completedLessons) },
    { icon: <Trophy className="size-4 text-warning" />, label: '정답률', value: `${accuracy}%` },
  ];

  return (
    <section className="grid grid-cols-3 gap-2">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col items-center gap-1 rounded-card bg-card p-3 shadow-[var(--shadow-card)]">
          {stat.icon}
          <span className="font-display text-lg font-bold text-foreground">{stat.value}</span>
          <span className="text-xs text-muted-foreground">{stat.label}</span>
        </div>
      ))}
    </section>
  );
}

/* ── Page ────────────────────────────────────────────────────── */

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const userName = useUserStore((s) => s.name);
  const userXp = useUserStore((s) => s.xp);
  const userStreak = useUserStore((s) => s.streak);
  const selectedCategory = useUserStore((s) => s.selectedCategory);
  const lessonProgress = useProgressStore((s) => s.lessonProgress);

  useEffect(() => {
    useUserStore.getState().checkStreak();
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <HomeSkeleton />;

  const categoryData = getCategoryById(selectedCategory);

  // Count completed lessons across all categories
  function countCompleted(catId: string): number {
    return Object.entries(lessonProgress).filter(
      ([k, v]) => k.startsWith(`${catId}/`) && v.completed,
    ).length;
  }

  const totalCompleted = Object.values(lessonProgress).filter((v) => v.completed).length;
  const completedInCategory = categoryData ? countCompleted(selectedCategory) : 0;

  // Build lesson list with sequential unlock
  const lessons: LessonItemData[] = categoryData
    ? categoryData.lessons.map((lesson, i) => {
        const completed = lessonProgress[`${selectedCategory}/${lesson.id}`]?.completed ?? false;
        const prevCompleted = i === 0 || (lessonProgress[`${selectedCategory}/${categoryData.lessons[i - 1]!.id}`]?.completed ?? false);

        let status: LessonStatus = 'locked';
        if (completed) status = 'completed';
        else if (prevCompleted) status = 'available';

        return {
          id: lesson.id,
          title: lesson.title,
          description: lesson.description,
          xpReward: lesson.xpReward,
          status,
        };
      })
    : [];

  // Find next available lesson for CTA
  const nextLesson = lessons.find((l) => l.status === 'available');

  return (
    <div className="flex flex-col gap-6 p-4 pb-6">
      <Header name={userName} dailyXp={Math.min(userXp % DAILY_XP_GOAL, DAILY_XP_GOAL)} streak={userStreak} />

      {categoryData && categoryData.lessons.length > 0 ? (
        <>
          <CategoryProgress
            title={categoryData.title}
            completed={completedInCategory}
            total={categoryData.lessons.length}
          />

          {/* Next lesson CTA */}
          {nextLesson && (
            <Button asChild size="lg" className="w-full">
              <Link to={`/learn/${selectedCategory}/${nextLesson.id}`}>
                {completedInCategory > 0 ? '계속하기' : '학습 시작하기'}
              </Link>
            </Button>
          )}

          {/* Lesson path */}
          <section className="flex flex-col gap-3">
            {lessons.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} categoryId={selectedCategory} />
            ))}
          </section>

          <Stats totalXp={userXp} completedLessons={totalCompleted} accuracy={87} />
        </>
      ) : (
        <EmptyCategory />
      )}
    </div>
  );
}
