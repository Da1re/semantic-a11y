import { useEffect, useState } from 'react';
import { getPageScroller } from '../models/page-scroller';

// 한 화면만큼 내려왔거나 페이지 절반을 지나면(짧은 페이지) "맨 위로"를 보여 준다
export function useScrolledDown(): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const scroller = getPageScroller();
    const check = () => {
      const half = (scroller.scrollHeight - scroller.clientHeight) / 2;
      setScrolled(scroller.scrollTop > 0 && scroller.scrollTop >= Math.min(scroller.clientHeight, half));
    };
    check();
    scroller.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      scroller.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  return scrolled;
}
