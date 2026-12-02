import { PET_KIND, PET_MODE, TalkBox } from '@/app/mascot';
import { useCurrentAudit } from '../../../hooks/use-current-audit';
import { isCleanReport } from '../../../models/clean-report';
import { usePlaygroundStore } from '../../../store/use-playground-store';
import { StateScreen } from './state-screen';

export function AuditClean() {
  const { data } = useCurrentAudit();
  const isFixedView = usePlaygroundStore((state) => state.view === 'fixed');
  if (!data || !isCleanReport(data)) return null;

  const message = isFixedView
    ? '수정 코드를 적용한 페이지를 다시 점검했어요. 넷 다 더 찾은 게 없대요.'
    : '규칙 엔진도, 친구 넷도 더 찾은 게 없대요.';

  return (
    <div>
      <StateScreen mode={PET_MODE.HAPPY} />
      <p className="mt-3 text-[26px] font-bold">
        위반 <b className="text-primary">0건</b>
      </p>
      <p className="text-sub">{message}</p>
      <TalkBox speaker={PET_KIND.CAT} className="mt-3">
        …뭐, 이 정도면 괜찮네.
      </TalkBox>
    </div>
  );
}
