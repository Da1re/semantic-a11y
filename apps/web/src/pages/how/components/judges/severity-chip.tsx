import { SEVERITY_LABEL, type Severity } from '@semantic-a11y/core';
import { useLocaleStore } from '@/app/i18n';
import { SeverityIcon } from '@/app/mascot';

// 체험하기 결과의 심각도 칩과 같은 아이콘·색이다. 색을 구분하기 어려워도 모양이 다른 아이콘과 글자로 알 수 있게 한다
const CHIP: Record<Severity, string> = {
  critical: 'bg-crit-soft text-crit',
  serious: 'bg-ser-soft text-ser',
  moderate: 'bg-mod-soft text-mod',
};

interface SeverityChipProps {
  severity: Severity;
}

export function SeverityChip({ severity }: SeverityChipProps) {
  const locale = useLocaleStore((state) => state.locale);

  return (
    <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-px text-sm font-bold whitespace-nowrap ${CHIP[severity]}`}>
      <SeverityIcon severity={severity} className="w-3.5" />
      {SEVERITY_LABEL[severity][locale]}
    </span>
  );
}
