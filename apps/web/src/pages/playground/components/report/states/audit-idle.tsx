import { PET_MODE } from '@/app/mascot';
import { StateScreen } from './state-screen';

export function AuditIdle() {
  return (
    <div>
      <StateScreen mode={PET_MODE.SLEEP} />
      <p className="mt-3 text-sub">샘플을 고르거나 HTML을 붙여 넣고 점검하기를 누르면 결과가 여기에 나와요.</p>
    </div>
  );
}
