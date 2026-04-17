import { memo, useCallback, useEffect, useRef, useState } from 'react';

import { Teki, type TekiMood } from '@/components/mascot/teki';
import { Button } from '@/components/ui/button';
import { CircularProgress } from '@/components/ui/circular-progress';
import { CodeBlock } from '@/components/ui/code-block';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

/* ── Layout primitives ─────────────────────────────────────── */

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

function Section({ title, children }: SectionProps) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-display text-lg font-bold text-foreground">{title}</h2>
      {children}
    </section>
  );
}

interface SubSectionProps {
  label: string;
  children: React.ReactNode;
}

function SubSection({ label, children }: SubSectionProps) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </h3>
      {children}
    </div>
  );
}

interface DemoCardProps {
  children: React.ReactNode;
  className?: string;
}

function DemoCard({ children, className }: DemoCardProps) {
  return (
    <div className={cn('rounded-card bg-card p-4 shadow-[var(--shadow-card)]', className)}>
      {children}
    </div>
  );
}

/* ── 1. Mascot ─────────────────────────────────────────────── */

const MOODS: TekiMood[] = ['idle', 'happy', 'sad', 'thinking', 'celebrating'];
const SIZES = [32, 48, 72, 100] as const;

const MOOD_LABEL: Record<TekiMood, string> = {
  idle: '기본 상태',
  happy: '정답!',
  sad: '오답',
  thinking: '문제 풀이 중',
  celebrating: '레슨 완료!',
};

const MOOD_ANIM: Record<TekiMood, string> = {
  idle: 'animate-teki-float',
  happy: 'animate-teki-bounce',
  sad: 'animate-teki-droop',
  thinking: 'animate-teki-float',
  celebrating: 'animate-teki-bounce',
};

