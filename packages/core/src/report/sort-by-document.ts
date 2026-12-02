import type { SelectorLookup, Violation } from '../types';

// 핀 번호가 화면 위에서 아래 순서로 붙도록 요소의 문서 순서대로 정렬한다
export function sortByDocument(violations: Violation[], lookup: SelectorLookup): Violation[] {
  return [...violations].sort((a, b) => lookup.order(a.selector) - lookup.order(b.selector));
}
