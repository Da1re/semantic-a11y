import { PET_MODE } from '@/app/mascot';
import { useCurrentAudit } from '../../../hooks/use-current-audit';
import { StateScreen } from './state-screen';

export function AuditError() {
  const { error, refetch, isFetching } = useCurrentAudit();

  return (
    <div>
      <StateScreen mode={PET_MODE.OOPS} />
      <p className="mt-3 rounded-[14px] bg-crit-soft px-3.5 py-3 font-semibold text-crit">{error?.message}</p>
      {/* 실패한 점검은 저절로 다시 돌지 않게 막아 두었으므로(AI 호출 비용), 다시 시도는 여기서 직접 누른다 */}
      <button
        type="button"
        onClick={() => void refetch()}
        disabled={isFetching}
        className="btn-primary mt-2.5 min-h-[38px] px-3.5 py-1.5 text-sm"
      >
        {isFetching ? '다시 점검하고 있어요' : '다시 점검하기'}
      </button>
    </div>
  );
}
