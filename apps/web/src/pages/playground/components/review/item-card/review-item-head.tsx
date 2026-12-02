import { SEVERITY_LABEL, toViolationTitle } from '@semantic-a11y/core';
import type { JudgedBy, Violation } from '@semantic-a11y/core';
import { useLocaleStore, useMessages, type SiteLocale } from '@/app/i18n';
import { PET_MODE, PET_NAME, PET_TONE, PetSprite, toPetKind } from '@/app/mascot';
import { REVIEW_STATUS } from '@/pages/playground/constants/review-status';
import { useReviewStore } from '@/pages/playground/store/use-review-store';

// 영어는 사이트 용어집(Rule check · AI judgment · Keyboard test)에 맞추려고 출처 라벨을 문장째 둔다
const MESSAGES: Record<SiteLocale, { owner: (name: string) => string; source: Record<JudgedBy, string>; location: string }> = {
  ko: {
    owner: (name) => `${name} 담당`,
    source: { rule: '규칙 판정', ai: 'AI 판정', keyboard: '키보드 판정' },
    location: '위치',
  },
  en: {
    owner: (name) => `Handled by ${name}`,
    source: { rule: 'Rule check', ai: 'AI judgment', keyboard: 'Keyboard test' },
    location: 'Location',
  },
};

interface ReviewItemHeadProps {
  violation: Violation;
}

export function ReviewItemHead({ violation }: ReviewItemHeadProps) {
  const messages = useMessages(MESSAGES);
  const locale = useLocaleStore((state) => state.locale);
  const kind = toPetKind(violation.kwcag);
  const isApproved = useReviewStore(
    (state) => state.decisions[violation.fingerprint]?.status === REVIEW_STATUS.APPROVED,
  );
  const mode = isApproved ? PET_MODE.HAPPY : PET_MODE.IDLE;

  return (
    <div className="flex gap-3.5">
      <span className={`grid size-16 flex-none place-items-center rounded-[20px] ${PET_TONE[kind].bg}`}>
        <PetSprite kind={kind} mode={mode} className="w-11.5" />
      </span>
      <div>
        <h3 className="text-[17px] font-bold tracking-[-0.02em]">{toViolationTitle(violation, locale)}</h3>
        {/* 신뢰도는 바로 아래 줄에 따로 보여 주므로, 판정 출처는 숫자 없이 라벨만 적는다 */}
        <p className="mt-0.5 text-sm text-sub">
          {messages.owner(PET_NAME[kind][locale])} · {SEVERITY_LABEL[violation.severity][locale]} ·{' '}
          {messages.source[violation.judgedBy]} · {messages.location}{' '}
          <code className="text-[0.92em] wrap-anywhere">{violation.selector}</code>
        </p>
      </div>
    </div>
  );
}
