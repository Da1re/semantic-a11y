import { useMessages, type SiteLocale } from '@/app/i18n';
import { useAiConnectionStore } from '../../../store/use-ai-connection-store';
import { ConnectedBadge } from './connected-badge';

const MESSAGES: Record<SiteLocale, { badge: string; lead: string; imagesOn: string; imagesOff: string }> = {
  ko: {
    badge: '내 AI로 판정',
    lead: '점검하면 결과 패널에 내 AI에 붙여 넣을 요청이 준비돼요 · ',
    imagesOn: '이미지 함께 씀',
    imagesOff: '이미지 안 씀',
  },
  en: {
    badge: 'Judge with my AI',
    lead: 'When you run a check, the results panel prepares a request to paste into your AI · ',
    imagesOn: 'images included',
    imagesOff: 'no images',
  },
};

export function ManualSummaryLine() {
  const vision = useAiConnectionStore((state) => state.connection?.vision ?? true);
  const messages = useMessages(MESSAGES);

  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <ConnectedBadge>{messages.badge}</ConnectedBadge>
      <span>
        {messages.lead}
        {vision ? messages.imagesOn : messages.imagesOff}
      </span>
    </p>
  );
}
