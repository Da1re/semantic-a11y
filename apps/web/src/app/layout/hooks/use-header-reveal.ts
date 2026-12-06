import { useEffect, useLayoutEffect, useState, type RefObject } from 'react';
import { getPageScroller } from '../models/page-scroller';

// 아래로 읽는 동안은 메뉴바를 위로 밀어 숨기고, 위로 올리면 다시 보여 준다(맨 위 근처에서는 늘 보인다). 모든 페이지가 같은 규칙을 쓴다.
// 메뉴바는 본문 위에 떠 있어서 숨겨도 본문 칸 크기가 그대로라 스크롤 위치가 흔들리지 않는다
export function useHeaderReveal(headerRef: RefObject<HTMLElement | null>): boolean {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const page = getPageScroller();
    const anchors = new WeakMap<Element, number>([[page, page.scrollTop]]);
    let target: Element | null = null;
    let ticking = false;
    const update = () => {
      ticking = false;
      const el = target;
      if (!el) return;
      const y = Math.max(el.scrollTop, 0);
      // 안쪽 칸은 맨 위(0)에서 시작한다고 보고 처음 움직임부터 따른다
      const anchor = anchors.get(el) ?? 0;
      // 본문 영역 맨 위 근처에서는 늘 보인다
      if (el === page && y < 120) {
        anchors.set(el, y);
        setHidden(false);
        return;
      }
      // 손 떨림 같은 작은 움직임(10px 안)에는 방향을 바꾸지 않는다
      if (Math.abs(y - anchor) <= 10) return;
      anchors.set(el, y);
      setHidden(y > anchor);
    };
    // 본문뿐 아니라 결과 칸·편집기처럼 안쪽 칸을 스크롤해도 같은 규칙을 쓴다(스크롤 이벤트는 거품이 없어 잡는 단계에서 듣는다)
    const onScroll = (event: Event) => {
      if (!(event.target instanceof Element)) return;
      target = event.target;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    return () => document.removeEventListener('scroll', onScroll, { capture: true });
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
