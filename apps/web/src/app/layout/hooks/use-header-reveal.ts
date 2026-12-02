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
    let current = false;
    let lockUntil = 0;
    const onScroll = () => {
      const y = scroller.scrollTop;
      const now = performance.now();
      // 접고 펴는 동안 본문 칸 높이가 바뀌며 스크롤 위치가 저절로 움직이는데, 그걸 사람이 움직인 것으로 읽으면 떨린다
      if (now < lockUntil) {
        lastY = y;
        return;
      }
      // 손 떨림 같은 몇 픽셀 움직임에는 반응하지 않고, 맨 위 근처에서는 늘 보인다
      if (Math.abs(y - lastY) < 6) return;
      const next = y > 120 && y > lastY;
      const atBottom = scroller.scrollHeight - scroller.clientHeight - y < 4;
      lastY = y;
      // 맨 아래에서 칸이 커져 당겨진 위치는 위로 올린 것으로 치지 않는다
      if (next === current || (atBottom && !next)) return;
      current = next;
      lockUntil = now + 320;
      setHidden(next);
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
