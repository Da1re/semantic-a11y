import { SITE_LOCALE, SITE_LOCALE_NAME, SITE_LOCALE_SHORT } from '../constants/site-locale';
import { useLocaleStore } from '../store/use-locale-store';

interface LocaleToggleProps {
  className?: string;
}

// 헤더를 가볍게 두려고 버튼 하나로 바꿀 언어만 보여 준다
export function LocaleToggle({ className = '' }: LocaleToggleProps) {
  const locale = useLocaleStore((state) => state.locale);
  const changeLocale = useLocaleStore((state) => state.changeLocale);
  const next = locale === SITE_LOCALE.KO ? SITE_LOCALE.EN : SITE_LOCALE.KO;

  return (
    <button
      type="button"
      lang={next}
      onClick={() => changeLocale(next)}
      className={`grid h-8 min-w-8 place-items-center px-1 font-pixel text-base leading-none text-ink hover:text-primary ${className}`}
    >
      {/* 음성으로 보이는 글자("EN")를 말해도 찾을 수 있게 이름에 보이는 글자를 그대로 넣는다(KWCAG 6.5.3) */}
      {SITE_LOCALE_SHORT[next]}
      <span className="sr-only"> {SITE_LOCALE_NAME[next]}</span>
    </button>
  );
}
