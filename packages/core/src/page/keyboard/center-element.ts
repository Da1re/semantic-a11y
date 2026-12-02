import type { Rect } from '../../keyboard/types';
import { querySafe } from '../query-safe';

/** 초점 전후 캡처를 같은 자리에서 비교하려고 요소를 화면 가운데로 스크롤하고 화면 좌표를 돌려준다 */
export function centerElement(selector: string): Rect | null {
  const el = querySafe(document, selector);
  if (!el) return null;
  el.scrollIntoView({ block: 'center', inline: 'center' });
  const rect = el.getBoundingClientRect();
  return { x: rect.left, y: rect.top, width: rect.width, height: rect.height };
}
