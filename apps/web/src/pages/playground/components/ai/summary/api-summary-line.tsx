import { LLM_PROVIDER_LABEL } from '@semantic-a11y/core';
import { useLocaleStore, useMessages, type SiteLocale } from '@/app/i18n';
import { useAiConnectionStore } from '../../../store/use-ai-connection-store';
import { ConnectedBadge } from './connected-badge';

const MESSAGES: Record<SiteLocale, { badge: string; imagesOn: string; imagesOff: string }> = {
  ko: { badge: '연결됨', imagesOn: '이미지 보냄', imagesOff: '이미지 안 보냄' },
  en: { badge: 'Connected', imagesOn: 'images sent', imagesOff: 'images not sent' },
};

export function ApiSummaryLine() {
  const connection = useAiConnectionStore((state) => state.connection);
  const messages = useMessages(MESSAGES);
  const locale = useLocaleStore((state) => state.locale);
  if (!connection) return null;

  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <ConnectedBadge>{messages.badge}</ConnectedBadge>
      <span className="text-ink">
        {LLM_PROVIDER_LABEL[connection.provider][locale]} · <code className="font-mono text-[0.8125rem]">{connection.model}</code> ·{' '}
        {connection.vision ? messages.imagesOn : messages.imagesOff}
      </span>
    </p>
  );
}
