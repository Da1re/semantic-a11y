import type { JudgedBy } from '@semantic-a11y/core';
import { useMessages, type SiteLocale } from '@/app/i18n';

type MarkedJudge = Exclude<JudgedBy, 'keyboard'>;

// 체험하기 미리보기(overlay-box)와 같은 모양이다. 출처를 색이 아니라 선과 핀 모양으로 가른다
const SHAPE: Record<MarkedJudge, { box: string; pin: string }> = {
  rule: { box: 'border-solid', pin: 'rounded-full' },
  ai: { box: 'border-dashed', pin: 'rounded-md' },
};

const MESSAGES: Record<SiteLocale, Record<MarkedJudge, string>> = {
  ko: { rule: '실선 테두리 · 둥근 핀', ai: '점선 테두리 · 네모 핀' },
  en: { rule: 'Solid border · round pin', ai: 'Dashed border · square pin' },
};

interface MarkerSampleProps {
  judgedBy: MarkedJudge;
}

export function MarkerSample({ judgedBy }: MarkerSampleProps) {
  const labels = useMessages(MESSAGES);
  const shape = SHAPE[judgedBy];

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <span aria-hidden="true" className="relative inline-block h-7 w-12 flex-none">
        <span className={`absolute inset-0 top-2.5 left-2.5 rounded-sm border-2 border-ink ${shape.box}`} />
        <span
          className={`absolute top-0 left-0 grid size-5 place-items-center border-2 border-surface bg-primary text-[11px] leading-none font-bold text-white ${shape.pin}`}
        >
          1
        </span>
      </span>
      {labels[judgedBy]}
    </span>
  );
}
