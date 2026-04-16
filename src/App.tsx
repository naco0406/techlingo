import { BrowserRouter } from 'react-router-dom';

import { AppShell } from '@/components/layout/app-shell';
import { LessonProvider } from '@/lib/lesson-context';

export function App() {
  return (
    <BrowserRouter>
      <LessonProvider>
        <AppShell />
      </LessonProvider>
    </BrowserRouter>
  );
}
