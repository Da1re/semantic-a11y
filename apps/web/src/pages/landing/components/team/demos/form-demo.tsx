import { useMessages, type SiteLocale } from '@/app/i18n';
import './demo-motion.css';

const MESSAGES: Record<SiteLocale, { note: string; name: string; required: string; nickname: string }> = {
  ko: { note: '빨간 글자는 필수 항목입니다', name: '이름', required: ' (필수)', nickname: '별명' },
  en: { note: 'Fields in red are required', name: 'Name', required: ' (required)', nickname: 'Nickname' },
};

export function FormDemo() {
  const messages = useMessages(MESSAGES);

  return (
    <div className="grid flex-1 content-center gap-3">
      <p className="demo-form-note text-[13px] font-semibold text-crit line-through decoration-ink decoration-2">
        {messages.note}
      </p>
      <div className="grid gap-1">
        <span className="demo-required text-sm font-bold text-crit">
          {messages.name}
          <em className="demo-required-mark text-cat-ink not-italic">{messages.required}</em>
        </span>
        <span className="h-8.5 rounded-[9px] bg-surface inset-ring-2 inset-ring-line-strong" />
      </div>
      <div className="grid gap-1">
        <span className="text-sm font-bold">{messages.nickname}</span>
        <span className="h-8.5 rounded-[9px] bg-surface inset-ring-2 inset-ring-line-strong" />
      </div>
    </div>
  );
}
