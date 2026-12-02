import { useMessages, type SiteLocale } from '@/app/i18n';
import { PET_MODE } from '@/app/mascot';
import { StateScreen } from './state-screen';

const MESSAGES: Record<SiteLocale, string> = {
  ko: '샘플을 고르거나 HTML을 붙여 넣고 점검하기를 누르면 결과가 여기에 나와요.',
  en: 'Pick a sample or paste HTML, then select Run check. The results will show up here.',
};

export function AuditIdle() {
  const message = useMessages(MESSAGES);

  return (
    <div>
      <StateScreen mode={PET_MODE.SLEEP} />
      <p className="mt-3 text-sub">{message}</p>
    </div>
  );
}
