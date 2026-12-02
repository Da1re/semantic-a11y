import type { JudgeMode } from '@semantic-a11y/core';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { useCurrentAudit } from '../../hooks/use-current-audit';
import { JudgeMetaNote } from './judge-meta-note';
import { LayerToggles } from './layer-toggles';
import { PetFilter } from './pet-filter/pet-filter';

interface SummaryMessages {
  checked: string;
  candidates: string;
  rule: string;
  ai: string;
  disconnected: string;
  awaiting: string;
  aiSummary: (review: number, passed: number) => string;
  note: Record<JudgeMode, string>;
}

const MESSAGES: Record<SiteLocale, SummaryMessages> = {
  ko: {
    checked: '검사한 요소',
    candidates: 'AI 판정 대상',
    rule: '규칙 위반',
    ai: 'AI 판정 위반',
    disconnected: '미연결',
    awaiting: '답 대기',
    aiSummary: (review, passed) => `사람 확인이 필요한 판정 ${review}건 · AI가 정상으로 본 요소 ${passed}건.`,
    note: {
      mock: '이 데모의 AI 판정은 샘플마다 미리 준비한 결과(mock)예요.',
      disconnected: 'AI 미연결: 규칙(axe) 결과만 보여 줘요. 위의 "AI 판정"에서 내 AI로 판정하거나 Claude API 키를 연결하면 AI가 의미로 판정해요.',
      llm: '',
      awaiting: '규칙(axe) 결과만 먼저 보여 줘요. 위 "내 AI로 판정"의 요청을 내 AI에 보내고 받은 답을 붙여 넣으면 AI 판정이 더해져요.',
    },
  },
  en: {
    checked: 'Elements checked',
    candidates: 'Sent for AI judgment',
    rule: 'Rule violations',
    ai: 'AI violations',
    disconnected: 'Not connected',
    awaiting: 'Awaiting answer',
    aiSummary: (review, passed) => `Judgments needing human review: ${review} · elements the AI found fine: ${passed}.`,
    note: {
      mock: 'The AI judgments in this demo are results prepared for each sample (mock).',
      disconnected:
        'AI not connected: showing rule (axe) results only. Under "AI judgment" above, judge with your own AI or connect a Claude API key, and the AI will judge by meaning.',
      llm: '',
      awaiting:
        'Showing rule (axe) results first. Send the request from "Judge with my AI" above to your AI and paste back its answer to add AI judgments.',
    },
  },
};

// AI 판정이 있는 결과만 사람 확인·정상 건수 요약을 앞에 붙인다
const WITH_AI_SUMMARY: Record<JudgeMode, boolean> = { mock: true, llm: true, disconnected: false, awaiting: false };

export function ReportSummary() {
  const { data } = useCurrentAudit();
  const messages = useMessages(MESSAGES);
  if (!data) return null;

  const { stats, violations, judgeMode } = data;
  const reviewCount = violations.filter((violation) => violation.needsReview).length;
  // AI 판정이 없는데 "AI 위반 0"으로 보이면 문제가 없다고 오해하므로 숫자 대신 상태를 적는다
  const aiValue = { mock: stats.byJudge.ai, llm: stats.byJudge.ai, disconnected: messages.disconnected, awaiting: messages.awaiting }[
    judgeMode
  ];
  const items = [
    [messages.checked, stats.checkedElements],
    [messages.candidates, stats.candidates],
    [messages.rule, stats.byJudge.rule],
    [messages.ai, aiValue],
  ] as const;
  const aiSummary = WITH_AI_SUMMARY[judgeMode] ? messages.aiSummary(reviewCount, stats.aiPassed) : '';
  const note = [aiSummary, messages.note[judgeMode]].filter(Boolean).join(' ');

  return (
    <>
      <dl className="grid grid-cols-2 gap-2">
        {items.map(([label, value]) => (
          <div key={label} className="rounded-[14px] bg-surface px-3.5 py-3 inset-ring-2 inset-ring-line">
            <dt className="text-[13px] text-sub">{label}</dt>
            <dd className="text-[26px] leading-[1.3] font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <PetFilter />
      <p className="text-sm text-sub">{note}</p>
      <JudgeMetaNote />
      <LayerToggles />
    </>
  );
}
