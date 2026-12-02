import { toNthSegment, toUniqueSelector } from '../unique-selector';

// iframe 안 문서에서는 instanceof ShadowRoot가 다른 창의 것이라 맞지 않아서 host 유무로 본다
function shadowHostOf(el: Element): Element | null {
  const root = el.getRootNode();
  return 'host' in root ? (root as ShadowRoot).host : null;
}

function shadowPath(el: Element): string {
  const chain: Element[] = [];
  for (let node: Element | null = el; node; node = node.parentElement) chain.push(node);
  return chain.reverse().map(toNthSegment).join(' > ');
}

/** 초점 요소의 위치 표시. Shadow DOM 안 요소는 문서 선택자로 가리킬 수 없어서 호스트 경로 뒤에 '>>>'로 그림자 안 경로를 잇는다(사람이 읽는 표시) */
export function toFocusSelector(el: Element): string {
  const host = shadowHostOf(el);
  if (!host) return toUniqueSelector(el, el.ownerDocument);
  return `${toFocusSelector(host)} >>> ${shadowPath(el)}`;
}
