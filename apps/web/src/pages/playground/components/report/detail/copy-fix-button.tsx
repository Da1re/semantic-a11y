import { useMessages, type SiteLocale } from '@/app/i18n';
import { useCopyText, type CopyStatus } from '../../../hooks/use-copy-text';

const MESSAGES: Record<SiteLocale, { button: string; status: Record<CopyStatus, string> }> = {
  ko: {
    button: '수정 코드 복사',
    status: { idle: '', copied: '수정 코드를 복사했어요.', failed: '복사하지 못했어요. 위 코드를 직접 선택해 복사해 주세요.' },
  },
  en: {
    button: 'Copy fix',
    status: { idle: '', copied: 'Copied the fix.', failed: "Couldn't copy. Select the code above and copy it yourself." },
  },
};

interface CopyFixButtonProps {
  code: string;
}

export function CopyFixButton({ code }: CopyFixButtonProps) {
  const { status, copy } = useCopyText();
  const messages = useMessages(MESSAGES);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={() => copy(code)} className="btn-secondary min-h-[38px] px-3.5 py-1.5 text-sm">
        {messages.button}
      </button>
      {/* 복사 결과를 화면낭독기에도 알리려고 처음부터 상태 영역을 둔다 */}
      <span role="status" className="text-sm text-sub">
        {messages.status[status]}
      </span>
    </div>
  );
}
