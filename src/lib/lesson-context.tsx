import { createContext, useContext, useMemo, useState } from 'react';

type Setter = (value: number | ((prev: number) => number)) => void;

interface LessonContextValue {
  progress: number;
  hearts: number;
  setProgress: Setter;
  setHearts: Setter;
}

const LessonContext = createContext<LessonContextValue | null>(null);

export function LessonProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState(0);
  const [hearts, setHearts] = useState(5);

  const value = useMemo(
    () => ({ progress, hearts, setProgress, setHearts }),
    [progress, hearts],
  );

  return <LessonContext.Provider value={value}>{children}</LessonContext.Provider>;
}

export function useLessonContext() {
  const ctx = useContext(LessonContext);
  if (!ctx) throw new Error('useLessonContext must be used within LessonProvider');
  return ctx;
}
