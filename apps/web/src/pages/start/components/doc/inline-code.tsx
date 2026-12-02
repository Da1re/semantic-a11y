import type { ReactNode } from 'react';

interface InlineCodeProps {
  children: ReactNode;
  className?: string;
}

export function InlineCode({ children, className = '' }: InlineCodeProps) {
  return (
    <code className={`rounded-md bg-secondary px-1.5 py-0.5 font-mono text-[0.875em] wrap-break-word text-ink inset-ring-1 inset-ring-line ${className}`}>
      {children}
    </code>
  );
}
