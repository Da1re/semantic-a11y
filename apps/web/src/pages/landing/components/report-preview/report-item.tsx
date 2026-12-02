import type { ReactNode } from 'react';
import { SEVERITY_LABEL } from '@semantic-a11y/core';
import { useLocaleStore, useMessages, type SiteLocale } from '@/app/i18n';
import { PET_NAME, PET_TONE, SeverityIcon, type PetKind } from '@/app/mascot';
import { PetBadge } from '../../shared';

// 심각도는 색만으로 알리지 않도록 모양이 다른 아이콘과 글자를 함께 쓴다. 글자는 실제 리포트와 같게 core 라벨을 쓴다
const SEVERITY = {
  critical: { chip: 'bg-crit-soft text-crit', pin: 'bg-crit' },
  serious: { chip: 'bg-ser-soft text-ser', pin: 'bg-ser' },
} as const;

// 번호를 읽어 줄 때 한국어는 "1번", 영어는 "Item 1"로 어순이 달라 숨김 글자 자리를 언어별로 둔다
const MESSAGES: Record<SiteLocale, { ai: string; pin: (no: number) => ReactNode }> = {
  ko: {
    ai: 'AI 판정',
    pin: (no) => (
      <>
        {no}
        <span className="sr-only">번</span>
      </>
    ),
  },
  en: {
    ai: 'AI judgment',
    pin: (no) => (
      <>
        <span className="sr-only">Item </span>
        {no}
      </>
    ),
  },
};

interface ReportItemProps {
  no: number;
  kind: PetKind;
  severity: keyof typeof SEVERITY;
  title: string;
  reason: string;
}

// 번호 핀이 네모면 AI 판정, 동그라미면 규칙 판정(체험하기 화면과 같은 약속)
export function ReportItem({ no, kind, severity, title, reason }: ReportItemProps) {
  const messages = useMessages(MESSAGES);
  const locale = useLocaleStore((state) => state.locale);
  const tone = SEVERITY[severity];

  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl bg-surface p-3 inset-ring-2 inset-ring-line">
      <div className={`grid w-13 justify-items-center gap-0.5 text-xs font-bold ${PET_TONE[kind].text}`}>
        <PetBadge kind={kind} size="sm" />
        {PET_NAME[kind][locale]}
      </div>
      <div>
        <p className="flex flex-wrap items-center gap-1.5">
          <span className={`grid size-6 place-items-center rounded-md text-xs font-bold text-white ${tone.pin}`}>
            {messages.pin(no)}
          </span>
          <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-px text-xs font-bold ${tone.chip}`}>
            <SeverityIcon severity={severity} />
            {SEVERITY_LABEL[severity][locale]}
          </span>
          <span className="inline-flex rounded-lg bg-paper px-2 py-px text-xs font-bold text-ink inset-ring-[1.5px] inset-ring-line-strong">
            {messages.ai}
          </span>
        </p>
        <p className="mt-1.5 text-[15px] font-bold">{title}</p>
        <p className="mt-0.5 line-clamp-2 text-sm text-sub">{reason}</p>
      </div>
    </li>
  );
}
