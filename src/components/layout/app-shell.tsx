import { Suspense } from 'react';

import { useLocation, useRoutes } from 'react-router-dom';

import { BottomNav } from '@/components/layout/bottom-nav';
import { PageTransition } from '@/components/layout/page-transition';
import { TopBar } from '@/components/layout/top-bar';
import { useLessonContext } from '@/lib/lesson-context';
import { useUserStore } from '@/store/user-store';

import routes from '~react-pages';

/** Matches /learn/:category/:lessonId */
const LESSON_ROUTE_RE = /^\/learn\/[^/]+\/[^/]+$/;

function AppRoutes() {
  return useRoutes(routes);
}

export function AppShell() {
  const { pathname } = useLocation();
  const isLessonMode = LESSON_ROUTE_RE.test(pathname);
  const lessonCtx = useLessonContext();
  const xp = useUserStore((s) => s.xp);
  const streak = useUserStore((s) => s.streak);
  const hearts = useUserStore((s) => s.hearts);

  return (
    <div className="app-frame mx-auto flex h-dvh w-full max-w-app flex-col overflow-x-hidden bg-background">
      {/* TopBar: pinned to top */}
      <TopBar
        {...(isLessonMode
          ? { mode: 'lesson' as const, progress: lessonCtx.progress, hearts: lessonCtx.hearts }
          : { mode: 'default' as const, xp, streak, hearts })}
      />

      {/* Content: only this region scrolls */}
      <Suspense
        fallback={
          <div className="flex flex-1 items-center justify-center font-body text-muted-foreground">
            Loading…
          </div>
        }
      >
        <PageTransition>
          <main className="flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto">
            <AppRoutes />
          </main>
        </PageTransition>
      </Suspense>

      {/* BottomNav: pinned to bottom */}
      {!isLessonMode && <BottomNav />}
    </div>
  );
}
