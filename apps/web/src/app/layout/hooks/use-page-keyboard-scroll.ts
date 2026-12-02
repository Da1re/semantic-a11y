import { useEffect, type RefObject } from 'react';

const EDITABLE = 'input, textarea, select, [contenteditable=""], [contenteditable="true"], .cm-editor';

// 초점이 본문 밖(메뉴바·문서 자체)에 있으면 브라우저가 키보드 스크롤을 본문 영역으로 보내지 않아서 대신 보낸다.
// 본문 안에 초점이 있으면 브라우저가 알아서 하므로 손대지 않는다
function toDelta(key: string, shift: boolean, page: number): number | null {
  const step: Record<string, number> = { ArrowDown: 48, ArrowUp: -48, PageDown: page, PageUp: -page, ' ': shift ? -page : page, Home: -1e9, End: 1e9 };
  return step[key] ?? null;
}

export function usePageKeyboardScroll(scrollRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const scroller = scrollRef.current;
      const active = document.activeElement;
      if (!scroller || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (active && (scroller.contains(active) || active.closest(EDITABLE) || active.closest('button, a, summary'))) return;
      const delta = toDelta(event.key, event.shiftKey, scroller.clientHeight * 0.9);
      if (delta === null) return;
      event.preventDefault();
      scroller.scrollBy({ top: delta });
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [scrollRef]);
}
