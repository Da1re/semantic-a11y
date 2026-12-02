import { NavLink } from 'react-router';
import { useMessages, type SiteLocale } from '@/app/i18n';

const TAB_PATHS = ['/try', '/try/review'] as const;

const MESSAGES: Record<SiteLocale, { nav: string; tabs: Record<(typeof TAB_PATHS)[number], string> }> = {
  ko: { nav: '체험하기', tabs: { '/try': '점검하기', '/try/review': '사람 확인' } },
  en: { nav: 'Try it', tabs: { '/try': 'Check', '/try/review': 'Human review' } },
};

// 지금 탭은 채운 칸, 다른 탭은 테두리 칸이라 색만으로 구분하지 않는다
export function TryNav() {
  const messages = useMessages(MESSAGES);

  return (
    <nav aria-label={messages.nav} className="mt-5">
      <ul className="flex flex-wrap gap-2">
        {TAB_PATHS.map((path) => (
          <li key={path}>
            <NavLink
              to={path}
              end
              className={({ isActive }) =>
                `inline-flex rounded-xl px-4 py-2 font-display text-sm font-semibold ${isActive ? 'bg-primary text-white' : 'bg-surface text-ink inset-ring-2 inset-ring-line-strong hover:bg-secondary'}`
              }
            >
              {messages.tabs[path]}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
