import type { SampleId } from '@/pages/playground/constants/sample';
import { useReviewItems } from './use-review-items';

interface ReviewCountProps {
  sampleId: SampleId;
}

// 0건은 아래 빈 화면 문장이 이미 알려 주므로 배지를 따로 띄우지 않는다
export function ReviewCount({ sampleId }: ReviewCountProps) {
  const { items } = useReviewItems(sampleId);
  if (!items?.length) return null;

  return <span className="rounded-full bg-primary-soft px-2.5 py-px text-sm text-primary">{items.length}건</span>;
}
