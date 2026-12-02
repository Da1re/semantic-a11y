import { useFormContext } from 'react-hook-form';
import { useLocaleStore, useMessages, type SiteLocale } from '@/app/i18n';
import { INPUT_SOURCE, INPUT_SOURCE_LABEL } from '../../constants/input-source';
import type { AuditFormValues } from '../../models/audit-form';
import { usePlaygroundStore } from '../../store/use-playground-store';

const MESSAGES: Record<SiteLocale, { legend: string }> = {
  ko: { legend: '입력 방식' },
  en: { legend: 'Input method' },
};

export function SourcePicker() {
  const { register } = useFormContext<AuditFormValues>();
  const clearAudit = usePlaygroundStore((state) => state.clearAudit);
  const messages = useMessages(MESSAGES);
  const locale = useLocaleStore((state) => state.locale);

  return (
    <fieldset>
      <legend className="text-[17px] font-bold">{messages.legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {Object.values(INPUT_SOURCE).map((source) => (
          <label
            key={source}
            className="flex cursor-pointer items-center gap-2 font-display rounded-xl bg-surface px-4 py-2 font-semibold inset-ring-2 inset-ring-line-strong has-checked:bg-primary-soft has-checked:text-primary has-checked:inset-ring-primary"
          >
            <input
              type="radio"
              value={source}
              // 입력 방식을 바꾸면 미리보기가 바뀌어 이전 결과와 어긋나므로 결과 표시를 비운다
              {...register('source', { onChange: clearAudit })}
              className="size-[18px] cursor-pointer accent-primary"
            />
            {INPUT_SOURCE_LABEL[source][locale]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
