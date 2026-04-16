import { Flame, Heart, Trophy, Zap } from 'lucide-react';

import { ProgressBar } from '@/components/ui/progress-bar';
import { cn } from '@/lib/utils';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  bg: string;
}

function StatCard({ icon, label, value, bg }: StatCardProps) {
  return (
    <div className={cn('flex flex-col items-center gap-1.5 rounded-card p-4', bg)}>
      {icon}
      <span className="font-display text-lg font-bold text-foreground">{value}</span>
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-6 p-4">
      {/* Avatar + name */}
      <div className="flex flex-col items-center gap-3 pt-2">
        <div className="flex size-20 items-center justify-center rounded-pill bg-primary-surface">
          <span className="font-display text-2xl font-bold text-primary">TL</span>
        </div>
        <div className="text-center">
          <h1 className="font-display text-lg font-bold text-foreground">Techlingo 학습자</h1>
          <p className="text-sm text-muted-foreground">Level 5 &middot; 가입 30일째</p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard icon={<Zap className="size-6 fill-xp text-xp" />} label="총 XP" value="920" bg="bg-xp-surface" />
        <StatCard icon={<Flame className="size-6 fill-warning text-warning" />} label="스트릭" value="7일" bg="bg-warning-surface" />
        <StatCard icon={<Trophy className="size-6 fill-primary text-primary" />} label="완료 레슨" value="11" bg="bg-primary-surface" />
        <StatCard icon={<Heart className="size-6 fill-danger text-danger" />} label="남은 하트" value="5" bg="bg-danger-surface" />
      </div>

      {/* Level progress */}
      <div className="rounded-card bg-card p-4 shadow-[var(--shadow-card)]">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-display text-sm font-semibold text-foreground">Level 5</span>
          <span className="text-xs text-muted-foreground">920 / 1200 XP</span>
        </div>
        <ProgressBar value={77} color="xp" />
      </div>
    </div>
  );
}
