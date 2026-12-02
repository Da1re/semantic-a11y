import { SAMPLE_LABEL, type SampleId } from '../../constants/sample';
import { ReviewSampleItems } from './review-sample-items';
import { ReviewCount } from './sample-group';

interface ReviewSampleSectionProps {
  sampleId: SampleId;
}

export function ReviewSampleSection({ sampleId }: ReviewSampleSectionProps) {
  const titleId = `review-${sampleId}-title`;

  return (
    <section aria-labelledby={titleId} className="mt-9">
      <h2 id={titleId} className="flex flex-wrap items-center gap-2.5 text-[21px] font-bold tracking-[-0.02em]">
        {SAMPLE_LABEL[sampleId].ko}
        <ReviewCount sampleId={sampleId} />
      </h2>
      <ReviewSampleItems sampleId={sampleId} />
    </section>
  );
}
