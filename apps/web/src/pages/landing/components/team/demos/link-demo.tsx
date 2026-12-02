import { useMessages, type SiteLocale } from '@/app/i18n';
import './demo-motion.css';

const MESSAGES: Record<SiteLocale, { vague: string; fixed: readonly string[] }> = {
  ko: { vague: '자세히', fixed: ['소재 자세히', '사이즈 자세히', '배송 자세히'] },
  en: { vague: 'More', fixed: ['More on material', 'More on sizes', 'More on delivery'] },
};

// 움직임을 멈춰도 결과가 보이게 기본 모습은 고친 문구다
export function LinkDemo() {
  const messages = useMessages(MESSAGES);

  return (
    <ul className="demo-links grid flex-1 content-start gap-3">
      {messages.fixed.map((label) => (
        <li key={label} className="flex items-center gap-2">
          <span className="grid">
            <span className="demo-link-old [grid-area:1/1] rounded-[10px] bg-surface px-3 py-1.5 font-semibold whitespace-nowrap text-primary underline underline-offset-3 opacity-0 inset-ring-2 inset-ring-line">
              {messages.vague}
            </span>
            <span className="demo-link-new [grid-area:1/1] rounded-[10px] bg-bear px-3 py-1.5 font-semibold whitespace-nowrap text-bear-ink underline underline-offset-3 inset-ring-2 inset-ring-bear-ink">
              {label}
            </span>
          </span>
          <span className="demo-ask grid size-6 flex-none place-items-center rounded-full bg-talk text-[13px] font-bold text-wood opacity-0 ring-2 ring-wood">
            ?
          </span>
        </li>
      ))}
    </ul>
  );
}
