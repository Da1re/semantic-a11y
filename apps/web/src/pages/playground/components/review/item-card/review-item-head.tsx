import { JUDGED_BY_LABEL, SEVERITY_LABEL, toViolationTitle } from '@semantic-a11y/core';
import type { Violation } from '@semantic-a11y/core';
import { PET_MODE, PET_NAME, PET_TONE, PetSprite, toPetKind } from '@/app/mascot';
import { REVIEW_STATUS } from '@/pages/playground/constants/review-status';
import { useReviewStore } from '@/pages/playground/store/use-review-store';

interface ReviewItemHeadProps {
  violation: Violation;
}

export function ReviewItemHead({ violation }: ReviewItemHeadProps) {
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
        <h3 className="text-[17px] font-bold tracking-[-0.02em]">{toViolationTitle(violation, 'ko')}</h3>
        {/* 신뢰도는 바로 아래 줄에 따로 보여 주므로, 판정 출처는 숫자 없이 라벨만 적는다 */}
        <p className="mt-0.5 text-sm text-sub">
          {PET_NAME[kind].ko} 담당 · {SEVERITY_LABEL[violation.severity].ko} · {JUDGED_BY_LABEL[violation.judgedBy].ko}{' '}
          판정 · 위치 <code className="text-[0.92em] wrap-anywhere">{violation.selector}</code>
        </p>
      </div>
    </div>
  );
}
