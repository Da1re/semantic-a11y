/** 메뉴바 아래 본문 영역. 페이지 스크롤은 창이 아니라 이 영역에서 일어난다(메뉴바 옆에 스크롤바가 생기지 않게) */
export const PAGE_SCROLL_ID = 'page-scroll';

export function getPageScroller(): HTMLElement {
  return document.getElementById(PAGE_SCROLL_ID) ?? document.documentElement;
}
