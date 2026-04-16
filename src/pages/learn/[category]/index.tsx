import { Link, useParams } from 'react-router-dom';

import { CheckCircle, Circle, Lock } from 'lucide-react';

import { cn } from '@/lib/utils';

type LessonStatus = 'completed' | 'available' | 'locked';

interface LessonItemProps {
  id: string;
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
    style: 'border-primary/30 bg-card shadow-sm',
  },
  locked: {
    icon: <Lock className="size-5 text-muted-foreground" />,
    style: 'border-border bg-secondary opacity-60',
  },
};

function LessonItem({ id, title, status, xp }: LessonItemProps) {
  const { category } = useParams();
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

  return <Link to={`/learn/${category}/${id}`}>{content}</Link>;
}

const categoryNames: Record<string, string> = {
  'basic-cs': 'Basic CS',
  frontend: 'Frontend',
  backend: 'Backend',
  infra: 'Infra',
};

const sampleLessons: LessonItemProps[] = [
  { id: 'lesson-1', title: '배열과 연결 리스트', status: 'completed', xp: 15 },
  { id: 'lesson-2', title: '스택과 큐', status: 'completed', xp: 15 },
  { id: 'lesson-3', title: '해시 테이블', status: 'available', xp: 20 },
  { id: 'lesson-4', title: '트리와 그래프', status: 'locked', xp: 20 },
  { id: 'lesson-5', title: '정렬 알고리즘', status: 'locked', xp: 25 },
  { id: 'lesson-6', title: '탐색 알고리즘', status: 'locked', xp: 25 },
];

export default function CategoryPage() {
  const { category } = useParams();
  const title = categoryNames[category ?? ''] ?? category;

  return (
    <div className="flex flex-col gap-5 p-4">
      <div>
        <h1 className="font-display text-xl font-bold text-foreground">{title}</h1>
        <p className="text-sm text-muted-foreground">
          {sampleLessons.filter((l) => l.status === 'completed').length}/{sampleLessons.length} 레슨 완료
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {sampleLessons.map((lesson) => (
          <LessonItem key={lesson.id} {...lesson} />
        ))}
      </div>
    </div>
  );
}
