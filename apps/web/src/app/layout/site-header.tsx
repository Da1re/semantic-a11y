import { Link, NavLink } from 'react-router';
import { MotionToggle, PetTeam } from '@/app/mascot';

const NAV_ITEMS = [
  { to: '/playground', label: '플레이그라운드' },
  { to: '/playground/review', label: '검수 대기열' },
] as const;

// 밑줄이 헤더 아랫선 위에 겹쳐 앉도록 링크를 줄 높이만큼 늘리고 밑줄을 아랫선 두께만큼 내린다.
// 현재 페이지는 색만으로 구분하지 않도록 밑줄과 굵기를 함께 바꾼다
const NAV_LINK =
  'relative flex h-full items-center px-0.5 py-2.5 sm:py-0 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:origin-left after:rounded-full after:transition-[scale,background-color] after:duration-200 motion-reduce:after:transition-none';
const NAV_ACTIVE = 'font-bold text-primary after:scale-x-100 after:bg-primary';
const NAV_IDLE = 'font-medium text-sub hover:text-primary after:scale-x-0 after:bg-line-strong hover:after:scale-x-100';

export function SiteHeader() {
  return (
    <header className="border-b-2 border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-stretch gap-x-6 px-4 sm:px-6">
        {/* 글자 로고가 없어서 링크 이름은 숨김 글자로 준다 */}
        <Link to="/" className="my-2.5 self-center rounded-xl py-1.5 pr-1.5 pl-4">
          <PetTeam className="flex" petClassName="-ml-3 w-10" />
          <span className="sr-only">semantic-a11y 처음으로</span>
        </Link>
        {/* 폰에서는 메뉴를 늘 마지막 줄에 두어야 밑줄이 헤더 아랫선에 붙는다 */}
        <nav aria-label="주요 메뉴" className="order-last basis-full sm:order-none sm:basis-auto">
          <ul className="flex h-full gap-4 sm:gap-8">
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
        <MotionToggle className="my-2.5 ml-auto self-center" />
      </div>
    </header>
  );
}
