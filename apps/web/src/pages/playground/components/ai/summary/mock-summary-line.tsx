import { useMessages, type SiteLocale } from '@/app/i18n';

const MESSAGES: Record<SiteLocale, string> = {
  ko: '샘플마다 미리 준비한 결과(mock)로 판정하고 있어요. 내 AI로 판정하거나 API 키를 연결하면 실제 모델이 판정해요.',
  en: 'Judging with results prepared for each sample (mock). Judge with your own AI or connect an API key to have a real model judge.',
};

export function MockSummaryLine() {
  const message = useMessages(MESSAGES);
  return <p>{message}</p>;
}
