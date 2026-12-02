import type { ReactNode } from 'react';
import { SectionHeading } from './section-heading';

interface SectionIntroProps {
  titleId: string;
  kicker: string;
  title: ReactNode;
  lead: string;
}

export function SectionIntro({ titleId, kicker, title, lead }: SectionIntroProps) {
  return (
    <div>
      <p className="text-[15px] font-bold text-primary">{kicker}</p>
      <SectionHeading id={titleId} className="mt-1.5">
        {title}
      </SectionHeading>
      <p className="mt-3 max-w-[42em] text-sub">{lead}</p>
    </div>
  );
}