function MascotSection(): React.ReactElement {
  const [mood, setMood] = useState<TekiMood>('idle');
  const [size, setSize] = useState<number>(100);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const handleMoodClick = useCallback<React.MouseEventHandler<HTMLButtonElement>>((e) => {
    const next = e.currentTarget.dataset.mood as TekiMood;
    setMood(next);
    const el = wrapperRef.current;
    if (!el) return;
    for (const anim of Object.values(MOOD_ANIM)) {
      el.classList.remove(anim);
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.classList.add(MOOD_ANIM[next]);
      });
    });
  }, []);

  const handleSizeClick = useCallback<React.MouseEventHandler<HTMLButtonElement>>((e) => {
    setSize(Number(e.currentTarget.dataset.size));
  }, []);

  return (
    <Section title="Mascot — Teki">
      <DemoCard className="flex flex-col items-center gap-4 py-8">
        <div
          ref={wrapperRef}
          className={cn('flex items-center justify-center', MOOD_ANIM[mood])}
        >
          <Teki mood={mood} size={size} />
        </div>
        <div className="flex flex-col items-center gap-1">
          <p className="font-display text-base font-bold capitalize text-foreground">{mood}</p>
          <p className="text-xs text-muted-foreground">{MOOD_LABEL[mood]}</p>
        </div>
      </DemoCard>

      <SubSection label="Mood">
        <div className="flex gap-2">
          {MOODS.map((m) => (
            <button
              key={m}
              type="button"
              data-mood={m}
              onClick={handleMoodClick}
              aria-label={`무드: ${m}`}
              className={cn(
                'flex-1 rounded-pill py-3 text-center text-xs font-bold transition-colors',
                mood === m
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground',
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </SubSection>

      <SubSection label="Size">
        <div className="flex gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              data-size={s}
              onClick={handleSizeClick}
              aria-label={`크기: ${s}px`}
              className={cn(
                'flex-1 rounded-pill py-3 text-center text-xs font-bold transition-colors',
                size === s
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground',
              )}
            >
              {s}px
            </button>
          ))}
        </div>
      </SubSection>
    </Section>
  );
}

/* ── 2. Colors ─────────────────────────────────────────────── */

interface ColorDef {
  label: string;
  bg: string;
  text: string;
}

const BRAND: ColorDef[] = [
  { label: 'Primary', bg: 'bg-primary', text: 'text-primary-foreground' },
  { label: 'Hover', bg: 'bg-primary-hover', text: 'text-primary-foreground' },
  { label: 'Surface', bg: 'bg-primary-surface', text: 'text-primary' },
];

const SEMANTIC: ColorDef[] = [
  { label: 'Success', bg: 'bg-success', text: 'text-success-foreground' },
  { label: 'Danger', bg: 'bg-danger', text: 'text-danger-foreground' },
  { label: 'Warning', bg: 'bg-warning', text: 'text-warning-foreground' },
  { label: 'Info', bg: 'bg-info', text: 'text-info-foreground' },
  { label: 'XP', bg: 'bg-xp', text: 'text-xp-foreground' },
];

const SURFACES: ColorDef[] = [
  { label: 'Success', bg: 'bg-success-surface', text: 'text-success' },
  { label: 'Danger', bg: 'bg-danger-surface', text: 'text-danger' },
  { label: 'Warning', bg: 'bg-warning-surface', text: 'text-warning' },
  { label: 'Info', bg: 'bg-info-surface', text: 'text-info' },
  { label: 'XP', bg: 'bg-xp-surface', text: 'text-xp-foreground' },
];

const NEUTRALS: ColorDef[] = [
  { label: 'BG', bg: 'bg-background', text: 'text-muted-foreground' },
  { label: 'Card', bg: 'bg-card', text: 'text-muted-foreground' },
  { label: '2nd', bg: 'bg-secondary', text: 'text-secondary-foreground' },
  { label: 'Muted', bg: 'bg-muted', text: 'text-muted-foreground' },
  { label: 'Border', bg: 'bg-border', text: 'text-foreground' },
  { label: 'FG', bg: 'bg-foreground', text: 'text-primary-foreground' },
];

interface ColorStripProps {
  colors: ColorDef[];
}

function ColorStrip({ colors }: ColorStripProps) {
  return (
    <div className="flex overflow-hidden rounded-lg ring-1 ring-border">
      {colors.map((c) => (
        <div
          key={c.label}
          className={cn(
            'flex flex-1 items-center justify-center border-l border-border/40 py-4 first:border-l-0',
            c.bg,
          )}
        >
          <span className={cn('text-xs font-bold leading-none', c.text)}>{c.label}</span>
        </div>
      ))}
    </div>
  );
}

function ColorPalette(): React.ReactElement {
  return (
    <Section title="Colors">
      <SubSection label="Brand">
        <ColorStrip colors={BRAND} />
      </SubSection>
      <SubSection label="Semantic">
        <ColorStrip colors={SEMANTIC} />
      </SubSection>
      <SubSection label="Surface">
        <ColorStrip colors={SURFACES} />
      </SubSection>
      <SubSection label="Neutral">
        <ColorStrip colors={NEUTRALS} />
      </SubSection>
    </Section>
  );
}

/* ── 3. Typography ─────────────────────────────────────────── */

function TypographySection(): React.ReactElement {
  return (
    <Section title="Typography">
      <SubSection label="Display — Sora">
        <DemoCard className="flex flex-col gap-3">
          <h1 className="font-display text-2xl font-bold">Heading 1 — 2xl</h1>
          <h2 className="font-display text-xl font-bold">Heading 2 — xl</h2>
          <h3 className="font-display text-lg font-bold">Heading 3 — lg</h3>
          <h4 className="font-display text-base font-bold">Heading 4 — base</h4>
        </DemoCard>
      </SubSection>

      <SubSection label="Body — Plus Jakarta Sans">
        <DemoCard className="flex flex-col gap-2">
          <p className="text-base font-bold">Bold — 700</p>
          <p className="text-base font-semibold">Semibold — 600</p>
          <p className="text-base">Regular — 400</p>
          <p className="text-sm text-muted-foreground">Caption — sm</p>
          <p className="text-xs text-muted-foreground">Small — xs</p>
        </DemoCard>
      </SubSection>
    </Section>
  );
}

/* ── 4. Buttons ────────────────────────────────────────────── */

function ButtonsSection(): React.ReactElement {
  return (
    <Section title="Buttons">
      <SubSection label="Variants">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
      </SubSection>

      <SubSection label="Sizes">
        <div className="flex items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </SubSection>

      <SubSection label="States">
        <div className="flex items-center gap-3">
          <Button>Default</Button>
          <Button state="loading">Loading</Button>
          <Button disabled>Disabled</Button>
        </div>
      </SubSection>

      <SubSection label="3D Depth">
        <p className="text-xs text-muted-foreground">눌러서 depth 효과를 확인하세요</p>
        <div className="flex flex-col gap-3">
          <Button variant="primary" size="lg" className="w-full">Primary</Button>
          <Button variant="secondary" size="lg" className="w-full">Secondary</Button>
          <Button variant="destructive" size="lg" className="w-full">Destructive</Button>
        </div>
      </SubSection>
    </Section>
  );
}

/* ── 5. Progress ───────────────────────────────────────────── */

const PROGRESS_COLORS = ['primary', 'success', 'warning', 'danger', 'xp'] as const;

function ProgressSection(): React.ReactElement {
  return (
    <Section title="Progress">
      <SubSection label="Bar">
        <DemoCard className="flex flex-col gap-3">
          {PROGRESS_COLORS.map((color) => (
            <div key={color} className="flex items-center gap-3">
              <span className="w-16 text-right text-xs font-medium capitalize text-muted-foreground">
                {color}
              </span>
              <ProgressBar value={65} color={color} className="flex-1" />
            </div>
          ))}
        </DemoCard>
      </SubSection>

      <SubSection label="Circular">
        <DemoCard className="flex justify-around py-6">
          {PROGRESS_COLORS.map((color, idx) => {
            const val = 30 + idx * 15;
            return (
              <CircularProgress key={color} value={val} size={52} strokeWidth={6} color={color}>
                <span className="font-display text-xs font-bold">{val}%</span>
              </CircularProgress>
            );
          })}
        </DemoCard>
      </SubSection>
    </Section>
  );
}

/* ── 6. Code Block ─────────────────────────────────────────── */

const CODE_SAMPLE = `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`;

function CodeBlockSection(): React.ReactElement {
  return (
    <Section title="Code Block">
      <SubSection label="Syntax">
        <CodeBlock code={CODE_SAMPLE} />
      </SubSection>
      <SubSection label="Fill-in-blank">
        <CodeBlock code="const result = arr.___((a, b) => a + b, 0);" highlightBlank="reduce" />
      </SubSection>
    </Section>
  );
}

/* ── 7. Animations ─────────────────────────────────────────── */

interface AnimCardProps {
  cls: string;
  label: string;
  desc: string;
}

const AnimCard = memo(function AnimCard({ cls, label, desc }: AnimCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleEnd = (): void => {
      el.classList.remove(cls);
    };
    el.addEventListener('animationend', handleEnd);
    return () => el.removeEventListener('animationend', handleEnd);
  }, [cls]);

  const replay = useCallback((): void => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove(cls);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.classList.add(cls);
      });
    });
  }, [cls]);

  return (
    <button
      type="button"
      onClick={replay}
      aria-label={`${label} 애니메이션 재생`}
      className="flex flex-col items-center gap-2 rounded-card bg-card p-4 shadow-[var(--shadow-card)] transition-transform active:scale-[0.96]"
    >
      <div
        ref={ref}
        className="flex size-12 items-center justify-center rounded-button bg-primary"
      >
        <span className="font-display text-sm font-bold text-primary-foreground">A</span>
      </div>
      <span className="text-xs font-semibold leading-tight text-foreground">{label}</span>
      <span className="text-xs leading-tight text-muted-foreground">{desc}</span>
    </button>
  );
});

