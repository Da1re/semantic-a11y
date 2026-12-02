import type { ReactNode } from 'react';
import { useLocaleStore } from '@/app/i18n';
import { PET_NAME, PET_ROLE, PET_TONE, TalkBox, type PetKind } from '@/app/mascot';
import { PetBadge } from '../../shared';
import { useInView } from './use-in-view';

interface TeamTileProps {
  kind: PetKind;
  kwcag: readonly string[];
  className?: string;
  /** 꾸밈 장면. 뜻은 아래 대화창 글자로 전한다 */
  demo: ReactNode;
  line: string;
}

export function TeamTile({ kind, kwcag, className = '', demo, line }: TeamTileProps) {
  const { ref, inView } = useInView<HTMLElement>(0.35);
  const locale = useLocaleStore((state) => state.locale);
  const tone = PET_TONE[kind];

  return (
    <article
      ref={ref}
      data-play={inView}
      className={`flex flex-col gap-4 rounded-3xl bg-surface p-5.5 inset-ring-2 inset-ring-line ${className}`}
    >
      <div className="flex items-center gap-3.5">
        <PetBadge kind={kind} size="lg" />
        <div>
          <h3 className="text-[22px] font-bold tracking-tight">{PET_NAME[kind][locale]}</h3>
          <p className="mt-0.5 flex flex-wrap items-center gap-1 text-sm font-semibold text-sub">
            {PET_ROLE[kind][locale]} ·<span className="sr-only">KWCAG</span>
            {kwcag.map((code) => (
              <span key={code} className={`rounded-lg px-2 py-px text-[13px] font-bold ${tone.bg} ${tone.text}`}>
                {code}
              </span>
            ))}
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="relative flex min-h-42.5 flex-1 flex-col overflow-hidden rounded-[18px] bg-paper p-4.5 inset-ring-2 inset-ring-line"
      >
        {demo}
      </div>
      <TalkBox speaker={kind}>{line}</TalkBox>
    </article>
  );
}
