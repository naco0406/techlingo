import * as React from 'react';

import { cn } from '@/lib/utils';

export interface CodeBlockProps extends React.HTMLAttributes<HTMLPreElement> {
  code: string;
  /** Highlight a specific token by wrapping ___TOKEN___ in the code string. */
  highlightBlank?: string;
}

const CodeBlock = React.forwardRef<HTMLPreElement, CodeBlockProps>(
  ({ code, highlightBlank, className, ...props }, ref) => {
    const rendered = highlightBlank
      ? code.replace(
          '___',
          `<span class="rounded bg-primary/20 px-1.5 py-0.5 text-primary font-bold">${highlightBlank}</span>`,
        )
      : code;

    return (
      <pre
        ref={ref}
        className={cn(
          'overflow-x-auto rounded-button bg-code-bg p-4 text-sm leading-relaxed',
          className,
        )}
        {...props}
      >
        <code
          className="font-mono text-code-text"
          dangerouslySetInnerHTML={highlightBlank ? { __html: rendered } : undefined}
        >
          {highlightBlank ? undefined : code}
        </code>
      </pre>
    );
  },
);
CodeBlock.displayName = 'CodeBlock';

export { CodeBlock };
