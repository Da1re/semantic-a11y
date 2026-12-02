import { useLayoutEffect, type RefObject } from 'react';

// 열 때와 이전·다음 때 화면낭독기가 새 위반 제목부터 읽게 제목에 초점을 준다.
// 좁은 화면에서 목록 아래쪽을 보다가 열어도 상세 머리가 화면에 들어오도록 맨 윗줄을 먼저 보이게 한다
export function useDetailFocus(
  fingerprint: string,
  rootRef: RefObject<HTMLElement | null>,
  headingRef: RefObject<HTMLElement | null>,
) {
  useLayoutEffect(() => {
    rootRef.current?.firstElementChild?.scrollIntoView({ block: 'nearest' });
    headingRef.current?.focus({ preventScroll: true });
  }, [fingerprint, rootRef, headingRef]);
}
