import { SAMPLE_ID } from '../../constants/sample';
import { ReviewStoreProvider } from '../../store/review-store-provider';
import { ReviewIntro } from './intro';
import { ReviewSampleSection } from './review-sample-section';

export function ReviewPage() {
  return (
    <ReviewStoreProvider>
      {/* 점검하기 탭과 바깥 폭·여백을 같게 해서 탭을 오갈 때 제목과 탭이 옆으로 움직이지 않게 한다 */}
      <div className="mx-auto max-w-6xl px-4 py-[clamp(28px,4vw,48px)] sm:px-6">
        <ReviewIntro />
        <div className="max-w-220">
          {Object.values(SAMPLE_ID).map((sampleId) => (
            <ReviewSampleSection key={sampleId} sampleId={sampleId} />
          ))}
        </div>
      </div>
    </ReviewStoreProvider>
  );
}