interface InfiniteAnimCardProps {
  cls: string;
  label: string;
  desc: string;
}

function InfiniteAnimCard({ cls, label, desc }: InfiniteAnimCardProps) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-card bg-card p-4 shadow-[var(--shadow-card)]">
      <div className={cn('flex size-12 items-center justify-center rounded-button bg-primary', cls)}>
        <span className="font-display text-sm font-bold text-primary-foreground">A</span>
      </div>
      <span className="text-xs font-semibold text-foreground">{label}</span>
      <span className="text-xs text-muted-foreground">{desc}</span>
    </div>
  );
}

function AnimationsSection(): React.ReactElement {
  return (
    <Section title="Animations">
      <SubSection label="One-shot">
        <p className="text-xs text-muted-foreground">탭하여 재생</p>
        <div className="grid grid-cols-2 gap-3">
          <AnimCard cls="animate-shake" label="Shake" desc="오답 피드백" />
          <AnimCard cls="animate-bounce-in" label="Bounce In" desc="정답 등장" />
          <AnimCard cls="animate-pop" label="Pop" desc="셀레브레이션" />
          <AnimCard cls="animate-xp-gain" label="XP Gain" desc="XP 획득" />
          <AnimCard cls="animate-teki-bounce" label="Teki Bounce" desc="Teki 기쁨" />
          <AnimCard cls="animate-teki-droop" label="Teki Droop" desc="Teki 슬픔" />
        </div>
      </SubSection>

      <SubSection label="Infinite">
        <div className="grid grid-cols-2 gap-3">
          <InfiniteAnimCard cls="animate-teki-float" label="Float" desc="Teki 대기" />
          <InfiniteAnimCard cls="animate-pulse-glow" label="Pulse Glow" desc="포커스 링" />
        </div>
      </SubSection>
    </Section>
  );
}

