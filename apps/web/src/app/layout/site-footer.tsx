import { Link } from 'react-router';
import { useMessages } from '@/app/i18n';
import { PetTeam } from '@/app/mascot';
import { LAYOUT_MESSAGES } from './constants/layout-messages';
import { FooterColumn } from './footer-column';

const LINK = 'text-[15px] underline-offset-4 hover:text-wood-light hover:underline';

// 친구들이 잔디 줄 위에 서 있는 다마고치 바닥. 바탕이 어두워 초점선은 연한 코코아로 바꾼다
export function SiteFooter() {
  const { navItems, footer } = useMessages(LAYOUT_MESSAGES);

  return (
    <footer className="relative mt-18 bg-primary-deep text-primary-soft [&_a:focus-visible]:outline-wood-light">
      <PetTeam className="absolute -top-11 left-[clamp(16px,8vw,120px)] flex" petClassName="-ml-3 w-11.5 first:ml-0" />
      <div
        aria-hidden="true"
        className="h-2.5 bg-[repeating-linear-gradient(90deg,var(--color-grass)_0_10px,var(--color-grass-deep)_10px_20px)]"
      />
      <div
        aria-hidden="true"
        className="h-1.5 bg-[repeating-linear-gradient(90deg,var(--color-primary)_0_6px,var(--color-soil)_6px_12px)]"
      />
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 pt-10 pb-7 sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr]">
        <div className="col-span-2 lg:col-span-1">
          <p className="font-display text-2xl [-webkit-text-stroke:0.03em_currentColor]">semantic-a11y</p>
          <p className="mt-2 text-[15px] text-primary-soft/85">
            {footer.tagline}
            <br />
            {footer.standard}
          </p>
        </div>
        <FooterColumn id="footer-browse" title={footer.browse}>
          <nav aria-labelledby="footer-browse">
            <ul className="grid gap-2">
              {(['/try', '/start', '/how'] as const).map((path) => (
                <li key={path}>
                  <Link to={path} className={LINK}>
                    {navItems[path]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </FooterColumn>
        <FooterColumn id="footer-project" title={footer.project}>
          <ul className="grid gap-2">
            {[
              ['GitHub', 'https://github.com/Da1re/semantic-a11y'],
              ['npm', 'https://www.npmjs.com/package/@dalre/semantic-a11y'],
            ].map(([label, href]) => (
              <li key={href}>
                {/* 새 창으로 열리는 것을 미리 알 수 있게 화살표와 숨김 글자로 알린다 */}
                <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
                  {label}
                  <span aria-hidden="true"> ↗</span>
                  <span className="sr-only"> ({footer.newTab})</span>
                </a>
              </li>
            ))}
          </ul>
        </FooterColumn>
        <div className="col-span-2 lg:col-span-1">
          <FooterColumn id="footer-try" title={footer.tryNow}>
            <code className="block truncate rounded-xl bg-black/25 px-3 py-2.5 font-mono text-[13px]">{footer.command}</code>
          </FooterColumn>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-6 gap-y-2 border-t-2 border-dashed border-primary-soft/20 px-4 pt-3.5 pb-6.5 text-[13px] text-primary-soft/80 sm:px-6">
        <p>{footer.note}</p>
        <p>© 2026 semantic-a11y</p>
      </div>
    </footer>
  );
}
