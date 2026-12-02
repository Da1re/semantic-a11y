import type { ReportLocale } from '@semantic-a11y/core';
import { REVIEW_STATUS_LABEL, type ReviewStatus } from '../../constants/review-status';
import { usePlaygroundStore } from '../../store/use-playground-store';
import { useReviewStore } from '../../store/use-review-store';

const STATUS_STYLE: Record<ReviewStatus, string> = {
  approved: 'bg-primary text-paper',
  rejected: 'bg-paper text-sub line-through inset-ring-[1.5px] inset-ring-line-strong',
};

const NEEDS_REVIEW: Record<ReportLocale, string> = {
  ko: '사람 확인',
  en: 'Human review',
};

interface ReviewBadgeProps {
  fingerprint: string;
  needsReview: boolean;
}

// 사람이 이미 결정한 판정은 "사람 확인" 대신 결정 결과를 보여 준다.
// 같은 줄의 심각도·판정 출처 배지가 리포트 언어를 따르므로 이 배지도 리포트 언어로 맞춘다
export function ReviewBadge({ fingerprint, needsReview }: ReviewBadgeProps) {
  const status = useReviewStore((state) => state.decisions[fingerprint]?.status);
  const locale = usePlaygroundStore((state) => state.locale);
  if (status) {
    return (
      <span lang={locale} className={`rounded-lg px-2 py-px text-xs font-bold ${STATUS_STYLE[status]}`}>
        {REVIEW_STATUS_LABEL[status][locale]}
      </span>
    );
  }
  if (!needsReview) return null;
  return (
    <span lang={locale} className="rounded-lg bg-primary-soft px-2 py-px text-xs font-bold text-primary">
      {NEEDS_REVIEW[locale]}
    </span>
  );
}
