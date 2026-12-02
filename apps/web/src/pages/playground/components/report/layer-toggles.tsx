import { JUDGED_BY_LABEL, SEVERITY } from '@semantic-a11y/core';
import { useLocaleStore, type SiteLocale } from '@/app/i18n';
import { WEB_JUDGED_BY, type WebJudgedBy } from '../../constants/web-judged-by';

import { usePlaygroundStore } from '../../store/use-playground-store';
import { SeverityChip } from './severity/severity-chip';

const LINE_CLASS: Record<WebJudgedBy, string> = {
  rule: 'rounded-full',
  ai: 'rounded-[3px] border-dashed',
};

interface ToggleMessages {
  legend: string;
  layer: Record<WebJudgedBy, string>;
  line: Record<WebJudgedBy, string>;
  focus: string;
  focusHint: string;
  severity: string;
}

const MESSAGES: Record<SiteLocale, ToggleMessages> = {
  ko: {
    legend: '미리보기 표시',
    layer: { rule: `${JUDGED_BY_LABEL.rule.ko} 판정`, ai: `${JUDGED_BY_LABEL.ai.ko} 판정` },
    line: { rule: '실선 · 둥근 핀', ai: '점선 · 네모 핀' },
    focus: '집중 모드',
    focusHint: '고른 위반만 남기고 나머지는 흐려요',
    severity: '심각도',
  },
  en: {
    legend: 'Show on preview',
    layer: { rule: 'Rule check', ai: 'AI judgment' },
    line: { rule: 'solid line · round pin', ai: 'dashed line · square pin' },
    focus: 'Focus mode',
    focusHint: 'Keeps the selected violation and dims the rest',
    severity: 'Severity',
  },
};

export function LayerToggles() {
  const layers = usePlaygroundStore((state) => state.layers);
  const toggleLayer = usePlaygroundStore((state) => state.toggleLayer);
  const focusMode = usePlaygroundStore((state) => state.focusMode);
  const toggleFocusMode = usePlaygroundStore((state) => state.toggleFocusMode);
  const locale = useLocaleStore((state) => state.locale);
  const messages = MESSAGES[locale];

  return (
    <fieldset className="rounded-2xl bg-surface px-3.5 py-3 inset-ring-2 inset-ring-line">
      {/* 테두리 위가 아니라 상자 안에 제목이 오도록 띄운다 */}
      <legend className="float-left mb-2 w-full text-sm font-bold">{messages.legend}</legend>
      <div className="clear-both flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        {WEB_JUDGED_BY.map((judgedBy) => (
          <label key={judgedBy} className="flex cursor-pointer flex-wrap items-center gap-1.5">
            <input
              type="checkbox"
              checked={layers[judgedBy]}
              onChange={() => toggleLayer(judgedBy)}
              className="size-[18px] cursor-pointer accent-primary"
            />
            {messages.layer[judgedBy]}
            <span aria-hidden="true" className={`inline-block h-3 w-6 border-2 border-ink ${LINE_CLASS[judgedBy]}`} />
            <span className="text-[13px] text-sub">{messages.line[judgedBy]}</span>
          </label>
        ))}
        <label className="flex cursor-pointer flex-wrap items-center gap-1.5">
          <input type="checkbox" checked={focusMode} onChange={toggleFocusMode} className="size-[18px] cursor-pointer accent-primary" />
          {messages.focus}
          <span className="text-[13px] text-sub">{messages.focusHint}</span>
        </label>
      </div>
      <p className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[13px] text-sub">
        <span className="mr-1">{messages.severity}</span>
        {Object.values(SEVERITY).map((severity) => (
          <SeverityChip key={severity} severity={severity} locale={locale} />
        ))}
      </p>
    </fieldset>
  );
}
