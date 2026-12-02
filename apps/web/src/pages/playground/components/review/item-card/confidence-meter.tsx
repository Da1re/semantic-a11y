import { useMessages, type SiteLocale } from '@/app/i18n';

const MESSAGES: Record<SiteLocale, { label: string }> = {
  ko: { label: '신뢰도' },
  en: { label: 'Confidence' },
};

interface ConfidenceMeterProps {
  /** 0~1 */
  confidence: number;
}

// 막대는 눈으로 훑는 용도라 숨기고, 화면 낭독기에는 앞의 숫자만 읽힌다
export function ConfidenceMeter({ confidence }: ConfidenceMeterProps) {
  const messages = useMessages(MESSAGES);
  const filled = Math.round(confidence * 10);

  return (
    <p className="flex flex-wrap items-center gap-2.5 text-sm font-bold">
      {messages.label} {Math.round(confidence * 100)}%
      <span aria-hidden="true" className="flex gap-0.75">
        {Array.from({ length: 10 }, (_, index) => (
          <span key={index} className={`size-3 rounded-xs ${index < filled ? 'bg-ser' : 'bg-line'}`} />
        ))}
      </span>
    </p>
  );
}
