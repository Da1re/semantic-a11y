import { useLayoutEffect, useRef, type RefObject } from 'react';
import { usePlaygroundStore } from '../store/use-playground-store';

interface ScrollPoint {
  windowY: number;
  panelTop: number;
}

// 상세를 열면 목록이 사라져 스크롤이 밀리므로, 목록을 보는 동안의 위치를 적어 두었다가 "목록으로" 때 되돌리고 그 항목에 초점을 준다.
// 넓은 화면은 결과 칸이, 좁은 화면은 창이 스크롤되어 둘 다 적는다
export function useListReturn(panelRef: RefObject<HTMLElement | null>, isDetailOpen: boolean) {
  const returnTo = usePlaygroundStore((state) => state.returnTo);
  const saved = useRef<ScrollPoint>({ windowY: 0, panelTop: 0 });

  // 아래 기록 effect가 돌아온 직후의 위치로 덮어쓰기 전에 되돌려야 해서 먼저 선언한다
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!returnTo || isDetailOpen || !panel) return;
    window.scrollTo(0, saved.current.windowY);
    panel.scrollTop = saved.current.panelTop;
    panel.querySelector<HTMLElement>(`[data-fingerprint="${CSS.escape(returnTo)}"]`)?.focus();
  }, [returnTo, isDetailOpen, panelRef]);

  // 상세로 바뀌는 순간 목록이 짧아지며 생기는 스크롤 이벤트가 기록을 덮지 않도록, 화면을 그리기 전에 구독을 푼다
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (isDetailOpen || !panel) return;
    const save = () => {
      saved.current = { windowY: window.scrollY, panelTop: panel.scrollTop };
    };
    save();
    window.addEventListener('scroll', save, { passive: true });
    panel.addEventListener('scroll', save, { passive: true });
    return () => {
      window.removeEventListener('scroll', save);
      panel.removeEventListener('scroll', save);
    };
  }, [isDetailOpen, panelRef]);
}
