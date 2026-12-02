import { useMessages } from '@/app/i18n';
import { PIXEL_ICON, PixelIcon, useMotionStore } from '@/app/mascot';
import { useNearBottom } from './hooks/use-near-bottom';

// 올라간 뒤 키보드 사용자가 맨 위에서 다시 시작하도록 초점을 헤더 첫 링크(처음으로)로 옮긴다
export function ScrollTopButton() {
  const near = useNearBottom();
  const paused = useMotionStore((state) => state.paused);
  const label = useMessages({ ko: '맨 위로', en: 'Back to top' });
  if (!near) return null;

  const toTop = () => {
    const still = paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    document.querySelector<HTMLElement>('header a')?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      title={label}
      className="fixed right-5 bottom-5 z-40 grid size-12 place-items-center rounded-full bg-wood-light text-ground shadow-[0_6px_16px_-6px_rgb(0_0_0/0.45)] ring-2 ring-ground hover:brightness-110"
    >
      <PixelIcon name={PIXEL_ICON.ARROW_UP} className="h-[21px] w-auto" />
      <span className="sr-only">{label}</span>
    </button>
  );
}
