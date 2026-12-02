import { querySafe } from '../query-safe';
import { hasTabbable } from './list-tabbables';

/** 건너뛰기 링크를 실행한 뒤 초점이 대상 안이나 본문(main) 안에 닿았는지. 대상이 없으면 null */
export function landedInTarget(selector: string): boolean | null {
  const target = querySafe(document, selector);
  if (!target) return null;
  const active = document.activeElement;
  if (!active || active === document.body) return false;
  // 빈 앵커(<a id="content">)를 대상으로 두는 흔한 방식도 본문에 닿으면 맞게 본다
  const main = document.querySelector('main, [role="main"]');
  if (target.contains(active) || main?.contains(active)) return true;
  // 본문에 초점 받을 요소가 없으면(약관·공지처럼 글만 있는 화면) 대상 뒤로 넘어가는 것이 맞는 도착이다
  if (hasTabbable(target) || (main !== null && hasTabbable(main))) return false;
  return (target.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
}
