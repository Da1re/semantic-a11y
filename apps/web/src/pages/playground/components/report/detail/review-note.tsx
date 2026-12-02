import { Link } from 'react-router';
import { useLocaleStore, type SiteLocale } from '@/app/i18n';
import { REVIEW_STATUS_LABEL } from '../../../constants/review-status';
import { useReviewStore } from '../../../store/use-review-store';

const MESSAGES: Record<SiteLocale, { decided: (label: string) => string; pending: string; change: string; go: string }> = {
  ko: {
    decided: (label) => `검수 결과: ${label}.`,
    pending: 'AI 신뢰도가 70% 미만이라 사람 확인이 필요해요.',
    change: '사람 확인에서 바꾸기',
    go: '사람 확인으로 가기',
  },
  en: {
    decided: (label) => `Review result: ${label}.`,
    pending: 'AI confidence is below 70%, so this needs human review.',
    change: 'Change it in Human review',
    go: 'Go to Human review',
  },
};

interface ReviewNoteProps {
  fingerprint: string;
}

// 배지는 결정 결과를 보이는데 상세가 "확인 필요"로 남으면 서로 어긋나므로, 결정이 있으면 그 결과를 적는다
export function ReviewNote({ fingerprint }: ReviewNoteProps) {
  const decision = useReviewStore((state) => state.decisions[fingerprint]);
  const locale = useLocaleStore((state) => state.locale);
  const messages = MESSAGES[locale];
  const message = decision ? messages.decided(REVIEW_STATUS_LABEL[decision.status][locale]) : messages.pending;

  return (
    <p className="rounded-xl bg-primary-soft px-3 py-2 text-sm text-primary">
      {message}{' '}
      <Link to="/try/review" className="font-bold underline underline-offset-[3px]">
        {decision ? messages.change : messages.go}
      </Link>
    </p>
  );
}
