import type { ReactNode } from 'react';

interface DocSubheadingProps {
  children: ReactNode;
}

export function DocSubheading({ children }: DocSubheadingProps) {
  return <h3 className="pt-4 text-lg leading-snug font-bold">{children}</h3>;
}
