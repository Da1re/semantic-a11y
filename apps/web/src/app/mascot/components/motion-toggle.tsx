import { useMessages } from '@/app/i18n';
import { useMotionStore } from '../store/use-motion-store';

interface MotionToggleProps {
  className?: string;
}

// 토글 버튼 이름이 바뀌면 화면낭독기가 상태를 헷갈리므로 이름은 두고 aria-pressed로 알린다
export function MotionToggle({ className = '' }: MotionToggleProps) {
  const paused = useMotionStore((state) => state.paused);
  const togglePaused = useMotionStore((state) => state.togglePaused);
  const label = useMessages({ ko: '움직임 멈추기', en: 'Pause motion' });
  const glyph = paused ? (
    <span className="h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-current" />
  ) : (
    <span className="flex gap-[3px]">
      <span className="h-3 w-1 bg-current" />
      <span className="h-3 w-1 bg-current" />
    </span>
  );

  return (
    <button
      type="button"
      aria-pressed={paused}
      onClick={togglePaused}
      className={`flex items-center gap-2 rounded-xl border-2 border-line-strong bg-surface px-3 py-1.5 text-sm font-semibold aria-pressed:border-primary aria-pressed:bg-primary-soft aria-pressed:text-primary ${className}`}
    >
      <span aria-hidden="true" className="flex w-3 justify-center">
        {glyph}
      </span>
      <span className="max-sm:sr-only">{label}</span>
    </button>
  );
}
