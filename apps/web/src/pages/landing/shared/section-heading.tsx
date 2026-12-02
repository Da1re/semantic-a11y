import type { ReactNode } from 'react';

interface SectionHeadingProps {
  id: string;
  className?: string;
  children: ReactNode;
}

export function SectionHeading({ id, className = '', children }: SectionHeadingProps) {
  return (
    <h2 id={id} className={`text-[clamp(26px,3.2vw,40px)] leading-[1.3] font-bold tracking-tight ${className}`}>
      {children}
    </h2>
  );
}
