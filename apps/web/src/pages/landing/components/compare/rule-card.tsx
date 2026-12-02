import { useMessages, type SiteLocale } from '@/app/i18n';

const MESSAGES: Record<SiteLocale, { title: string; unit: string; passed: string; passes: readonly string[] }> = {
  ko: {
    title: '규칙 엔진만',
    unit: '건',
    passed: '통과',
    passes: ['이미지에 alt 있음', '링크에 이름 있음', '선택 버튼에 테두리 있음'],
  },
  en: {
    title: 'Rule engine only',
    unit: 'checks',
    passed: 'Passed',
    passes: ['Images have alt', 'Links have names', 'Selected button has a border'],
  },
};

export function RuleCard() {
  const messages = useMessages(MESSAGES);

  return (
    <div className="rounded-3xl bg-surface p-6 inset-ring-2 inset-ring-line">
      <h3 className="font-bold text-sub">{messages.title}</h3>
      <p className="mt-0.5 text-[56px] leading-[1.1] font-bold">
        3<small className="ml-1 text-xl">{messages.unit}</small>
      </p>
      <ul className="mt-4.5 grid gap-2.5">
        {messages.passes.map((text) => (
          <li key={text} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-7 flex-none place-items-center rounded-lg bg-paper font-bold inset-ring-2 inset-ring-line-strong"
            >
              ✓
            </span>
            <span>{text}</span>
            <span className="ml-auto font-bold whitespace-nowrap">
              <span className="sr-only">, </span>
              {messages.passed}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