/* ── 8. Elevation & Radius ─────────────────────────────────── */

function ElevationSection(): React.ReactElement {
  return (
    <Section title="Elevation & Radius">
      <SubSection label="Shadows">
        <div className="flex flex-col gap-3">
          <div className="rounded-card bg-card px-4 py-3 shadow-[var(--shadow-card)]">
            <span className="text-sm font-medium">Card</span>
          </div>
          <div className="rounded-card bg-card px-4 py-3 shadow-[var(--shadow-card-hover)]">
            <span className="text-sm font-medium">Card Hover</span>
          </div>
          <div className="rounded-card bg-card px-4 py-3 shadow-[var(--shadow-elevated)]">
            <span className="text-sm font-medium">Elevated</span>
          </div>
        </div>
      </SubSection>

      <SubSection label="Border Radius">
        <div className="flex flex-col gap-2">
          {[
            { label: 'sm — 8px', cls: 'rounded-sm' },
            { label: 'md — 10px', cls: 'rounded-md' },
            { label: 'lg — 12px', cls: 'rounded-lg' },
            { label: 'card — 16px', cls: 'rounded-card' },
            { label: 'pill — 9999px', cls: 'rounded-pill' },
          ].map((r) => (
            <div
              key={r.label}
              className={cn('flex h-12 items-center px-4 bg-primary', r.cls)}
            >
              <span className="text-xs font-bold text-primary-foreground">{r.label}</span>
            </div>
          ))}
        </div>
      </SubSection>
    </Section>
  );
}

/* ── 9. Skeleton ───────────────────────────────────────────── */

function SkeletonSection(): React.ReactElement {
  return (
    <Section title="Skeleton">
      <DemoCard className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <Skeleton className="size-12 rounded-pill" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
        <Skeleton className="h-24 w-full" />
        <div className="grid grid-cols-2 gap-3">
          <Skeleton className="h-16" />
          <Skeleton className="h-16" />
        </div>
      </DemoCard>
    </Section>
  );
}

/* ── Page ───────────────────────────────────────────────────── */

export default function DesignSystemPage() {
  return (
    <div className="flex flex-col gap-12 p-4 pb-24">
      <header className="flex items-center gap-4">
        <Teki mood="celebrating" size={48} />
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Design System</h1>
          <p className="text-sm text-muted-foreground">Techlingo UI Kit</p>
        </div>
      </header>

      <MascotSection />
      <ColorPalette />
      <TypographySection />
      <ButtonsSection />
      <ProgressSection />
      <CodeBlockSection />
      <AnimationsSection />
      <ElevationSection />
      <SkeletonSection />
    </div>
  );
}
