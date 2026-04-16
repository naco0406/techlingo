import { NavLink } from 'react-router-dom';

import { BookOpen, Home, Trophy, User } from 'lucide-react';

import { cn } from '@/lib/utils';

interface NavTab {
  to: string;
  label: string;
  icon: React.ReactNode;
}

const tabs: NavTab[] = [
  { to: '/', label: '홈', icon: <Home className="size-5" /> },
  { to: '/learn', label: '학습', icon: <BookOpen className="size-5" /> },
  { to: '/leaderboard', label: '리더보드', icon: <Trophy className="size-5" /> },
  { to: '/profile', label: '프로필', icon: <User className="size-5" /> },
];

export function BottomNav() {
  return (
    <nav
      className="shrink-0 bg-card shadow-[0_-1px_8px_rgba(0,0,0,0.04)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="flex h-[60px] items-stretch">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.to === '/'}
            className={({ isActive }) =>
              cn(
                'flex flex-1 flex-col items-center justify-center gap-1 text-xs font-medium transition-colors',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground',
              )
            }
          >
            {({ isActive }) => (
              <>
                <div
                  className={cn(
                    'flex size-9 items-center justify-center rounded-pill transition-all duration-200',
                    isActive && 'bg-primary-surface',
                  )}
                >
                  {tab.icon}
                </div>
                <span className="text-[11px]">{tab.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
