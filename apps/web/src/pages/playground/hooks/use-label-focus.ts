import { useEffect, type RefObject } from 'react';

// 편집 영역(contenteditable)은 label이 연결되는 입력 요소가 아니어서 라벨을 눌러도 초점이 가지 않는다.
// 네이티브 label처럼 클릭만 보탠다. 키보드 사용자는 Tab으로 편집기에 바로 닿는다
export function useLabelFocus(labelRef: RefObject<HTMLElement | null>, targetId: string) {
  useEffect(() => {
    const label = labelRef.current;
    if (!label) return;
    const focusTarget = () => document.getElementById(targetId)?.focus();
    label.addEventListener('click', focusTarget);
    return () => label.removeEventListener('click', focusTarget);
  }, [labelRef, targetId]);
}
