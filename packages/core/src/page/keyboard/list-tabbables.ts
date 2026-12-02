import { toUniqueSelector } from '../unique-selector';

function isTabbable(el: Element): boolean {
  const visible = typeof el.checkVisibility === 'function' ? el.checkVisibility() : true;
  return (el as HTMLElement).tabIndex >= 0 && visible && el.closest('[inert]') === null;
}

function queryTabbables(root: ParentNode): Element[] {
  const selector = [
    'a[href]',
    'area[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    'summary',
    'iframe',
    '[contenteditable=""]',
    '[contenteditable="true"]',
    '[tabindex]',
  ].join(',');
  return Array.from(root.querySelectorAll(selector)).filter(isTabbable);
}

function frameTabbables(frame: Element): string[] {
  try {
    const doc = (frame as HTMLIFrameElement).contentDocument;
    return doc ? listIn(doc).map((selector) => `iframe ${selector}`) : [];
  } catch {
    // 다른 출처 iframe 안은 셀 수 없어서 적게 센다. 적게 세면 트랩 판정이 덜 나와서 오탐 쪽으로 가지 않는다
    return [];
  }
}

function listIn(doc: Document): string[] {
  return queryTabbables(doc).flatMap((el) => (el.tagName === 'IFRAME' ? frameTabbables(el) : [toUniqueSelector(el, doc)]));
}

/** 초점을 받을 수 있는 요소(같은 출처 iframe 안 포함)의 선택자. 걸음 상한과 키보드 트랩 판정의 기준이다 */
export function listTabbables(): string[] {
  return listIn(document);
}

/** 이 영역 안에 Tab으로 갈 수 있는 요소가 있는지 */
export function hasTabbable(root: Element): boolean {
  return queryTabbables(root).length > 0;
}
