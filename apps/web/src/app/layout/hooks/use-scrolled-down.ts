import { useEffect, useState } from 'react';

// 한 화면만큼 내려왔거나 페이지 절반을 지나면(짧은 페이지) "맨 위로"를 보여 준다
export function useScrolledDown(): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const check = () => {
      const half = (document.documentElement.scrollHeight - window.innerHeight) / 2;
      setScrolled(window.scrollY > 0 && window.scrollY >= Math.min(window.innerHeight, half));
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  return scrolled;
}
