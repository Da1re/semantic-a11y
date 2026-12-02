import { REVIEW_STATUS_LABEL, type ReviewStatus } from '../../constants/review-status';
import { useReviewStore } from '../../store/use-review-store';

const STATUS_STYLE: Record<ReviewStatus, string> = {
  approved: 'bg-primary text-white',
  rejected: 'bg-paper text-sub line-through inset-ring-[1.5px] inset-ring-line-strong',
};

interface ReviewBadgeProps {
  fingerprint: string;
  needsReview: boolean;
}

// 사람이 이미 결정한 판정은 "사람 확인" 대신 결정 결과를 보여 준다
export function ReviewBadge({ fingerprint, needsReview }: ReviewBadgeProps) {
  const status = useReviewStore((state) => state.decisions[fingerprint]?.status);
  if (status) return <span className={`rounded-lg px-2 py-px text-xs font-bold ${STATUS_STYLE[status]}`}>{REVIEW_STATUS_LABEL[status].ko}</span>;
  if (!needsReview) return null;
  return <span className="rounded-lg bg-primary-soft px-2 py-px text-xs font-bold text-primary">사람 확인</span>;
}
