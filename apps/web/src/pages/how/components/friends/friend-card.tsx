import { KWCAG } from '@semantic-a11y/core';
import { useLocaleStore, useMessages, type SiteLocale } from '@/app/i18n';
import { PET_NAME, PET_ROLE, PET_TONE, PetSprite, type PetKind } from '@/app/mascot';
import { kwcagOf } from '../../models';

const MESSAGES: Record<SiteLocale, { itemsLabel: (name: string) => string }> = {
  ko: { itemsLabel: (name) => `${name}가 맡는 KWCAG 항목` },
  en: { itemsLabel: (name) => `KWCAG items ${name} handles` },
};

interface FriendCardProps {
  kind: PetKind;
  looksAt: string;
}

export function FriendCard({ kind, looksAt }: FriendCardProps) {
  const messages = useMessages(MESSAGES);
  const locale = useLocaleStore((state) => state.locale);
  const tone = PET_TONE[kind];
  const name = PET_NAME[kind][locale];

  return (
    <div className="rounded-2xl bg-surface px-5 py-4 inset-ring-2 inset-ring-line">
      <h3 className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span aria-hidden="true" className={`grid size-12 flex-none place-items-center rounded-2xl ${tone.bg}`}>
          <PetSprite kind={kind} className="w-9" />
        </span>
        <span className="text-lg font-bold">{name}</span>
        <span className={`rounded-lg px-2 py-0.5 text-sm font-semibold ${tone.bg} ${tone.text}`}>{PET_ROLE[kind][locale]}</span>
      </h3>
      <p className="mt-3 leading-[1.75]">{looksAt}</p>
      <ul aria-label={messages.itemsLabel(name)} className="mt-3 grid gap-x-5 gap-y-1 text-[15px] sm:grid-cols-2">
        {kwcagOf(kind).map((id) => (
          <li key={id} className="flex gap-2">
            <span className="flex-none font-mono text-sm leading-6 text-sub tabular-nums">{id}</span>
            {KWCAG[id][locale]}
          </li>
        ))}
      </ul>
    </div>
  );
}
