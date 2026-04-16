import * as React from 'react';

import { cn } from '@/lib/utils';

const RADIUS = 40;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const VIEWBOX = 100;
const CENTER = VIEWBOX / 2;

type ColorVariant = 'primary' | 'success' | 'warning' | 'danger' | 'xp';

const trackColorMap: Record<ColorVariant, string> = {
  primary: 'stroke-primary-surface',
  success: 'stroke-success-surface',
  warning: 'stroke-warning-surface',
  danger: 'stroke-danger-surface',
  xp: 'stroke-xp-surface',
};

const fillColorMap: Record<ColorVariant, string> = {
  primary: 'stroke-primary',
  success: 'stroke-success',
  warning: 'stroke-warning',
  danger: 'stroke-danger',
  xp: 'stroke-xp',
};

export interface CircularProgressProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'> {
  /** Progress 0–100. */
  value: number;
  /** Pixel size of the component. */
  size?: number;
  /** Ring thickness (SVG stroke-width units). */
  strokeWidth?: number;
  /** Color variant. */
  color?: ColorVariant;
  /** Content rendered in the center (e.g. label, icon). */
  children?: React.ReactNode;
}

const CircularProgress = React.forwardRef<HTMLDivElement, CircularProgressProps>(
  ({ value, size = 80, strokeWidth = 8, color = 'primary', children, className, ...props }, ref) => {
    const clamped = Math.min(100, Math.max(0, value));
    const offset = CIRCUMFERENCE - (clamped / 100) * CIRCUMFERENCE;

    return (
      <div
        ref={ref}
        className={cn('relative inline-flex items-center justify-center', className)}
        style={{ width: size, height: size }}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        {...props}
      >
        <svg
          viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
          className="absolute inset-0 -rotate-90"
          width={size}
          height={size}
        >
          {/* Track */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            strokeWidth={strokeWidth}
            className={trackColorMap[color]}
          />
          {/* Fill */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            className={cn(fillColorMap[color], 'transition-[stroke-dashoffset] duration-700 ease-out')}
          />
        </svg>
        {/* Center content */}
        {children && (
          <div className="relative z-10 flex flex-col items-center justify-center">
            {children}
          </div>
        )}
      </div>
    );
  },
);
CircularProgress.displayName = 'CircularProgress';

export { CircularProgress };
