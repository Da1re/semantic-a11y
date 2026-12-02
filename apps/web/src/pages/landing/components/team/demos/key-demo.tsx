import { useLocaleStore, useMessages, type SiteLocale } from '@/app/i18n';
import './demo-motion.css';

const REACHABLE_KEYS = [
  { label: { ko: '장바구니', en: 'Add to cart' }, ring: 'demo-ring-1' },
  { label: { ko: '바로 구매', en: 'Buy now' }, ring: 'demo-ring-2' },
] as const;

const MESSAGES: Record<SiteLocale, { unreachable: string; miss: string }> = {
  ko: { unreachable: '리뷰 더보기', miss: '못 가요' },
  en: { unreachable: 'More reviews', miss: "Can't reach" },
};

export function KeyDemo() {
  const messages = useMessages(MESSAGES);
  const locale = useLocaleStore((state) => state.locale);

  // 영어 버튼 이름은 폰 폭에서 두 줄로 접혀서 가운데 맞춤과 좁은 줄 간격으로 칸 안에 담는다
  return (
    <div className="flex flex-1 flex-col justify-center gap-4.5">
      <div className="grid grid-cols-3 gap-3">
        {REACHABLE_KEYS.map((key) => (
          <span
            key={key.ring}
            className="relative grid h-11 place-items-center rounded-xl bg-surface text-center text-sm leading-tight font-bold inset-ring-2 inset-ring-line-strong"
          >
            {key.label[locale]}
            <span className={`${key.ring} absolute -inset-1.5 rounded-2xl border-3 border-primary opacity-0`} />
          </span>
        ))}
        <span className="relative grid h-11 place-items-center rounded-xl bg-surface text-center text-sm leading-tight font-bold text-sub inset-ring-2 inset-ring-line-strong">
          {messages.unreachable}
          <span className="demo-miss absolute -top-3 -right-1.5 rounded-lg bg-dog-ink px-2 py-px text-xs whitespace-nowrap text-white">
            {messages.miss}
          </span>
        </span>
      </div>
      <span className="demo-keycap self-center rounded-[10px] bg-surface px-5 pt-2 pb-2.5 font-bold shadow-[0_5px_0_var(--color-line-strong)] inset-ring-2 inset-ring-line-strong">
        Tab
      </span>
    </div>
  );
}
