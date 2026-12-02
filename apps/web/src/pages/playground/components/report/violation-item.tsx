import { useId, type KeyboardEvent } from 'react';
import { toViolationTitle } from '@semantic-a11y/core';
import type { Violation } from '@semantic-a11y/core';

import { toNextIndex } from '../../models/list-navigation';

import { usePlaygroundStore } from '../../store/use-playground-store';
import { ViolationDetail } from './detail/violation-detail';
import { ViolationBadges } from './violation-head/violation-badges';
import { ViolationPin } from './violation-head/violation-pin';
import { ViolationWho } from './violation-head/violation-who';

interface ViolationItemProps {
  violation: Violation;
  number: number;
}

export function ViolationItem({ violation, number }: ViolationItemProps) {
  const detailId = useId();
  const isSelected = usePlaygroundStore((state) => state.selected === violation.fingerprint);
  const highlight = usePlaygroundStore((state) => state.highlight);
  const focusItem = usePlaygroundStore((state) => state.focusItem);
  const toggleSelect = usePlaygroundStore((state) => state.toggleSelect);
  const locale = usePlaygroundStore((state) => state.locale);
  const { fingerprint, severity, judgedBy } = violation;

  // 펼친 상세 안의 버튼·링크까지 Tab으로 지나지 않고 항목 사이만 오갈 수 있게 위·아래 화살표를 지원한다
  const moveFocus = (event: KeyboardEvent<HTMLButtonElement>) => {
    const toggles = Array.from(
      event.currentTarget.closest('ol')?.querySelectorAll<HTMLButtonElement>(':scope > li > button') ?? [],
    );
    const next = toNextIndex(event.key, toggles.indexOf(event.currentTarget), toggles.length);
    if (next === null) return;
    event.preventDefault();
    toggles[next]?.focus();
  };

  return (
    <li className="rounded-2xl border-2 border-line bg-surface has-aria-expanded:border-primary">
      {/* 펼침 버튼 안에 복사 버튼·링크를 넣으면 대화형 요소가 중첩되므로 상세는 버튼 밖에 둔다 */}
      <button
        type="button"
        aria-expanded={isSelected}
        aria-controls={detailId}
        onClick={() => toggleSelect(fingerprint)}
        onMouseEnter={() => highlight(fingerprint)}
        onMouseLeave={() => highlight(null)}
        onFocus={() => focusItem(fingerprint)}
        onBlur={() => focusItem(null)}
        onKeyDown={moveFocus}
        className="grid w-full grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-[14px] p-3 text-left hover:bg-paper"
      >
        <ViolationWho kwcag={violation.kwcag} locale={locale} />
        <span className="min-w-0">
          <ViolationBadges
            violation={violation}
            locale={locale}
            pinSlot={<ViolationPin number={number} severity={severity} judgedBy={judgedBy} />}
          />
          <span lang={locale} className="mt-1.5 block text-[15px] font-bold">
            {toViolationTitle(violation, locale)}
          </span>
          {/* 펼치면 상세에 근거 전문이 나오므로 요약은 접혀 있을 때만 보인다 */}
          {!isSelected && (
            <span lang={locale} className="mt-0.5 line-clamp-2 block text-sm text-sub">
              {violation.reason[locale]}
            </span>
          )}
        </span>
      </button>
      <div id={detailId} hidden={!isSelected}>
        <ViolationDetail violation={violation} />
      </div>
    </li>
  );
}
