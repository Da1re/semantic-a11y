import type { ReactNode } from 'react';

interface LandingBandProps {
  titleId: string;
  id?: string;
  className?: string;
  children: ReactNode;
}

// 안쪽 폭은 헤더와 같은 줄에 맞춘다
export function LandingBand({ titleId, id, className = '', children }: LandingBandProps) {
  return (
    <section id={id} aria-labelledby={titleId} className={`py-[clamp(48px,7vw,96px)] ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}
