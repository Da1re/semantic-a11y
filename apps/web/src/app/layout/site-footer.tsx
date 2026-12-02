import { useMessages } from '@/app/i18n';
import { PetTeam } from '@/app/mascot';
import { LAYOUT_MESSAGES } from './constants/layout-messages';

export function SiteFooter() {
  const messages = useMessages(LAYOUT_MESSAGES);

  return (
    <footer className="border-t-2 border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-6 text-sm text-sub sm:px-6">
        <PetTeam className="flex pl-2" petClassName="-ml-2 w-7" />
        <p>{messages.footer}</p>
      </div>
    </footer>
  );
}
