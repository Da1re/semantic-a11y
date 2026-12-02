import { LLM_PROVIDER, LLM_PROVIDER_LABEL } from '@semantic-a11y/core';
import { useLocaleStore, type SiteLocale } from '@/app/i18n';
import { useCurrentAudit } from '../../hooks/use-current-audit';

interface MetaMessages {
  title: string;
  sent: (candidates: number, images: number, imageText: string) => string;
  imageManual: string;
  imageApi: string;
  usage: (input: string, output: string) => string;
  dropped: (rejected: number, fixes: number) => string;
  noVision: string;
  showRejected: string;
  noSelector: string;
}

const MESSAGES: Record<SiteLocale, MetaMessages> = {
  ko: {
    title: 'AI 판정:',
    sent: (candidates, images, imageText) => `요소 ${candidates}개 · 이미지 ${images}장 ${imageText}`,
    imageManual: '(한 장으로 묶어 첨부)',
    imageApi: '보냄',
    usage: (input, output) => ` · 토큰 입력 ${input} / 출력 ${output}`,
    dropped: (rejected, fixes) => `AI 응답 중 형식 오류로 제외 ${rejected}건 · 수정 코드만 제외 ${fixes}건`,
    noVision: '이미지를 보내지 않아 대체 텍스트 판정이 불안정해요. 이런 판정은 신뢰도를 낮춰 사람 확인 대상으로 보냈어요.',
    showRejected: '제외한 응답 보기',
    noSelector: '(선택자 없음)',
  },
  en: {
    title: 'AI judgment:',
    sent: (candidates, images, imageText) => `${candidates} elements · ${images} images ${imageText}`,
    imageManual: '(combined into one attachment)',
    imageApi: 'sent',
    usage: (input, output) => ` · tokens in ${input} / out ${output}`,
    dropped: (rejected, fixes) => `AI responses dropped for bad format: ${rejected} · fixes dropped (judgment kept): ${fixes}`,
    noVision: "Images weren't sent, so alt text judgments are unreliable. Those judgments got lower confidence and were sent to human review.",
    showRejected: 'Show dropped responses',
    noSelector: '(no selector)',
  },
};

// 사용자 돈으로 도는 판정이라 무엇을 얼마나 보냈는지 보여 준다. 단가는 바뀌므로 금액이 아니라 토큰 수만 적는다
export function JudgeMetaNote() {
  const { data } = useCurrentAudit();
  const locale = useLocaleStore((state) => state.locale);
  const meta = data?.judgeMeta;
  if (!meta) return null;

  const messages = MESSAGES[locale];
  const { provider, model, usage, imagesSent, candidatesSent, rejected, droppedFixes, vision } = meta;
  // 내 AI는 어떤 모델을 썼는지, 토큰을 얼마나 썼는지 사용자의 AI 쪽에서만 알 수 있어서 적지 않는다
  const isManual = provider === LLM_PROVIDER.MANUAL;
  const imageText = isManual ? messages.imageManual : messages.imageApi;
  const usageText = messages.usage(usage.inputTokens.toLocaleString(locale), usage.outputTokens.toLocaleString(locale));

  return (
    <div className="rounded-2xl bg-surface px-3.5 py-3 text-sm inset-ring-2 inset-ring-line">
      <p>
        <strong>{messages.title}</strong> {LLM_PROVIDER_LABEL[provider][locale]}
        {!isManual && (
          <>
            {' '}
            · <code>{model}</code>
          </>
        )}
      </p>
      <p className="mt-1 text-sub">
        {messages.sent(candidatesSent, imagesSent, imageText)}
        {!isManual && usageText}
      </p>
      <p className="mt-1 text-sub">{messages.dropped(rejected.length, droppedFixes)}</p>
      {!vision && <p className="mt-2 rounded-xl bg-ser-soft px-3 py-2 text-ser">{messages.noVision}</p>}
      {rejected.length > 0 && (
        <details className="mt-2">
          <summary className="cursor-pointer font-bold text-primary">{messages.showRejected}</summary>
          <ul className="mt-1 list-disc pl-5">
            {rejected.map((item, index) => (
              <li key={`${item.selector}-${index}`}>
                <code>{item.selector || messages.noSelector}</code>:{' '}
                {/* 제외 사유는 core가 한국어로만 적어서, 영어 화면에서도 한국어로 읽히게 언어를 표시한다 */}
                <span lang="ko">{item.reason}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
