import { useMessages, type SiteLocale } from '@/app/i18n';
import { PET_KINDS } from '@/app/mascot';
import { useCurrentAudit } from '../../../hooks/use-current-audit';
import { countByPet } from '../../../models/pet-filter';
import { PetFilterButton } from './pet-filter-button';

const MESSAGES: Record<SiteLocale, { legend: string }> = {
  ko: { legend: '분야별로 보기' },
  en: { legend: 'Filter by area' },
};

export function PetFilter() {
  const { data } = useCurrentAudit();
  const messages = useMessages(MESSAGES);
  // 위반이 없으면 거를 것도 없어서 감춘다
  if (!data || data.violations.length === 0) return null;

  const counts = countByPet(data.violations);

  return (
    <fieldset>
      <legend className="text-sm font-bold">{messages.legend}</legend>
      <div className="mt-2 grid grid-cols-4 gap-1.5">
        {PET_KINDS.map((kind) => (
          <PetFilterButton key={kind} kind={kind} count={counts[kind]} />
        ))}
      </div>
    </fieldset>
  );
}
