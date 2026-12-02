import type { ReactNode } from 'react';
import type { KwcagId, ReportLocale } from '@semantic-a11y/core';
import { PET_NAME, PET_TONE, PetSprite, toPetKind } from '@/app/mascot';

// 화면낭독기에는 "누가 맡았는지"로 들리게 숨김 글자를 붙인다. 영어는 어순이 달라 이름 앞에 둔다
const WHO_TEXT: Record<ReportLocale, (name: string) => ReactNode> = {
  ko: (name) => (
    <>
      {name}
      <span className="sr-only"> 담당</span>
    </>
  ),
  en: (name) => (
    <>
      <span className="sr-only">Handled by </span>
      {name}
    </>
  ),
};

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
      <span lang={locale}>{WHO_TEXT[locale](PET_NAME[kind][locale])}</span>
    </span>
  );
}
