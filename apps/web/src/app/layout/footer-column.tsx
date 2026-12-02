import type { ReactNode } from 'react';

interface FooterColumnProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function FooterColumn({ id, title, children }: FooterColumnProps) {
  return (
    <div>
      <p id={id} className="mb-2.5 font-display text-sm text-wood-light">
        {title}
      </p>
      {children}
    </div>
  );
}
