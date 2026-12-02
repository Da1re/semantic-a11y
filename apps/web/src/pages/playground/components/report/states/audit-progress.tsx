import { LLM_PROVIDER } from '@semantic-a11y/core';
import { useLocaleStore, type SiteLocale } from '@/app/i18n';
import { PET_MODE } from '@/app/mascot';
import type { LlmTarget } from '../../../models/audit-target';
import { usePlaygroundStore } from '../../../store/use-playground-store';
import { PixelProgress } from './pixel-progress';
import { StateScreen } from './state-screen';

const MESSAGES: Record<SiteLocale, { mock: string; manual: string; llm: (model: string) => string }> = {
  ko: {
    mock: 'axe-core 규칙 점검과 AI 판정을 실행하고 있어요.',
    manual: 'axe-core 규칙 점검과 내 AI에 보낼 요청을 준비하고 있어요.',
    llm: (model) => `axe-core 규칙 점검 뒤 AI(${model})가 판정하고 있어요. 보통 30초~2분 걸려요.`,
  },
  en: {
    mock: 'Running the axe-core rule checks and AI judgment.',
    manual: 'Running the axe-core rule checks and preparing the request for your AI.',
    llm: (model) => `Running the axe-core rule checks, then the AI (${model}) judges. This usually takes 30 seconds to 2 minutes.`,
  },
};

// 실제 모델 호출은 수십 초 걸릴 수 있어서, 멈춘 것으로 오해하지 않게 따로 알린다. 내 AI는 여기서 모델을 부르지 않는다
function toProgressText(llm: LlmTarget | null | undefined, locale: SiteLocale): string {
  const messages = MESSAGES[locale];
  if (!llm) return messages.mock;
  if (llm.provider === LLM_PROVIDER.MANUAL) return messages.manual;
  return messages.llm(llm.model);
}

export function AuditProgress() {
  const llm = usePlaygroundStore((state) => state.auditTarget?.llm);
  const locale = useLocaleStore((state) => state.locale);
  const text = toProgressText(llm, locale);

  return (
    <div>
      <StateScreen mode={PET_MODE.SEARCH} />
      <PixelProgress />
      <p className="mt-2.5 text-sub">{text}</p>
    </div>
  );
}
