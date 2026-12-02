import { useMessages } from '@/app/i18n';
import { PIXEL_ICON, PixelIcon } from '@/app/mascot';
import { SITE_THEME } from '../constants/site-theme';
import { useThemeStore } from '../store/use-theme-store';

interface ThemeToggleProps {
  className?: string;
}

// 움직임 버튼과 같은 방식: 이름은 그대로 두고 켜짐은 aria-pressed로 알린다. 그림은 지금 화면의 반대(누르면 될 모습)를 보여 준다
export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const dark = useThemeStore((state) => state.theme === SITE_THEME.DARK);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const label = useMessages({ ko: '어두운 화면', en: 'Dark mode' });
  const icon = dark ? PIXEL_ICON.SUN : PIXEL_ICON.MOON;

  return (
    <button
      type="button"
      aria-pressed={dark}
      onClick={toggleTheme}
      title={label}
      className={`grid size-8 place-items-center text-ink hover:text-primary ${className}`}
    >
      <PixelIcon name={icon} className="h-2.5 w-auto" />
      <span className="sr-only">{label}</span>
    </button>
  );
}
