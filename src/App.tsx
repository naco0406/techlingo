import { BrowserRouter } from 'react-router-dom';

import { AppShell } from '@/components/layout/app-shell';

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
