import { useLocaleStore, useMessages, type SiteLocale } from '@/app/i18n';
import { PET_MODE } from '@/app/mascot';
import { useCurrentAudit } from '../../../hooks/use-current-audit';
import { toAuditErrorText } from '../../../models/audit-error-text';
import { StateScreen } from './state-screen';

const MESSAGES: Record<SiteLocale, { retry: string; retrying: string }> = {
  ko: { retry: '다시 점검하기', retrying: '다시 점검하고 있어요' },
  en: { retry: 'Check again', retrying: 'Checking again' },
};

export function AuditError() {
  const { error, refetch, isFetching } = useCurrentAudit();
  const messages = useMessages(MESSAGES);
  const locale = useLocaleStore((state) => state.locale);
  const errorText = error ? toAuditErrorText(error, locale) : null;

  return (
    <div>
      <StateScreen mode={PET_MODE.OOPS} />
      <p className="mt-3 rounded-[14px] bg-crit-soft px-3.5 py-3 font-semibold text-crit">
        {errorText?.text}
        {/* 영어 문장이 없는 오류는 원문을 함께 보여 주고, 화면낭독기가 한국어로 읽게 언어를 표시한다 */}
        {errorText?.koDetail && (
          <span lang="ko" className="mt-1 block font-normal">
            {errorText.koDetail}
          </span>
        )}
      </p>
      {/* 실패한 점검은 저절로 다시 돌지 않게 막아 두었으므로(AI 호출 비용), 다시 시도는 여기서 직접 누른다 */}
      <button
        type="button"
        onClick={() => void refetch()}
        disabled={isFetching}
        className="btn-primary mt-2.5 min-h-[38px] px-3.5 py-1.5 text-sm"
      >
        {isFetching ? messages.retrying : messages.retry}
      </button>
    </div>
  );
}
