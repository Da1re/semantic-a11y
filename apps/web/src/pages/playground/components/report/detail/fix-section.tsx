import type { Fix } from '@semantic-a11y/core';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { CodeBlock } from './code-block';
import { CopyFixButton } from './copy-fix-button';

const MESSAGES: Record<SiteLocale, { none: string; before: string; after: string }> = {
  ko: { none: '이 항목에는 수정 코드 제안이 없어요.', before: '지금', after: '이렇게 고쳐요' },
  en: { none: 'No suggested fix for this item.', before: 'Current code', after: 'Suggested fix' },
};

interface FixSectionProps {
  fix?: Fix;
}

export function FixSection({ fix }: FixSectionProps) {
  const messages = useMessages(MESSAGES);
  if (!fix) return <p className="text-sm text-sub">{messages.none}</p>;

  return (
    <div className="grid gap-2">
      <CodeBlock label={messages.before} code={fix.before} />
      {/* 고친 코드는 모롱이 민트 바탕으로 지금 코드와 구분한다. 공용 CodeBlock의 props는 그대로 두고 감싸서 바꾼다 */}
      <div className="[&_pre]:bg-bear [&_pre]:inset-ring-0">
        <CodeBlock label={messages.after} code={fix.after} />
      </div>
      <CopyFixButton code={fix.after} />
    </div>
  );
}
