import { useForm, useWatch } from 'react-hook-form';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { useAiConnectionActions } from '../../../hooks/use-ai-connection-actions';
import { toManualConnection } from '../../../models/ai-connection';
import { useAiConnectionStore } from '../../../store/use-ai-connection-store';
import { CheckChip } from '../fields/check-chip';

const MESSAGES: Record<SiteLocale, { form: string; steps: string[]; note: string; vision: string; submit: string; noVision: string }> = {
  ko: {
    form: '내 AI로 판정',
    steps: [
      '점검하기를 누르면 결과 패널에 AI에게 보낼 요청과 이미지 한 장이 준비돼요.',
      'Claude 앱 등 내가 쓰는 AI의 새 대화에 요청을 붙여 넣고 이미지를 첨부해 보내요.',
      'AI가 돌려준 JSON을 결과 패널에 붙여 넣으면 같은 검증기와 정답표로 채점해요.',
    ],
    note: 'API 키와 결제가 필요 없고, 내가 구독 중인 AI의 사용량으로 판정해요. 페이지 내용은 내가 붙여 넣은 AI 서비스로만 가요.',
    vision: '이미지도 판정에 쓰기',
    submit: '이 방식으로 판정',
    noVision: '이미지를 쓰지 않으면 대체 텍스트(KWCAG 5.1.1) 판정이 불안정해서, 그 판정은 신뢰도를 낮춰 사람 확인으로 보내요.',
  },
  en: {
    form: 'Judge with my AI',
    steps: [
      'When you select Run check, the results panel prepares a request for the AI and one image.',
      'Paste the request into a new chat in the AI you use (such as the Claude app), attach the image, and send it.',
      'Paste the JSON the AI sends back into the results panel. It is scored with the same validator and answer key.',
    ],
    note: "No API key or payment needed: judging uses your own AI subscription. Page content only goes to the AI service you paste it into.",
    vision: 'Use images in judgment',
    submit: 'Judge this way',
    noVision: 'Without images, alt text (KWCAG 5.1.1) judgments are unreliable, so those judgments get lower confidence and go to human review.',
  },
};

interface ManualModeFormProps {
  onDone: () => void;
}

interface ManualModeFormValues {
  vision: boolean;
}

export function ManualModeForm({ onDone }: ManualModeFormProps) {
  const vision = useAiConnectionStore((state) => state.connection?.vision ?? true);
  const { connect } = useAiConnectionActions();
  const messages = useMessages(MESSAGES);
  const { register, handleSubmit, control } = useForm<ManualModeFormValues>({ defaultValues: { vision } });
  const visionOn = useWatch({ control, name: 'vision' });
  const onSubmit = handleSubmit((values) => {
    connect(toManualConnection(values.vision));
    onDone();
  });

  return (
    <form onSubmit={onSubmit} noValidate aria-label={messages.form} className="space-y-3">
      <ol className="list-decimal space-y-1 pl-5 text-sm">
        {messages.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p className="max-w-3xl text-sm text-sub">{messages.note}</p>
      <div className="flex flex-wrap items-center gap-3">
        <CheckChip>
          <input type="checkbox" {...register('vision')} />
          {messages.vision}
        </CheckChip>
        <button type="submit" className="btn-primary min-h-10 px-4 text-sm">
          {messages.submit}
        </button>
      </div>
      {!visionOn && <p className="rounded-xl bg-ser-soft px-3 py-2 text-sm text-ser">{messages.noVision}</p>}
    </form>
  );
}
