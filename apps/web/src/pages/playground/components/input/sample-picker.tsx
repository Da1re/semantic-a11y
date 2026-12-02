import { useFormContext } from 'react-hook-form';
import { useLocaleStore, useMessages, type SiteLocale } from '@/app/i18n';
import { PET_KIND, PET_TONE, PIXEL_ICON, PixelIcon, type PetKind, type PixelIconName } from '@/app/mascot';
import { SAMPLE_ID, SAMPLE_LABEL, type SampleId } from '../../constants/sample';
import type { AuditFormValues } from '../../models/audit-form';
import { SAMPLE_CATALOG } from '../../samples';
import { usePlaygroundStore } from '../../store/use-playground-store';

// 샘플마다 그 샘플의 대표 문제를 맡은 친구의 파스텔을 아이콘 바탕으로 쓴다
const SAMPLE_ICON: Record<SampleId, { icon: PixelIconName; pet: PetKind }> = {
  shop: { icon: PIXEL_ICON.BAG, pet: PET_KIND.RABBIT },
  signup: { icon: PIXEL_ICON.FORM, pet: PET_KIND.CAT },
  notice: { icon: PIXEL_ICON.CHART, pet: PET_KIND.BEAR },
};

const MESSAGES: Record<SiteLocale, { legend: string; hint: string }> = {
  ko: {
    legend: '샘플 페이지',
    hint: '직접 만든 가상 사이트예요. 고르면 미리보기에 바로 보이고, 점검하기를 누르면 위반 위치를 표시해요.',
  },
  en: {
    legend: 'Sample pages',
    hint: 'Fictional sites we made ourselves. Pick one to see it in the preview, then select Run check to mark where the violations are.',
  },
};

export function SamplePicker() {
  const { register } = useFormContext<AuditFormValues>();
  const clearAudit = usePlaygroundStore((state) => state.clearAudit);
  const messages = useMessages(MESSAGES);
  const locale = useLocaleStore((state) => state.locale);

  return (
    <fieldset>
      <legend className="text-[17px] font-bold">{messages.legend}</legend>
      <p className="mt-1 text-sm text-sub">{messages.hint}</p>
      <div className="mt-3 grid gap-3 min-[900px]:grid-cols-3">
        {Object.values(SAMPLE_ID).map((id) => (
          <label
            key={id}
            className="relative grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-[20px] bg-surface p-4 inset-ring-2 inset-ring-line-strong has-checked:bg-primary-soft has-checked:inset-ring-3 has-checked:inset-ring-primary"
          >
            <input
              type="radio"
              value={id}
              // 다른 샘플을 고르면 이전 점검 결과가 미리보기와 어긋나므로 결과 표시를 비운다
              {...register('sampleId', { onChange: clearAudit })}
              className="absolute top-4 right-4 size-[18px] cursor-pointer accent-primary"
            />
            <span className={`grid size-[52px] place-items-center rounded-[14px] ${PET_TONE[SAMPLE_ICON[id].pet].bg}`}>
              <PixelIcon name={SAMPLE_ICON[id].icon} className="w-[30px]" />
            </span>
            <span>
              <span className="block pr-6 font-bold">{SAMPLE_LABEL[id][locale]}</span>
              <span className="block text-[13px] text-sub">{SAMPLE_CATALOG[id].site}</span>
              <span className="mt-1.5 block text-sm">{SAMPLE_CATALOG[id].summary[locale]}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
