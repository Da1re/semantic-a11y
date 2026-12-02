import { useId } from 'react';
import { useMessages, type SiteLocale } from '@/app/i18n';

const MESSAGES: Record<SiteLocale, { title: string }> = {
  ko: { title: '이 페이지에서' },
  en: { title: 'On this page' },
};

interface PageTocProps {
  items: readonly { id: string; title: string }[];
}

// 줄 높이(20px)와 사이(4px)를 합쳐 링크 간격이 24px 이상이 되게 한다(KWCAG 6.1.3 조작 가능)
export function PageToc({ items }: PageTocProps) {
  const messages = useMessages(MESSAGES);
  const titleId = useId();

  return (
    <nav aria-labelledby={titleId} className="rounded-xl bg-surface px-3.5 py-3 inset-ring-2 inset-ring-line">
      <p id={titleId} className="text-xs font-bold text-sub">
        {messages.title}
      </p>
      <ol className="mt-1.5 list-decimal space-y-1 pl-4.5 text-sm leading-5 marker:text-sub">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="text-primary underline-offset-[3px] hover:underline focus-visible:underline"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
