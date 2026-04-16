import * as React from 'react';

import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const progressBarVariants = cva(
  'relative h-3 w-full overflow-hidden rounded-pill bg-secondary',
  {
    variants: {
      color: {
        primary: '[&>div]:bg-primary',
        success: '[&>div]:bg-success',
        warning: '[&>div]:bg-warning',
        danger: '[&>div]:bg-danger',
        xp: '[&>div]:bg-xp',
      },
    },
    defaultVariants: {
      color: 'primary',
    },
  },
);

export interface ProgressBarProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>,
    VariantProps<typeof progressBarVariants> {
  /** Progress value from 0 to 100. */
  value: number;
}

const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ className, color, value, ...props }, ref) => {
    const clamped = Math.min(100, Math.max(0, value));
    return (
      <div
        ref={ref}
        className={cn(progressBarVariants({ color, className }))}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        {...props}
      >
        {/* Dynamic width requires runtime style — only exception to the no-inline-style rule */}
        <div
          className="h-full rounded-pill transition-all duration-500 ease-out"
          style={{ width: `${clamped}%` }}
        />
      </div>
    );
  },
);
ProgressBar.displayName = 'ProgressBar';

export { ProgressBar, progressBarVariants };
