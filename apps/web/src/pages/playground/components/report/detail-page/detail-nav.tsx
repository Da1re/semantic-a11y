import { useMessages, type SiteLocale } from '@/app/i18n';
import { usePlaygroundStore } from '../../../store/use-playground-store';

const MESSAGES: Record<SiteLocale, { back: string; position: (index: number, total: number) => string; prev: string; next: string; unit: string }> = {
  ko: {
    back: '목록으로',
    position: (index, total) => `${total}건 중 ${index}번째`,
    prev: '이전',
    next: '다음',
    unit: ' 위반',
  },
  en: {
    back: 'Back to list',
    position: (index, total) => `${index} of ${total}`,
    prev: 'Previous',
    next: 'Next',
    unit: ' violation',
  },
};

interface DetailNavProps {
  index: number;
  total: number;
  prev: string | null;
  next: string | null;
}

export function DetailNav({ index, total, prev, next }: DetailNavProps) {
  const openViolation = usePlaygroundStore((state) => state.openViolation);
  const closeViolation = usePlaygroundStore((state) => state.closeViolation);
  const messages = useMessages(MESSAGES);
  const go = (fingerprint: string | null) => {
    if (fingerprint) openViolation(fingerprint);
  };

  return (
    <div data-detail-nav className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={closeViolation} className="btn-secondary min-h-[38px] px-3 py-1.5 text-sm">
        <span aria-hidden="true">←</span>
        {messages.back}
      </button>
      <p className="ml-auto text-sm font-bold text-sub tabular-nums">
        <span aria-hidden="true">
          {index + 1} / {total}
        </span>
        <span className="sr-only">{messages.position(index + 1, total)}</span>
      </p>
      <button type="button" disabled={!prev} onClick={() => go(prev)} className="btn-secondary min-h-[38px] px-3 py-1.5 text-sm">
        {messages.prev}
        <span className="sr-only">{messages.unit}</span>
      </button>
      <button type="button" disabled={!next} onClick={() => go(next)} className="btn-secondary min-h-[38px] px-3 py-1.5 text-sm">
        {messages.next}
        <span className="sr-only">{messages.unit}</span>
      </button>
    </div>
  );
}
