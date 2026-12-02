const RULE_PASSES = ['이미지에 alt 있음', '링크에 이름 있음', '선택 버튼에 테두리 있음'] as const;

export function RuleCard() {
  return (
    <div className="rounded-3xl bg-surface p-6 inset-ring-2 inset-ring-line">
      <h3 className="font-bold text-sub">규칙 엔진만</h3>
      <p className="mt-0.5 text-[56px] leading-[1.1] font-bold">
        3<small className="ml-1 text-xl">건</small>
      </p>
      <ul className="mt-4.5 grid gap-2.5">
        {RULE_PASSES.map((text) => (
          <li key={text} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-7 flex-none place-items-center rounded-lg bg-paper font-bold inset-ring-2 inset-ring-line-strong"
            >
              ✓
            </span>
            <span>{text}</span>
            <span className="ml-auto font-bold whitespace-nowrap">
              <span className="sr-only">, </span>통과
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
