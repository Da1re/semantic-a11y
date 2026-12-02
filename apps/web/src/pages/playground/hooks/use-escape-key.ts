import { useEffect, type RefObject } from 'react';

// 편집기·미리보기 같은 바깥 요소의 Esc까지 가로채지 않도록 문서가 아니라 이 요소 안에서 난 키만 받는다
export function useEscapeKey(ref: RefObject<HTMLElement | null>, onEscape: () => void) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onEscape();
    };
    element.addEventListener('keydown', onKeyDown);
    return () => element.removeEventListener('keydown', onKeyDown);
  }, [ref, onEscape]);
}
