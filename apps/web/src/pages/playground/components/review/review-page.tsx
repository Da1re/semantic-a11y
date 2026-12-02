import { SAMPLE_ID } from '../../constants/sample';
import { ReviewStoreProvider } from '../../store/review-store-provider';
import { ReviewIntro } from './intro';
import { ReviewSampleSection } from './review-sample-section';

export function ReviewPage() {
  return (
    <ReviewStoreProvider>
      <div className="mx-auto max-w-220 px-4 py-7 sm:px-6 md:py-12">
        <ReviewIntro />
        {Object.values(SAMPLE_ID).map((sampleId) => (
          <ReviewSampleSection key={sampleId} sampleId={sampleId} />
        ))}
      </div>
    </ReviewStoreProvider>
  );
}
