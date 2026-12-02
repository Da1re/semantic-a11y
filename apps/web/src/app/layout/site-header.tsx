import { Link, NavLink } from 'react-router';
import { MotionToggle, PetTeam } from '@/app/mascot';

const NAV_ITEMS = [
  { to: '/playground', label: '플레이그라운드' },
  { to: '/playground/review', label: '검수 대기열' },
] as const;

// 현재 페이지는 색만으로 구분하지 않도록 밑줄과 굵기를 함께 바꾼다
const NAV_LINK = 'block border-b-[3px] px-0.5 pt-2.5 pb-1.5';
const NAV_ACTIVE = 'border-primary font-bold text-primary';
const NAV_IDLE = 'border-transparent font-medium text-sub hover:text-primary';

export function SiteHeader() {
  return (
    <header className="border-b-2 border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2.5 sm:px-6">
        {/* 글자 로고가 없어서 링크 이름은 숨김 글자로 준다 */}
        <Link to="/" className="rounded-xl py-1.5 pr-1.5 pl-4">
          <PetTeam className="flex" petClassName="-ml-3 w-10" />
          <span className="sr-only">semantic-a11y 처음으로</span>
        </Link>
        <nav aria-label="주요 메뉴">
          <ul className="flex gap-4 sm:gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end
                  className={({ isActive }) => `${NAV_LINK} ${isActive ? NAV_ACTIVE : NAV_IDLE}`}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <MotionToggle className="ml-auto" />
      </div>
    </header>
  );
}
