import type { ReactNode } from 'react';

interface ConnectedBadgeProps {
  children: ReactNode;
}

export function ConnectedBadge({ children }: ConnectedBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-0.5 font-bold text-primary">
      <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
      {children}
    </span>
  );
}
