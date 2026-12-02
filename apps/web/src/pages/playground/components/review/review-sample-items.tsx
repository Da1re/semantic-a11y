import type { SampleId } from '../../constants/sample';
import { ReviewItem } from './review-item';
import { ReviewEmpty, useReviewItems } from './sample-group';

interface ReviewSampleItemsProps {
  sampleId: SampleId;
}

export function ReviewSampleItems({ sampleId }: ReviewSampleItemsProps) {
  const { items, error } = useReviewItems(sampleId);
  if (error) return <p className="mt-3.5 rounded-2xl bg-crit-soft p-3 text-crit">{error.message}</p>;
  if (!items) return <p className="mt-3.5 text-sub">점검하고 있어요.</p>;
  if (items.length === 0) return <ReviewEmpty />;

  return (
    <ol className="mt-3.5 grid gap-3.5">
      {items.map((violation) => (
        <ReviewItem key={violation.fingerprint} violation={violation} />
      ))}
    </ol>
  );
}
