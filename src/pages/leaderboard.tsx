import { cn } from '@/lib/utils';

interface LeaderboardEntry {
  rank: number;
  name: string;
  xp: number;
}

const leaderboard: LeaderboardEntry[] = [
  { rank: 1, name: '김민수', xp: 1240 },
  { rank: 2, name: '이서연', xp: 1180 },
  { rank: 3, name: '박지원', xp: 1050 },
  { rank: 4, name: '나 (You)', xp: 920 },
  { rank: 5, name: '최하늘', xp: 870 },
  { rank: 6, name: '정예린', xp: 810 },
  { rank: 7, name: '한승우', xp: 750 },
];

function RankBadge({ rank }: { rank: number }) {
  if (rank <= 3) {
    const colors = ['bg-xp text-xp-foreground', 'bg-secondary text-secondary-foreground', 'bg-warning-surface text-warning'];
    return (
      <div className={cn('flex size-8 items-center justify-center rounded-pill font-display text-xs font-bold', colors[rank - 1])}>
        {rank}
      </div>
    );
  }
  return (
    <div className="flex size-8 items-center justify-center font-display text-sm font-semibold text-muted-foreground">
      {rank}
    </div>
  );
}

export default function LeaderboardPage() {
  return (
    <div className="flex flex-col gap-5 p-4">
      <div>
        <h1 className="font-display text-xl font-bold text-foreground">리더보드</h1>
        <p className="text-sm text-muted-foreground">이번 주 랭킹</p>
      </div>

      <div className="flex flex-col gap-2">
        {leaderboard.map((entry) => (
          <div
            key={entry.rank}
            className={cn(
              'flex items-center gap-3 rounded-card p-3 transition-colors',
              entry.name.includes('You') ? 'bg-primary-surface' : 'bg-card',
            )}
          >
            <RankBadge rank={entry.rank} />
            <span className={cn('flex-1 text-sm font-medium', entry.name.includes('You') ? 'font-bold text-primary' : 'text-foreground')}>
              {entry.name}
            </span>
            <span className="font-display text-sm font-semibold text-muted-foreground">{entry.xp} XP</span>
          </div>
        ))}
      </div>
    </div>
  );
}
