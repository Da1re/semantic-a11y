import { REPORT_LOCALE, REPORT_LOCALE_LABEL } from '@semantic-a11y/core';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { usePlaygroundStore } from '../../store/use-playground-store';

const MESSAGES: Record<SiteLocale, { legend: string }> = {
  ko: { legend: '리포트 언어' },
  en: { legend: 'Report language' },
};

export function ReportLocaleToggle() {
  const locale = usePlaygroundStore((state) => state.locale);
  const changeLocale = usePlaygroundStore((state) => state.changeLocale);
  const messages = useMessages(MESSAGES);

  return (
    <fieldset className="rounded-2xl bg-surface px-3.5 py-3 inset-ring-2 inset-ring-line">
      <legend className="float-left mb-2 w-full text-sm font-bold">{messages.legend}</legend>
      <div className="clear-both flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        {Object.values(REPORT_LOCALE).map((value) => (
          <label key={value} className="flex cursor-pointer items-center gap-1.5">
            <input
              type="radio"
              name="report-locale"
              value={value}
              checked={locale === value}
              onChange={() => changeLocale(value)}
              className="size-[18px] cursor-pointer accent-primary"
            />
            {/* 언어 이름은 그 언어로 적어야 해당 언어 사용자가 바로 찾는다 */}
            <span lang={value}>{REPORT_LOCALE_LABEL[value][value]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
