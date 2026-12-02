import type { FocusStyle } from '../../keyboard/types';
import { querySafe } from '../query-safe';
import { readFocusStyle } from './focus-style';

/** 아무것도 초점을 받지 않은 상태의 스타일. 초점을 받은 뒤와 비교해 초점 표시가 있는지 본다 */
export function baselineStyles(selectors: string[]): Record<string, FocusStyle> {
  // autofocus·모달처럼 처음부터 초점을 준 페이지에서도 기준이 '초점 없음'이 되게 먼저 뺀다
  const active = document.activeElement;
  if (active instanceof HTMLElement) active.blur();
  const entries = selectors.flatMap((selector) => {
    const el = querySafe(document, selector);
    return el ? [[selector, readFocusStyle(el)] as const] : [];
  });
  return Object.fromEntries(entries);
}
