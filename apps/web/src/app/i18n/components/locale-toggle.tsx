import { SITE_LOCALE_NAME, SITE_LOCALES } from '../constants/site-locale';
import { useLocaleStore } from '../store/use-locale-store';

interface LocaleToggleProps {
  className?: string;
}

export function LocaleToggle({ className = '' }: LocaleToggleProps) {
  const locale = useLocaleStore((state) => state.locale);
  const changeLocale = useLocaleStore((state) => state.changeLocale);

  return (
    <div role="group" aria-label="언어 · Language" className={`flex rounded-xl bg-surface p-0.5 inset-ring-2 inset-ring-line-strong ${className}`}>
      {SITE_LOCALES.map((option) => (
        <button
          key={option}
          type="button"
          lang={option}
          aria-pressed={locale === option}
          onClick={() => changeLocale(option)}
          className="rounded-[10px] px-2.5 py-1 text-sm font-semibold text-sub hover:text-primary aria-pressed:bg-primary aria-pressed:text-white"
        >
          {SITE_LOCALE_NAME[option]}
        </button>
      ))}
    </div>
  );
}
