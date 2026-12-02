import type { ReactNode } from 'react';
import { JUDGED_BY_LABEL, type ReportLocale, type Violation } from '@semantic-a11y/core';
import { ReviewBadge } from '../review-badge';
import { SeverityChip } from '../severity/severity-chip';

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
        {JUDGED_BY_LABEL[judgedBy][locale]}
        {locale === 'ko' && ' 판정'}
      </span>
      <ReviewBadge fingerprint={fingerprint} needsReview={needsReview} />
    </span>
  );
}
