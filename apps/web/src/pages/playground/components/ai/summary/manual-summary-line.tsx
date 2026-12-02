import { useAiConnectionStore } from '../../../store/use-ai-connection-store';
import { ConnectedBadge } from './connected-badge';

export function ManualSummaryLine() {
  const vision = useAiConnectionStore((state) => state.connection?.vision ?? true);

  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <ConnectedBadge>내 AI로 판정</ConnectedBadge>
      <span>점검하면 결과 패널에 내 AI에 붙여 넣을 요청이 준비돼요 · 이미지 {vision ? '함께 씀' : '안 씀'}</span>
    </p>
  );
}
