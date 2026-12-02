import { SEVERITY_LABEL, toSourceText, toStandardText } from '@semantic-a11y/core';
import type { Violation } from '@semantic-a11y/core';

import { usePlaygroundStore } from '../../../store/use-playground-store';
import { CodeBlock } from './code-block';
import { FixSection } from './fix-section';
import { ReviewNote } from './review-note';

interface ViolationDetailProps {
  violation: Violation;
}

export function ViolationDetail({ violation }: ViolationDetailProps) {
  const locale = usePlaygroundStore((state) => state.locale);
  const meta = [
    ['기준', toStandardText(violation, locale)],
    ['심각도', SEVERITY_LABEL[violation.severity][locale]],
    ['출처', toSourceText(violation, locale)],
  ] as const;

  return (
    <div className="grid gap-2.5 px-3.5 pb-3.5 text-sm min-[600px]:pl-[76px]">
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
      <CodeBlock label="코드 조각" code={violation.snippet} />
      <FixSection fix={violation.fix} />
    </div>
  );
}
