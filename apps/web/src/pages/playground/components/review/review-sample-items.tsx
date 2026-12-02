import { useMessages, type SiteLocale } from '@/app/i18n';
import type { SampleId } from '../../constants/sample';
import { ReviewItem } from './review-item';
import { ReviewEmpty, useReviewItems } from './sample-group';

// 검수 대기열은 AI 연결 없이 샘플 mock 판정만 돌려서, 날 수 있는 오류는 점검 실행 실패 하나뿐이다.
// 점검 쿼리의 오류 문장은 한국어로 정규화돼 있어 이 화면 언어에 맞춘 문장을 따로 둔다
const MESSAGES: Record<SiteLocale, { error: string; loading: string }> = {
  ko: { error: '점검을 실행하지 못했어요. 페이지를 새로고침한 뒤 다시 시도해 주세요.', loading: '점검하고 있어요.' },
  en: { error: "We couldn't run the check. Refresh the page and try again.", loading: 'Running the check…' },
};

interface ReviewSampleItemsProps {
  sampleId: SampleId;
}

export function ReviewSampleItems({ sampleId }: ReviewSampleItemsProps) {
  const messages = useMessages(MESSAGES);
  const { items, error } = useReviewItems(sampleId);
  if (error) return <p className="mt-3.5 rounded-2xl bg-crit-soft p-3 text-crit">{messages.error}</p>;
  if (!items) return <p className="mt-3.5 text-sub">{messages.loading}</p>;
  if (items.length === 0) return <ReviewEmpty />;

  return (
    <ol className="mt-3.5 grid gap-3.5">
      {items.map((violation) => (
        <ReviewItem key={violation.fingerprint} violation={violation} />
      ))}
    </ol>
  );
}
