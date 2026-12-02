import { useMessages } from '@/app/i18n';
import { PIXEL_ICON } from '../models/pixel-icons';
import { useMotionStore } from '../store/use-motion-store';
import { PixelIcon } from './pixel-icon';

interface MotionToggleProps {
  className?: string;
}

// 토글 버튼 이름이 바뀌면 화면낭독기가 상태를 헷갈리므로 이름은 두고 aria-pressed로 알린다.
// 헤더를 가볍게 두려고 아이콘만 보이고, 이름은 숨김 글자와 마우스를 올렸을 때의 풍선으로 준다
export function MotionToggle({ className = '' }: MotionToggleProps) {
  const paused = useMotionStore((state) => state.paused);
  const togglePaused = useMotionStore((state) => state.togglePaused);
  const label = useMessages({ ko: '움직임 멈추기', en: 'Pause motion' });
  const icon = paused ? PIXEL_ICON.PLAY : PIXEL_ICON.PAUSE;

  return (
    <button
      type="button"
      aria-pressed={paused}
      onClick={togglePaused}
      title={label}
      className={`grid size-8 place-items-center text-ink hover:text-primary ${className}`}
    >
      <PixelIcon name={icon} className="h-2.5 w-auto" />
      <span className="sr-only">{label}</span>
    </button>
  );
}
