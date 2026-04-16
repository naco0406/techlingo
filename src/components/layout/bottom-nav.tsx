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
      className="shrink-0 border-t border-border bg-card"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="flex h-16 items-stretch">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.to === '/'}
            className={({ isActive }) =>
              cn(
                'flex flex-1 flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors',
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
                    'flex size-8 items-center justify-center rounded-pill transition-all duration-200',
                    isActive && 'bg-primary-surface scale-110',
                  )}
                >
                  {tab.icon}
                </div>
                <span>{tab.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
