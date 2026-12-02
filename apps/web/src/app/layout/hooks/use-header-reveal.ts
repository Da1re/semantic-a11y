import { useEffect, useState, type RefObject } from 'react';
import { getPageScroller } from '../models/page-scroller';

// 아래로 읽는 동안은 메뉴바를 접어 본문을 넓게 쓰고, 위로 올리면 다시 보여 준다.
// 고정 칸(결과 칸·차례)의 높이 계산에 쓰도록 지금 메뉴바가 차지하는 높이를 --header-offset으로,
// 접을 때 쓸 메뉴바 높이를 늘 --header-h로 문서에 알린다
export function useHeaderReveal(headerRef: RefObject<HTMLElement | null>): boolean {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const scroller = getPageScroller();
    let lastY = scroller.scrollTop;
    const onScroll = () => {
      const y = scroller.scrollTop;
      // 손 떨림 같은 몇 픽셀 움직임에는 반응하지 않고, 맨 위 근처에서는 늘 보인다
      if (Math.abs(y - lastY) < 6) return;
      setHidden(y > 120 && y > lastY);
      lastY = y;
    };
    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => scroller.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    const apply = () => {
      root.style.setProperty('--header-h', `${header.offsetHeight}px`);
      root.style.setProperty('--header-offset', hidden ? '0px' : `${header.offsetHeight}px`);
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(header);
    return () => observer.disconnect();
  }, [headerRef, hidden]);

  return hidden;
}
