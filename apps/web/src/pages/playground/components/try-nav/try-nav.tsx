import { NavLink } from 'react-router';

const TABS = [
  { to: '/try', label: '점검하기' },
  { to: '/try/review', label: '사람 확인' },
] as const;

// 지금 탭은 채운 칸, 다른 탭은 테두리 칸이라 색만으로 구분하지 않는다
export function TryNav() {
  return (
    <nav aria-label="체험하기" className="mt-5">
      <ul className="flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <li key={tab.to}>
            <NavLink
              to={tab.to}
              end
              className={({ isActive }) =>
                `inline-flex rounded-xl px-4 py-2 text-sm font-semibold ${isActive ? 'bg-primary text-white' : 'bg-surface text-ink inset-ring-2 inset-ring-line-strong hover:bg-secondary'}`
              }
            >
              {tab.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
