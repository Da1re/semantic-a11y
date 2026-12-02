import type { KwcagId, ReportLocale } from '@semantic-a11y/core';
import { PET_NAME, PET_TONE, PetSprite, toPetKind } from '@/app/mascot';

interface ViolationWhoProps {
  kwcag: KwcagId | null;
  locale: ReportLocale;
}

// 담당 친구는 그림만으로 알리지 않고 이름을 글자로 함께 적는다
export function ViolationWho({ kwcag, locale }: ViolationWhoProps) {
  const kind = toPetKind(kwcag);
  const tone = PET_TONE[kind];

  return (
    <span className={`grid w-[52px] content-start justify-items-center gap-0.5 text-xs font-bold ${tone.text}`}>
      <span className={`grid size-11 place-items-center rounded-[14px] ${tone.bg}`}>
        <PetSprite kind={kind} className="w-8" />
      </span>
      <span lang={locale}>
        {PET_NAME[kind][locale]}
        <span className="sr-only"> 담당</span>
      </span>
    </span>
  );
}
