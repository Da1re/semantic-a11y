import type { SampleId } from '@/pages/playground/constants/sample';
import { useAuditQuery } from '@/pages/playground/hooks/query/use-audit-query';

// 직접 점검 쿼리를 불러서, 플레이그라운드에서 이미 점검한 샘플은 캐시를 그대로 쓴다.
// 검수 대기열은 AI 연결 없이 샘플의 mock 판정만 모은다(키를 이 페이지까지 들고 오지 않는다).
// 제목의 건수와 목록이 같은 쿼리를 각자 부르므로, 거르는 기준을 여기 한 곳에 둔다
export function useReviewItems(sampleId: SampleId) {
  const { data, error } = useAuditQuery({ kind: 'sample', sampleId, llm: null }, null);
  const items = data?.violations.filter((violation) => violation.needsReview);
  return { items, error };
}
