import { useEffect, useRef, useState } from 'react';

import { useLocation } from 'react-router-dom';

import { cn } from '@/lib/utils';

type Direction = 'forward' | 'back' | 'fade';

function getDepth(pathname: string): number {
  return pathname.split('/').filter(Boolean).length;
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const prevPathRef = useRef(location.pathname);
  const [direction, setDirection] = useState<Direction>('fade');

  useEffect(() => {
    const prevDepth = getDepth(prevPathRef.current);
    const currDepth = getDepth(location.pathname);

    if (currDepth > prevDepth) {
      setDirection('forward');
    } else if (currDepth < prevDepth) {
      setDirection('back');
    } else {
      setDirection('fade');
    }

    prevPathRef.current = location.pathname;
  }, [location.pathname]);

  const animationClass: Record<Direction, string> = {
    forward: 'animate-slide-in-right',
    back: 'animate-slide-in-left',
    fade: 'animate-fade-in',
  };

  return (
    <div key={location.pathname} className={cn('flex min-h-0 flex-1 flex-col', animationClass[direction])}>
      {children}
    </div>
  );
}
