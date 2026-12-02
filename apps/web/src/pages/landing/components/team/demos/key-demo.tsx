import './demo-motion.css';

const REACHABLE_KEYS = [
  { label: '장바구니', ring: 'demo-ring-1' },
  { label: '바로 구매', ring: 'demo-ring-2' },
] as const;

export function KeyDemo() {
  return (
    <div className="flex flex-1 flex-col justify-center gap-4.5">
      <div className="grid grid-cols-3 gap-3">
        {REACHABLE_KEYS.map((key) => (
          <span
            key={key.label}
            className="relative grid h-11 place-items-center rounded-xl bg-surface text-sm font-bold inset-ring-2 inset-ring-line-strong"
          >
            {key.label}
            <span className={`${key.ring} absolute -inset-1.5 rounded-2xl border-3 border-primary opacity-0`} />
          </span>
        ))}
        <span className="relative grid h-11 place-items-center rounded-xl bg-surface text-sm font-bold text-sub inset-ring-2 inset-ring-line-strong">
          리뷰 더보기
          <span className="demo-miss absolute -top-3 -right-1.5 rounded-lg bg-dog-ink px-2 py-px text-xs text-white">
            못 가요
          </span>
        </span>
      </div>
      <span className="demo-keycap self-center rounded-[10px] bg-surface px-5 pt-2 pb-2.5 font-bold shadow-[0_5px_0_var(--color-line-strong)] inset-ring-2 inset-ring-line-strong">
        Tab
      </span>
    </div>
  );
}
