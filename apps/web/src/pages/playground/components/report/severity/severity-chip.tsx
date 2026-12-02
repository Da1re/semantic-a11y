import { SEVERITY_LABEL, type ReportLocale, type Severity } from '@semantic-a11y/core';
import { SEVERITY_TONE } from '../../../constants/severity-tone';

interface SeverityChipProps {
  severity: Severity;
  locale: ReportLocale;
}

// 색을 구분하기 어려운 사용자도 알 수 있게 기호(!!·!··)와 글자를 함께 쓴다. 기호는 글자와 뜻이 같아 화면낭독기에서 숨긴다
export function SeverityChip({ severity, locale }: SeverityChipProps) {
  const { symbol, chip } = SEVERITY_TONE[severity];

  return (
    <span lang={locale} className={`inline-flex items-center gap-1 rounded-lg px-2 py-px text-xs font-bold ${chip}`}>
      <span aria-hidden="true">{symbol}</span>
      {SEVERITY_LABEL[severity][locale]}
    </span>
  );
}
