import { REVIEW_STATUS } from '@/pages/playground/constants/review-status';
import type { ReviewDecision } from '@/pages/playground/store/review-store';

// 결정 뒤 초점이 이 문장으로 오므로, 결정이 리포트에 무엇을 바꾸는지까지 한 번에 읽히게 쓴다
export function toDecisionText(decision: ReviewDecision | undefined, isRejecting: boolean): string {
  if (decision?.status === REVIEW_STATUS.APPROVED) return '승인했어요. 리포트에 그대로 실어요.';
  if (decision?.status === REVIEW_STATUS.REJECTED) return '반려했어요. 리포트 내보내기에서 빼요.';
  if (isRejecting) return '반려 사유를 적어 주세요.';
  return '아직 검수하지 않았어요.';
}
