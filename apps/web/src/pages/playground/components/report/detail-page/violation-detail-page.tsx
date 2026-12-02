import { useRef } from 'react';
import { toViolationTitle } from '@semantic-a11y/core';
import { useDetailFocus } from '../../../hooks/use-detail-focus';
import { useEscapeKey } from '../../../hooks/use-escape-key';
import type { DetailPosition } from '../../../models/violation-order';
import { usePlaygroundStore } from '../../../store/use-playground-store';
import { ViolationDetail } from '../detail/violation-detail';
import { ViolationBadges } from '../violation-head/violation-badges';
import { ViolationPin } from '../violation-head/violation-pin';
import { ViolationWho } from '../violation-head/violation-who';
import { DetailNav } from './detail-nav';

interface ViolationDetailPageProps {
  position: DetailPosition;
}

// 미리보기를 가리지 않으려고 모달 대신 결과 칸 안에서 목록과 자리를 바꿔 보여 준다
export function ViolationDetailPage({ position }: ViolationDetailPageProps) {
  const { current, index, total, prev, next } = position;
  const { violation, number } = current;
  const locale = usePlaygroundStore((state) => state.locale);
  const closeViolation = usePlaygroundStore((state) => state.closeViolation);
  const rootRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  useDetailFocus(violation.fingerprint, rootRef, headingRef);
  useEscapeKey(rootRef, closeViolation);

  return (
    <div ref={rootRef} className="grid gap-4">
      <DetailNav index={index} total={total} prev={prev} next={next} />
      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
        <ViolationWho kwcag={violation.kwcag} locale={locale} />
        <div className="min-w-0">
          <ViolationBadges
            violation={violation}
            locale={locale}
            pinSlot={<ViolationPin number={number} severity={violation.severity} judgedBy={violation.judgedBy} />}
          />
          <h3 ref={headingRef} tabIndex={-1} lang={locale} className="mt-1.5 text-[17px] leading-snug font-bold">
            {toViolationTitle(violation, locale)}
          </h3>
        </div>
      </div>
      {/* 복사 결과 같은 항목별 상태가 다음 위반으로 넘어가지 않게 위반마다 새로 그린다 */}
      <ViolationDetail key={violation.fingerprint} violation={violation} />
    </div>
  );
}
