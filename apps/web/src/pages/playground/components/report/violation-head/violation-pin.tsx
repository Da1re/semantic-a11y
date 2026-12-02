import type { JudgedBy, Severity } from '@semantic-a11y/core';
import { useLocaleStore } from '@/app/i18n';
import { SEVERITY_TONE } from '../../../constants/severity-tone';

interface ViolationPinProps {
  number: number;
  severity: Severity;
  judgedBy: JudgedBy;
}

// 미리보기 핀과 같은 번호·모양: 규칙 판정은 둥근 핀, AI 판정은 네모 핀.
// 숫자만 들리면 무엇인지 몰라서 숨김 글자로 "몇 번"임을 붙인다. 영어는 단위가 숫자 앞에 온다
export function ViolationPin({ number, severity, judgedBy }: ViolationPinProps) {
  const locale = useLocaleStore((state) => state.locale);
  const shape = judgedBy === 'rule' ? 'rounded-full' : 'rounded-md';

  return (
    <span className={`inline-grid size-6 place-items-center text-xs font-bold text-white ${shape} ${SEVERITY_TONE[severity].pin}`}>
      {locale === 'ko' ? (
        <span>
          {number}
          <span className="sr-only">번</span>
        </span>
      ) : (
        <span>
          <span className="sr-only">No. </span>
          {number}
        </span>
      )}
    </span>
  );
}
