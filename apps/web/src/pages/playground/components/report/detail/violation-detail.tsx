import { SEVERITY_LABEL, toSourceText, toStandardText } from '@semantic-a11y/core';
import type { Violation } from '@semantic-a11y/core';
import { useMessages, type SiteLocale } from '@/app/i18n';

import { usePlaygroundStore } from '../../../store/use-playground-store';
import { CodeBlock } from './code-block';
import { FixSection } from './fix-section';
import { ReviewNote } from './review-note';

// 항목 이름은 화면 언어, 값(근거·기준·출처)은 리포트 언어를 따른다
const MESSAGES: Record<SiteLocale, { standard: string; severity: string; source: string; snippet: string }> = {
  ko: { standard: '기준', severity: '심각도', source: '출처', snippet: '코드 조각' },
  en: { standard: 'Standard', severity: 'Severity', source: 'Source', snippet: 'Code snippet' },
};

interface ViolationDetailProps {
  violation: Violation;
}

export function ViolationDetail({ violation }: ViolationDetailProps) {
  const locale = usePlaygroundStore((state) => state.locale);
  const messages = useMessages(MESSAGES);
  const meta = [
    [messages.standard, toStandardText(violation, locale)],
    [messages.severity, SEVERITY_LABEL[violation.severity][locale]],
    [messages.source, toSourceText(violation, locale)],
  ] as const;

  return (
    <div className="grid gap-3 text-sm">
      <p lang={locale} className="whitespace-pre-line">
        {violation.reason[locale]}
      </p>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-0.5 text-[13px]">
        {meta.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="font-bold text-sub">{label}</dt>
            <dd lang={locale}>{value}</dd>
          </div>
        ))}
      </dl>
      {violation.needsReview && <ReviewNote fingerprint={violation.fingerprint} />}
      <CodeBlock label={messages.snippet} code={violation.snippet} />
      <FixSection fix={violation.fix} />
    </div>
  );
}
