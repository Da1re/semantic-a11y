import { useMessages, type SiteLocale } from '@/app/i18n';
import { PET_KIND, PET_MODE, PetSprite } from '@/app/mascot';

const MESSAGES: Record<SiteLocale, { empty: string }> = {
  ko: { empty: '이 샘플에는 사람이 확인할 판정이 없어요.' },
  en: { empty: 'Nothing in this sample needs human review.' },
};

export function ReviewEmpty() {
  const messages = useMessages(MESSAGES);

  return (
    <div className="mt-3.5 flex items-center gap-3.5 rounded-[20px] border-2 border-line bg-surface p-4 text-sub">
      {/* 잠든 표시(Zz)가 친구 오른쪽 위로 나오므로 왼쪽에 붙여 자리를 남긴다 */}
      <div className="lcd-screen h-14 w-18 flex-none rounded-2xl px-3 pt-2.5">
        <PetSprite kind={PET_KIND.CAT} mode={PET_MODE.SLEEP} className="w-10" />
      </div>
      <p>{messages.empty}</p>
    </div>
  );
}
