import { useMessages, type SiteLocale } from '@/app/i18n';
import { useCopyText, type CopyStatus } from '../../hooks';

const MESSAGES: Record<SiteLocale, { copy: string; status: Record<CopyStatus, string> }> = {
  ko: {
    copy: '복사',
    status: { idle: '', copied: '복사했어요.', failed: '복사하지 못했어요. 아래 코드를 직접 선택해 복사해 주세요.' },
  },
  en: {
    copy: 'Copy',
    status: { idle: '', copied: 'Copied.', failed: 'Couldn’t copy. Please select the code below and copy it yourself.' },
  },
};

// 접힌 줄이 맨 앞에서 다시 시작하면 YAML 들여쓰기를 잘못 읽게 되므로, 그 줄의 들여쓰기보다 더 들어가서 이어지게 한다
function toHangingIndent(line: string) {
  const hang = line.length - line.trimStart().length + 4;
  return { paddingLeft: `${hang}ch`, textIndent: `-${hang}ch` };
}

interface CodeBlockProps {
  /** 칸 위에 보이는 이름. 복사 버튼이 여럿이라 버튼 이름에도 붙여 구분한다 */
  caption: string;
  code: string;
}

export function CodeBlock({ caption, code }: CodeBlockProps) {
  const messages = useMessages(MESSAGES);
  const { status, copy } = useCopyText();

  return (
    <div className="rounded-2xl bg-surface inset-ring-2 inset-ring-line">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-t-2xl border-b-2 border-line bg-secondary px-4 py-2">
        <span className="text-sm font-semibold text-sub">{caption}</span>
        <div className="ml-auto flex flex-wrap items-center justify-end gap-x-3 gap-y-1">
          {/* 복사 결과를 화면낭독기에도 알리려고 처음부터 상태 영역을 둔다. 저절로 지우지 않는다(KWCAG 6.2.1) */}
          <span role="status" className="text-sm text-sub">
            {messages.status[status]}
          </span>
          <button type="button" onClick={() => copy(code)} className="btn-secondary min-h-9 px-3 text-sm">
            {messages.copy}
            <span className="sr-only"> · {caption}</span>
          </button>
        </div>
      </div>
      {/* 가로 스크롤 영역은 키보드로 닿지 않아서 줄을 접는다 */}
      <pre className="px-4 py-3 font-mono text-[13px] leading-relaxed whitespace-pre-wrap wrap-anywhere sm:text-sm">
        <code>
          {code.split('\n').map((line, index) => (
            <span key={index} className="block" style={toHangingIndent(line)}>{`${line}\n`}</span>
          ))}
        </code>
      </pre>
    </div>
  );
}
