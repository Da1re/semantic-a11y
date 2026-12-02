import type { SiteLocale } from '@/app/i18n';
import { REVIEW_STATUS } from '@/pages/playground/constants/review-status';
import type { ReviewDecision } from '@/pages/playground/store/review-store';

type DecisionState = 'approved' | 'rejected' | 'rejecting' | 'pending';

// 결정 뒤 초점이 이 문장으로 오므로, 결정이 리포트에 무엇을 바꾸는지까지 한 번에 읽히게 쓴다
const DECISION_TEXT: Record<SiteLocale, Record<DecisionState, string>> = {
  ko: {
    approved: '승인했어요. 리포트에 그대로 실어요.',
    rejected: '반려했어요. 리포트 내보내기에서 빼요.',
    rejecting: '반려 사유를 적어 주세요.',
    pending: '아직 검수하지 않았어요.',
  },
  en: {
    approved: 'Approved. It stays in the report as is.',
    rejected: 'Rejected. It is left out of the report export.',
    rejecting: 'Please write a reason for rejecting.',
    pending: 'Not reviewed yet.',
  },
};

function toDecisionState(decision: ReviewDecision | undefined, isRejecting: boolean): DecisionState {
  if (decision?.status === REVIEW_STATUS.APPROVED) return 'approved';
  if (decision?.status === REVIEW_STATUS.REJECTED) return 'rejected';
  if (isRejecting) return 'rejecting';
  return 'pending';
}

export function toDecisionText(decision: ReviewDecision | undefined, isRejecting: boolean, locale: SiteLocale): string {
  return DECISION_TEXT[locale][toDecisionState(decision, isRejecting)];
}
