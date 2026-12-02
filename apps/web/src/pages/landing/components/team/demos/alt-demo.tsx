import { useMessages, type SiteLocale } from '@/app/i18n';
import { PIXEL_ICON, PixelIcon } from '@/app/mascot';
import './demo-motion.css';

const MESSAGES: Record<SiteLocale, { wrongAlt: string; fixedAlt: string; stamp: string }> = {
  ko: { wrongAlt: '빨간 원피스', fixedAlt: '아이보리 린넨 오버핏 셔츠', stamp: '사진과 달라요' },
  en: { wrongAlt: 'red dress', fixedAlt: 'Ivory linen oversized shirt', stamp: "Doesn't match" },
};

export function AltDemo() {
  const messages = useMessages(MESSAGES);

  return (
    <div className="grid flex-1 items-center gap-4.5 sm:grid-cols-[minmax(90px,150px)_minmax(0,1fr)]">
      {/* 사진 바탕의 베이지는 토큰에 없는 색이라 이 장면에서만 쓴다 */}
      <div className="aspect-square max-w-35 rounded-[14px] bg-[#efe6d6] p-[14%] sm:max-w-none">
        <PixelIcon name={PIXEL_ICON.SHIRT} className="w-full" />
      </div>
      <div className="grid gap-2.5 font-mono text-[0.86em]">
        <code className="demo-alt-old block rounded-[10px] bg-surface px-3 py-2 text-sub line-through decoration-crit decoration-2 inset-ring-2 inset-ring-line wrap-anywhere">
          {`alt="${messages.wrongAlt}"`}
        </code>
        <code className="demo-alt-new block rounded-[10px] bg-rabbit px-3 py-2 font-bold text-rabbit-ink inset-ring-2 inset-ring-rabbit-ink wrap-anywhere">
          {`alt="${messages.fixedAlt}"`}
        </code>
      </div>
      <span className="demo-stamp absolute top-3 right-3.5 -rotate-6 rounded-lg border-2 border-crit bg-surface px-2.5 py-0.5 text-[13px] font-bold text-crit">
        {messages.stamp}
      </span>
    </div>
  );
}
