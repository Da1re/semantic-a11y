import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import { useLocation, useNavigationType } from 'react-router';

// 본문 영역이 스크롤되어 라우터의 기본 스크롤 복원이 닿지 않으므로 직접 한다.
// 새 페이지로 가면 맨 위에서 시작하고, 뒤로·앞으로 가기는 보던 자리로 돌아간다
export function usePageScrollRestoration(scrollRef: RefObject<HTMLElement | null>) {
  const { key, hash } = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map<string, number>());

  useLayoutEffect(() => {
    const scroller = scrollRef.current;
    // 같은 페이지 안 차례 링크(#…)는 브라우저가 그 자리로 옮긴다
    if (!scroller || hash) return;
    scroller.scrollTop = navigationType === 'POP' ? (positions.current.get(key) ?? 0) : 0;
  }, [key, hash, navigationType, scrollRef]);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    const save = () => positions.current.set(key, scroller.scrollTop);
    scroller.addEventListener('scroll', save, { passive: true });
    return () => scroller.removeEventListener('scroll', save);
  }, [key, scrollRef]);
}
