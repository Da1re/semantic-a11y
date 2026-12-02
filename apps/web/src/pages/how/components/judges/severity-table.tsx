import { SEVERITY, type Severity } from '@semantic-a11y/core';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { DocTable } from '../doc';
import { SeverityChip } from './severity-chip';

// AI 판정 기준은 packages/core/src/judge/rubric.md, 규칙 판정은 to-rule-violations.ts의 영향도 대응을 따른다
const AXE_IMPACT: Record<Severity, string> = {
  critical: 'critical',
  serious: 'serious',
  moderate: 'moderate·minor',
};

interface SeverityMessages {
  caption: string;
  columns: readonly string[];
  meaning: Record<Severity, string>;
  axeImpact: (impact: string) => string;
}

const MESSAGES: Record<SiteLocale, SeverityMessages> = {
  ko: {
    caption: '심각도',
    columns: ['심각도', '뜻'],
    meaning: {
      critical: '그 기능을 아예 쓸 수 없어요. 예: 키보드로 누를 수 없는 버튼, 대안 없는 보안문자',
      serious: '정보를 잘못 전달하거나 빠뜨려요. 예: 틀린 대체 텍스트, 레이블 없는 입력칸, 자동 재생',
      moderate: '쓸 수는 있지만 불편해요. 예: 모호한 링크 문구, 부족한 페이지 제목',
    },
    axeImpact: (impact) => `규칙 판정에서는 axe 영향도 ${impact}`,
  },
  en: {
    caption: 'Severity',
    columns: ['Severity', 'Meaning'],
    meaning: {
      critical: 'The feature can’t be used at all. E.g. a button that can’t be pressed with the keyboard, a CAPTCHA with no alternative',
      serious: 'Information is conveyed wrongly or left out. E.g. wrong alt text, an input without a label, autoplay',
      moderate: 'Usable but inconvenient. E.g. vague link text, an inadequate page title',
    },
    axeImpact: (impact) => `In rule checks: axe impact ${impact}`,
  },
};

export function SeverityTable() {
  const messages = useMessages(MESSAGES);

  return (
    <DocTable
      caption={messages.caption}
      columns={messages.columns}
      rows={Object.values(SEVERITY).map((severity) => [
        <SeverityChip key={severity} severity={severity} />,
        <>
          {messages.meaning[severity]}
          <span className="mt-1 block text-sm text-sub">{messages.axeImpact(AXE_IMPACT[severity])}</span>
        </>,
      ])}
    />
  );
}
