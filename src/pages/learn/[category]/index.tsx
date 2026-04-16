import { Link, useParams } from 'react-router-dom';

import { CheckCircle, Circle, Lock } from 'lucide-react';

import { getCategoryById } from '@/data/curriculum';
import { cn } from '@/lib/utils';
import { useProgressStore } from '@/store/progress-store';

type LessonStatus = 'completed' | 'available' | 'locked';

interface LessonItemProps {
  id: string;
  categoryId: string;
  title: string;
  status: LessonStatus;
  xp: number;
}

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
    style: 'border-border bg-secondary opacity-60',
  },
};

function LessonItem({ id, categoryId, title, status, xp }: LessonItemProps) {
  const config = statusConfig[status];

  const content = (
    <div
      className={cn(
        'flex items-center gap-4 rounded-card border p-4 transition-all',
        config.style,
        status === 'available' && 'active:scale-[0.98]',
      )}
    >
      <div className="flex size-10 shrink-0 items-center justify-center">{config.icon}</div>
      <div className="flex-1">
        <p className={cn('text-sm font-semibold', status === 'locked' ? 'text-muted-foreground' : 'text-foreground')}>
          {title}
        </p>
        <p className="text-xs text-muted-foreground">+{xp} XP</p>
      </div>
    </div>
  );

  if (status !== 'available') return content;

  return <Link to={`/learn/${categoryId}/${id}`}>{content}</Link>;
}

export default function CategoryPage() {
  const { category = '' } = useParams();
  const lessonProgress = useProgressStore((s) => s.lessonProgress);
  const categoryData = getCategoryById(category);

  if (!categoryData || categoryData.lessons.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center p-8">
        <p className="text-muted-foreground">준비 중인 카테고리입니다.</p>
      </div>
    );
  }

  function isLessonDone(lId: string): boolean {
    return lessonProgress[`${category}/${lId}`]?.completed ?? false;
  }

  const completedCount = categoryData.lessons.filter((l) => isLessonDone(l.id)).length;

  // Determine each lesson's status based on sequential unlock
  const lessons = categoryData.lessons.map((lesson, i) => {
    const completed = isLessonDone(lesson.id);
    const prevCompleted = i === 0 || isLessonDone(categoryData.lessons[i - 1]!.id);

    let status: LessonStatus = 'locked';
    if (completed) status = 'completed';
    else if (prevCompleted) status = 'available';

    return { ...lesson, status };
  });

  return (
    <div className="flex flex-col gap-5 p-4">
      <div>
        <h1 className="font-display text-xl font-bold text-foreground">{categoryData.title}</h1>
        <p className="text-sm text-muted-foreground">
          {completedCount}/{categoryData.lessons.length} 레슨 완료
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {lessons.map((lesson) => (
          <LessonItem
            key={lesson.id}
            id={lesson.id}
            categoryId={category}
            title={lesson.title}
            status={lesson.status}
            xp={lesson.xpReward}
          />
        ))}
      </div>
    </div>
  );
}
