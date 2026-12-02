import type { Severity } from '@semantic-a11y/core';
import { DocTable } from '../doc';
import { SeverityChip } from './severity-chip';

// AI 판정 기준은 packages/core/src/judge/rubric.md, 규칙 판정은 to-rule-violations.ts의 영향도 대응을 따른다
const SEVERITY_ROWS: readonly { severity: Severity; meaning: string; axeImpact: string }[] = [
  { severity: 'critical', meaning: '그 기능을 아예 쓸 수 없어요. 예: 키보드로 누를 수 없는 버튼, 대안 없는 보안문자', axeImpact: 'critical' },
  { severity: 'serious', meaning: '정보를 잘못 전달하거나 빠뜨려요. 예: 틀린 대체 텍스트, 레이블 없는 입력칸, 자동 재생', axeImpact: 'serious' },
  { severity: 'moderate', meaning: '쓸 수는 있지만 불편해요. 예: 모호한 링크 문구, 부족한 페이지 제목', axeImpact: 'moderate·minor' },
];

export function SeverityTable() {
  return (
    <DocTable
      caption="심각도"
      columns={['심각도', '뜻']}
      rows={SEVERITY_ROWS.map(({ severity, meaning, axeImpact }) => [
        <SeverityChip key={severity} severity={severity} />,
        <>
          {meaning}
          <span className="mt-1 block text-sm text-sub">규칙 판정에서는 axe 영향도 {axeImpact}</span>
        </>,
      ])}
    />
  );
}
