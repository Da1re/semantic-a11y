import type { JudgedBy, Severity } from '@semantic-a11y/core';
import { SEVERITY_TONE } from '../../../constants/severity-tone';

interface ViolationPinProps {
  number: number;
  severity: Severity;
  judgedBy: JudgedBy;
}

// 미리보기 핀과 같은 번호·모양: 규칙 판정은 둥근 핀, AI 판정은 네모 핀
export function ViolationPin({ number, severity, judgedBy }: ViolationPinProps) {
  const shape = judgedBy === 'rule' ? 'rounded-full' : 'rounded-md';

  return (
    <span className={`inline-grid size-6 place-items-center text-xs font-bold text-white ${shape} ${SEVERITY_TONE[severity].pin}`}>
      {number}
      <span className="sr-only">번</span>
    </span>
  );
}
