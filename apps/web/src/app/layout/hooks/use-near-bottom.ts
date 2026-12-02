import { useEffect, useState } from 'react';

// 페이지 끝 가까이 내려왔을 때만 "맨 위로"를 보여 준다. 읽는 중에는 내용을 가리지 않게 한다
export function useNearBottom(): boolean {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const check = () => {
      const rest = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      setNear(window.scrollY > 200 && rest < 480);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  return near;
}
