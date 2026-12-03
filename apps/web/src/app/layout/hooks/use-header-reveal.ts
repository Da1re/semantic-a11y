import { useEffect, useLayoutEffect, useState, type RefObject } from 'react';
import { getPageScroller } from '../models/page-scroller';

// 아래로 읽는 동안은 메뉴바를 위로 밀어 숨기고, 위로 올리면 다시 보여 준다(맨 위 근처에서는 늘 보인다).
// 메뉴바는 본문 위에 떠 있어서 숨겨도 본문 칸 크기가 그대로라 스크롤 위치가 흔들리지 않는다
export function useHeaderReveal(headerRef: RefObject<HTMLElement | null>): boolean {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const scroller = getPageScroller();
    let anchorY = scroller.scrollTop;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = Math.max(scroller.scrollTop, 0);
      // 손 떨림 같은 작은 움직임(10px 안)에는 방향을 바꾸지 않는다
      if (y >= 120 && Math.abs(y - anchorY) <= 10) return;
      setHidden(y >= 120 && y > anchorY);
      anchorY = y;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => scroller.removeEventListener('scroll', onScroll);
  }, []);

  // 첫 화면을 그리기 전에 메뉴바 높이를 알려야 본문이 메뉴바 밑으로 한 번 숨었다 내려오지 않는다
  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    const apply = () => root.style.setProperty('--header-h', `${header.offsetHeight}px`);
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(header);
    return () => observer.disconnect();
  }, [headerRef]);

  // 결과 칸·차례 같은 고정 칸이 떠 있는 메뉴바에 가리지 않게 지금 메뉴바가 차지하는 높이를 알린다
  useEffect(() => {
    document.documentElement.style.setProperty('--header-offset', hidden ? '0px' : 'var(--header-h)');
  }, [hidden]);

  return hidden;
}
