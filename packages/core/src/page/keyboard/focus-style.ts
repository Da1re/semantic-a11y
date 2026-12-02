import type { FocusStyle } from '../../keyboard/types';

function pseudoStyle(view: Window, el: Element, which: '::before' | '::after'): string {
  const style = view.getComputedStyle(el, which);
  return [style.content, style.outlineStyle, style.outlineWidth, style.boxShadow, style.borderColor, style.borderWidth, style.backgroundColor].join('|');
}

/** 초점 전후를 비교할 계산 스타일. 클래스로 고친 척해도 전역 규칙에 덮이면 계산값은 그대로라서 실제 값을 읽는다 */
export function readFocusStyle(el: Element): FocusStyle {
  const view = el.ownerDocument.defaultView ?? window;
  const style = view.getComputedStyle(el);
  return {
    outline: `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor}`,
    outlineWidth: Number.parseFloat(style.outlineWidth) || 0,
    outlineOffset: Number.parseFloat(style.outlineOffset) || 0,
    boxShadow: style.boxShadow,
    border: [style.borderTopWidth, style.borderTopStyle, style.borderTopColor, style.borderRightColor, style.borderBottomColor, style.borderLeftColor].join(' '),
    background: `${style.backgroundColor} ${style.backgroundImage}`,
    color: style.color,
    textDecoration: `${style.textDecorationLine} ${style.textDecorationColor}`,
    before: pseudoStyle(view, el, '::before'),
    after: pseudoStyle(view, el, '::after'),
  };
}
