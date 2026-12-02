import type { KeyboardEvent } from 'react';
import { toViolationTitle } from '@semantic-a11y/core';
import type { Violation } from '@semantic-a11y/core';

import { toNextIndex } from '../../models/list-navigation';

import { usePlaygroundStore } from '../../store/use-playground-store';
import { ViolationBadges } from './violation-head/violation-badges';
import { ViolationPin } from './violation-head/violation-pin';
import { ViolationWho } from './violation-head/violation-who';

interface ViolationItemProps {
  violation: Violation;
  number: number;
}

export function ViolationItem({ violation, number }: ViolationItemProps) {
  const highlight = usePlaygroundStore((state) => state.highlight);
  const focusItem = usePlaygroundStore((state) => state.focusItem);
  const openViolation = usePlaygroundStore((state) => state.openViolation);
  const locale = usePlaygroundStore((state) => state.locale);
  const { fingerprint, severity, judgedBy } = violation;

  // 항목이 많아 Tab으로 하나씩 지나기 번거로워서 위·아래 화살표로 항목 사이만 옮겨 다니게 한다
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
    <li className="rounded-2xl border-2 border-line bg-surface">
      <button
        type="button"
        data-fingerprint={fingerprint}
        onClick={() => openViolation(fingerprint)}
        onMouseEnter={() => highlight(fingerprint)}
        onMouseLeave={() => highlight(null)}
        onFocus={() => focusItem(fingerprint)}
        onBlur={() => focusItem(null)}
        onKeyDown={moveFocus}
        className="grid w-full grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-[14px] p-3 text-left font-sans hover:bg-paper"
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
          <span lang={locale} className="mt-0.5 line-clamp-2 block text-sm text-sub">
            {violation.reason[locale]}
          </span>
        </span>
      </button>
    </li>
  );
}
