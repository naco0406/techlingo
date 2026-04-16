import { useNavigate, useParams } from 'react-router-dom';

import { Button } from '@/components/ui/button';

export default function LessonPage() {
  const { category, lessonId } = useParams();
  const navigate = useNavigate();

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 p-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {category} &middot; {lessonId}
        </p>
        <h1 className="font-display text-2xl font-bold text-foreground">해시 테이블</h1>
        <p className="text-sm text-muted-foreground">이 레슨에서는 해시 테이블의 원리를 학습합니다</p>
      </div>

      <div className="flex w-full flex-col gap-3">
        <Button size="lg" className="w-full">
          학습 시작
        </Button>
        <Button
          variant="ghost"
          size="md"
          className="w-full"
          onClick={() => navigate(`/learn/${category}`)}
        >
          돌아가기
        </Button>
      </div>
    </div>
  );
}
