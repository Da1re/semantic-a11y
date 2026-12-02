import { JUDGED_BY_LABEL, SEVERITY } from '@semantic-a11y/core';
import { WEB_JUDGED_BY } from '../../constants/web-judged-by';

import { usePlaygroundStore } from '../../store/use-playground-store';
import { SeverityChip } from './severity/severity-chip';

const LINE = {
  rule: { className: 'rounded-full', label: '실선 · 둥근 핀' },
  ai: { className: 'rounded-[3px] border-dashed', label: '점선 · 네모 핀' },
} as const;

export function LayerToggles() {
  const layers = usePlaygroundStore((state) => state.layers);
  const toggleLayer = usePlaygroundStore((state) => state.toggleLayer);
  const focusMode = usePlaygroundStore((state) => state.focusMode);
  const toggleFocusMode = usePlaygroundStore((state) => state.toggleFocusMode);

  return (
    <fieldset className="rounded-2xl bg-surface px-3.5 py-3 inset-ring-2 inset-ring-line">
      {/* 테두리 위가 아니라 상자 안에 제목이 오도록 띄운다 */}
      <legend className="float-left mb-2 w-full text-sm font-bold">미리보기 표시</legend>
      <div className="clear-both flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        {WEB_JUDGED_BY.map((judgedBy) => (
          <label key={judgedBy} className="flex cursor-pointer flex-wrap items-center gap-1.5">
            <input
              type="checkbox"
              checked={layers[judgedBy]}
              onChange={() => toggleLayer(judgedBy)}
              className="size-[18px] cursor-pointer accent-primary"
            />
            {JUDGED_BY_LABEL[judgedBy].ko} 판정
            <span aria-hidden="true" className={`inline-block h-3 w-6 border-2 border-ink ${LINE[judgedBy].className}`} />
            <span className="text-[13px] text-sub">{LINE[judgedBy].label}</span>
          </label>
        ))}
        <label className="flex cursor-pointer flex-wrap items-center gap-1.5">
          <input type="checkbox" checked={focusMode} onChange={toggleFocusMode} className="size-[18px] cursor-pointer accent-primary" />
          집중 모드
          <span className="text-[13px] text-sub">고른 위반만 남기고 나머지는 흐려요</span>
        </label>
      </div>
      <p className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[13px] text-sub">
        <span className="mr-1">심각도</span>
        {Object.values(SEVERITY).map((severity) => (
          <SeverityChip key={severity} severity={severity} locale="ko" />
        ))}
      </p>
    </fieldset>
  );
}
