import { LLM_PROVIDER } from '@semantic-a11y/core';
import { useMessages, type SiteLocale } from '@/app/i18n';
import type { AiConnection } from '../../models/ai-connection';
import type { RememberStatus } from '../../store/ai-connection-store';
import { useAiConnectionStore } from '../../store/use-ai-connection-store';
import { ApiSummaryLine } from './summary/api-summary-line';
import { ManualSummaryLine } from './summary/manual-summary-line';
import { MockSummaryLine } from './summary/mock-summary-line';

const REMEMBER_TEXT: Record<SiteLocale, Record<RememberStatus, string>> = {
  ko: {
    none: '',
    saved: '이 탭에 암호화해 기억했어요. 탭을 닫으면 지워져요.',
    restored: '이 탭에 기억해 둔 연결을 불러왔어요.',
    unavailable: '이 브라우저에서는 기억할 수 없어서 새로고침하면 다시 연결해야 해요.',
  },
  en: {
    none: '',
    saved: "Encrypted and remembered in this tab. It's cleared when you close the tab.",
    restored: 'Loaded the connection remembered in this tab.',
    unavailable: "This browser can't remember it, so you'll need to connect again after refreshing.",
  },
};

const SUMMARY_LINE = {
  mock: <MockSummaryLine />,
  manual: <ManualSummaryLine />,
  api: <ApiSummaryLine />,
} as const;

function toSummaryKind(connection: AiConnection | null): keyof typeof SUMMARY_LINE {
  if (!connection) return 'mock';
  if (connection.provider === LLM_PROVIDER.MANUAL) return 'manual';
  return 'api';
}

export function AiConnectionSummary() {
  const kind = useAiConnectionStore((state) => toSummaryKind(state.connection));
  const rememberStatus = useAiConnectionStore((state) => state.rememberStatus);
  const rememberText = useMessages(REMEMBER_TEXT);

  return (
    <div className="min-w-0 flex-1 basis-60 text-sm text-sub">
      {SUMMARY_LINE[kind]}
      <p role="status" className="mt-1">
        {rememberText[rememberStatus]}
      </p>
    </div>
  );
}
