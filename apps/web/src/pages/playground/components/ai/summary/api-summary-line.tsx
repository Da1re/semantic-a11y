import { LLM_PROVIDER_LABEL } from '@semantic-a11y/core';
import { useAiConnectionStore } from '../../../store/use-ai-connection-store';
import { ConnectedBadge } from './connected-badge';

export function ApiSummaryLine() {
  const connection = useAiConnectionStore((state) => state.connection);
  if (!connection) return null;

  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <ConnectedBadge>연결됨</ConnectedBadge>
      <span className="text-ink">
        {LLM_PROVIDER_LABEL[connection.provider].ko} · <code className="font-mono text-[0.8125rem]">{connection.model}</code> · 이미지{' '}
        {connection.vision ? '보냄' : '안 보냄'}
      </span>
    </p>
  );
}
