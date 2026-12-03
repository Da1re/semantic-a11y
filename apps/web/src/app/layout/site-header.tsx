import { useRef } from 'react';
import { Link, NavLink } from 'react-router';
import { LocaleToggle, useMessages } from '@/app/i18n';
import { MotionToggle, PetTeam } from '@/app/mascot';
import { ThemeToggle } from '@/app/theme';
import { LAYOUT_MESSAGES } from './constants/layout-messages';
import { useHeaderReveal } from './hooks/use-header-reveal';

const NAV_PATHS = ['/try', '/start', '/how'] as const;

// 밑줄이 헤더 아랫선 위에 겹쳐 앉도록 링크를 줄 높이만큼 늘리고 밑줄을 아랫선 두께만큼 내린다.
// 현재 페이지는 색만으로 구분하지 않도록 밑줄과 굵기를 함께 바꾼다.
// HS활공굴림은 Medium까지만 있어서 굵기는 같은 색 외곽선을 덧그려 낸다
// 링크가 헤더 높이만큼 길어 포커스 테두리가 위아래로 잘리므로, 글자 둘레에 둥근 링(before)을 따로 그린다
const NAV_LINK =
  'relative flex h-full items-center px-0.5 py-2.5 font-display text-[15px] sm:py-0 focus-visible:outline-none before:pointer-events-none before:absolute before:-inset-x-2 before:inset-y-1.5 before:rounded-xl before:opacity-0 before:ring-3 before:ring-focus focus-visible:before:opacity-100 sm:before:inset-y-3 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:origin-left after:rounded-full after:transition-[scale,background-color] after:duration-200 motion-reduce:after:transition-none';
const NAV_ACTIVE = 'font-bold text-primary-deep [-webkit-text-stroke:0.07em_currentColor] after:scale-x-100 after:bg-primary';
const NAV_IDLE = 'font-bold text-ink [-webkit-text-stroke:0.03em_currentColor] hover:text-primary after:scale-x-0 after:bg-line-strong hover:after:scale-x-100';

export function SiteHeader() {
  const messages = useMessages(LAYOUT_MESSAGES);
  const headerRef = useRef<HTMLElement>(null);
  const hidden = useHeaderReveal(headerRef);
  // 숨길 때는 본문 위로 밀어 올린다. 키보드 초점이 들어오면 다시 내려온다
  const position = hidden ? '-translate-y-full focus-within:translate-y-0' : '';

  return (
    <header
      ref={headerRef}
      className={`absolute inset-x-0 top-0 z-40 border-b-2 border-line bg-paper transition-transform duration-300 ease-out motion-reduce:transition-none print:static ${position}`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-stretch gap-x-6 px-4 sm:px-6">
        {/* 글자 로고가 없어서 링크 이름은 숨김 글자로 준다 */}
        <Link to="/" className="my-2.5 self-center rounded-xl py-1.5 pr-1.5 pl-4">
          <PetTeam className="flex" petClassName="-ml-3 w-8 sm:w-10" />
          <span className="sr-only">{messages.home}</span>
        </Link>
        {/* 폰에서는 메뉴를 늘 마지막 줄에 두어야 밑줄이 헤더 아랫선에 붙는다 */}
        <nav id="site-nav" aria-label={messages.nav} className="order-last basis-full sm:order-none sm:basis-auto">
          <ul className="flex h-full gap-4 sm:gap-8">
            {NAV_PATHS.map((path) => (
              <li key={path}>
                <NavLink
                  to={path}
                  className={({ isActive }) => `${NAV_LINK} ${isActive ? NAV_ACTIVE : NAV_IDLE}`}
                >
                  {messages.navItems[path]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="my-2.5 ml-auto flex items-center gap-1 self-center">
          <LocaleToggle />
          <ThemeToggle />
          <MotionToggle />
        </div>
      </div>
    </header>
  );
}
