import { useMessages } from '@/app/i18n';
import { PIXEL_ICON, PixelIcon, useMotionStore } from '@/app/mascot';
import { useScrolledDown } from './hooks/use-scrolled-down';
import { getPageScroller } from './models/page-scroller';

// 올라간 뒤 키보드 사용자가 맨 위에서 다시 시작하도록 초점을 헤더 첫 링크(처음으로)로 옮긴다.
// 푸터(진한 코코아) 위에서도 보이도록 연한 테두리를 두른다
export function ScrollTopButton() {
  const scrolled = useScrolledDown();
  const paused = useMotionStore((state) => state.paused);
  const label = useMessages({ ko: '맨 위로', en: 'Back to top' });
  if (!scrolled) return null;

  const toTop = () => {
    const still = paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    getPageScroller().scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    document.querySelector<HTMLElement>('header a')?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      title={label}
      className="fixed right-5 bottom-5 z-40 grid size-14 content-center justify-items-center gap-1 rounded-[18px] bg-primary text-paper shadow-[0_4px_0_color-mix(in_srgb,var(--color-primary)_68%,black),0_10px_18px_-8px_rgb(0_0_0/0.45)] ring-2 ring-primary-soft hover:brightness-110 active:translate-y-[3px]"
    >
      <PixelIcon name={PIXEL_ICON.ARROW_UP} className="h-3 w-auto" />
      {/* 보이는 글자(TOP)를 이름에 그대로 넣어 음성으로도 찾을 수 있게 한다(KWCAG 6.5.3) */}
      <span className="font-pixel text-[11px] leading-none">TOP</span>
      <span className="sr-only"> {label}</span>
    </button>
  );
}
