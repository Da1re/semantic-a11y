import { LLM_PROVIDER } from '@semantic-a11y/core';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { useAiConnectionActions } from '../../hooks/use-ai-connection-actions';
import { useAiConnectionStore } from '../../store/use-ai-connection-store';

export type PanelView = 'manual' | 'key' | 'settings' | null;

interface AiConnectionActionsProps {
  view: PanelView;
  bodyId: string;
  onToggle: (view: Exclude<PanelView, null>) => void;
  onClose: () => void;
}

const BUTTON = 'btn-secondary min-h-[38px] px-3.5 py-1.5 text-sm';

const MESSAGES: Record<SiteLocale, { settings: string; off: string; disconnect: string; manual: string; key: string }> = {
  ko: { settings: '설정', off: '끄기', disconnect: '연결 끊기', manual: '내 AI로 판정', key: 'API 키 연결' },
  en: { settings: 'Settings', off: 'Turn off', disconnect: 'Disconnect', manual: 'Judge with my AI', key: 'Connect API key' },
};

export function AiConnectionActions({ view, bodyId, onToggle, onClose }: AiConnectionActionsProps) {
  const isConnected = useAiConnectionStore((state) => state.connection !== null);
  const isManual = useAiConnectionStore((state) => state.connection?.provider === LLM_PROVIDER.MANUAL);
  const { disconnect } = useAiConnectionActions();
  const messages = useMessages(MESSAGES);

  if (isConnected) {
    // 내 AI는 키가 없어 "연결"이 아니라 판정 방식을 켜 둔 것이라 설정·끄기 문구를 달리한다
    const settingsView = isManual ? 'manual' : 'settings';
    const offLabel = isManual ? messages.off : messages.disconnect;
    return (
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-expanded={view === settingsView}
          aria-controls={bodyId}
          onClick={() => onToggle(settingsView)}
          className={BUTTON}
        >
          {messages.settings}
        </button>
        <button
          type="button"
          onClick={() => {
            disconnect();
            onClose();
          }}
          className={BUTTON}
        >
          {offLabel}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" aria-expanded={view === 'manual'} aria-controls={bodyId} onClick={() => onToggle('manual')} className={BUTTON}>
        {messages.manual}
      </button>
      <button type="button" aria-expanded={view === 'key'} aria-controls={bodyId} onClick={() => onToggle('key')} className={BUTTON}>
        {messages.key}
      </button>
    </div>
  );
}
