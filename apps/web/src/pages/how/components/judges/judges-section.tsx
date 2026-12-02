import { useMessages, type SiteLocale } from '@/app/i18n';
import { DocSubheading } from '../doc';
import { JudgeCards } from './judge-cards';
import { SeverityTable } from './severity-table';

const MESSAGES: Record<SiteLocale, { intro: string; severityTitle: string; severity: string }> = {
  ko: {
    intro: '한 페이지를 세 가지 방법으로 봐요. 결과는 리포트 하나에 모이고, 위반마다 어느 판정에서 나왔는지(규칙 · AI · 키보드) 함께 적혀요.',
    severityTitle: '심각도',
    severity: '위반마다 심각도를 세 단계로 붙여요. AI는 판정할 때 기준서대로 심각도를 함께 내고, 규칙 판정은 axe가 알려 주는 영향도를 옮겨요.',
  },
  en: {
    intro: 'Each page is looked at in three ways. The results come together in one report, and each violation notes which check it came from (rule · AI · keyboard).',
    severityTitle: 'Severity',
    severity: 'Each violation gets one of three severity levels. AI assigns severity as it judges, following the rubric; rule checks carry over the impact reported by axe.',
  },
};

export function JudgesSection() {
  const messages = useMessages(MESSAGES);

  return (
    <>
      <p>{messages.intro}</p>
      <JudgeCards />
      <DocSubheading>{messages.severityTitle}</DocSubheading>
      <p>{messages.severity}</p>
      <SeverityTable />
    </>
  );
}
