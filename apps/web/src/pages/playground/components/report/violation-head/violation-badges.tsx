import type { ReactNode } from 'react';
import { JUDGED_BY_LABEL, type JudgedBy, type ReportLocale, type Violation } from '@semantic-a11y/core';
import { ReviewBadge } from '../review-badge';
import { SeverityChip } from '../severity/severity-chip';

// 판정 출처는 리포트 언어를 따른다. 영어는 용어집의 이름(Rule check·AI judgment·Keyboard test)을 쓴다
const JUDGED_BY_TEXT: Record<ReportLocale, Record<JudgedBy, string>> = {
  ko: {
    rule: `${JUDGED_BY_LABEL.rule.ko} 판정`,
    ai: `${JUDGED_BY_LABEL.ai.ko} 판정`,
    keyboard: `${JUDGED_BY_LABEL.keyboard.ko} 판정`,
  },
  en: { rule: 'Rule check', ai: 'AI judgment', keyboard: 'Keyboard test' },
};

interface ViolationBadgesProps {
  violation: Violation;
  locale: ReportLocale;
  /** 번호는 목록이 매기므로 부르는 쪽이 완성해서 넘긴다 */
  pinSlot: ReactNode;
}

export function ViolationBadges({ violation, locale, pinSlot }: ViolationBadgesProps) {
  const { fingerprint, severity, judgedBy, needsReview } = violation;

  return (
    <span className="flex flex-wrap items-center gap-1.5">
      {pinSlot}
      <SeverityChip severity={severity} locale={locale} />
      <span lang={locale} className="rounded-lg bg-paper px-2 py-px text-xs font-bold inset-ring-[1.5px] inset-ring-line-strong">
        {JUDGED_BY_TEXT[locale][judgedBy]}
      </span>
      <ReviewBadge fingerprint={fingerprint} needsReview={needsReview} />
    </span>
  );
}
