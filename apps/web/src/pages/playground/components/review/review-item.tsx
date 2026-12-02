import type { Violation } from '@semantic-a11y/core';
import { useLocaleStore, useMessages, type SiteLocale } from '@/app/i18n';
import { CodeFigure, ConfidenceMeter, ReviewItemHead } from './item-card';
import { ReviewActions } from './review-actions';

const MESSAGES: Record<SiteLocale, { snippet: string; fix: string }> = {
  ko: { snippet: '코드 조각', fix: 'AI가 제안한 수정 코드' },
  en: { snippet: 'Code snippet', fix: 'Fix suggested by AI' },
};

interface ReviewItemProps {
  violation: Violation;
}

export function ReviewItem({ violation }: ReviewItemProps) {
  const messages = useMessages(MESSAGES);
  const locale = useLocaleStore((state) => state.locale);

  return (
    <li className="grid gap-3 rounded-3xl border-2 border-line bg-surface p-5">
      <ReviewItemHead violation={violation} />
      {violation.confidence !== undefined && <ConfidenceMeter confidence={violation.confidence} />}
      <p className="leading-relaxed">{violation.reason[locale]}</p>
      <div className="grid gap-2">
        <CodeFigure label={messages.snippet} code={violation.snippet} toneClassName="border-2 border-line bg-paper" />
        {violation.fix && <CodeFigure label={messages.fix} code={violation.fix.after} toneClassName="bg-bear" />}
      </div>
      <ReviewActions fingerprint={violation.fingerprint} />
    </li>
  );
}
