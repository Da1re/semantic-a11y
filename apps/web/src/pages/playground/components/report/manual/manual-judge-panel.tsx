import { useMessages, type SiteLocale } from '@/app/i18n';
import { useCurrentAudit } from '../../../hooks/use-current-audit';
import { usePlaygroundStore } from '../../../store/use-playground-store';
import { ManualRequestSteps } from './manual-request-steps';
import { ManualResponseForm } from './manual-response-form';

const MESSAGES: Record<SiteLocale, { title: string; awaiting: string; judged: string }> = {
  ko: {
    title: '내 AI로 판정',
    awaiting: '아래 순서대로 내 AI에게 판정을 받아 오면, 같은 검증기와 정답표로 채점해 결과에 더해요.',
    judged: '붙여 넣은 답으로 판정했어요. 요청을 다시 보내거나 다른 답을 넣으려면 펼쳐 주세요.',
  },
  en: {
    title: 'Judge with my AI',
    awaiting: 'Follow the steps below to get a judgment from your AI. It is scored with the same validator and answer key and added to the results.',
    judged: 'Judged with the answer you pasted. Expand this to send the request again or paste a different answer.',
  },
};

// 답을 기다릴 때는 펼쳐 두고, 판정을 반영한 뒤에는 접어서 결과를 밀어내지 않는다(다시 보내거나 다른 답을 넣을 때 연다)
export function ManualJudgePanel() {
  const { data } = useCurrentAudit();
  const isOriginalView = usePlaygroundStore((state) => state.view === 'original');
  const messages = useMessages(MESSAGES);
  if (!data?.manualRequest || !isOriginalView) return null;

  const isAwaiting = data.judgeMode === 'awaiting';
  const lead = isAwaiting ? messages.awaiting : messages.judged;

  return (
    <details open={isAwaiting} className="rounded-2xl bg-secondary p-4 inset-ring-2 inset-ring-primary">
      <summary className="cursor-pointer font-bold">{messages.title}</summary>
      <p className="mt-2 text-sm text-sub">{lead}</p>
      <ManualRequestSteps />
      <ManualResponseForm />
    </details>
  );
}
