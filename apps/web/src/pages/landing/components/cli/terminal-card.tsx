import { SITE_LOCALE, useLocaleStore, useMessages, type SiteLocale } from '@/app/i18n';
import { PET_KIND, PetSprite } from '@/app/mascot';

const WINDOW_DOTS = ['close', 'minimize', 'zoom'] as const;

/**
 * 실제 CLI(packages/cli/src/output/print-summary.ts)가 `--lang`에 따라 찍는 형식 그대로 둔다. 확정 위반은 앞 5건만 나온다.
 * 위반 줄은 core의 toViolationTitle 형식이라 영문은 WCAG 번호가 앞에 온다.
 */
const MESSAGES: Record<
  SiteLocale,
  { label: string; lang: string; head: string; report: string; violations: readonly string[] }
> = {
  ko: {
    label:
      '터미널 예시. npx @dalre/semantic-a11y https://shop.example --lang ko 를 실행하면 위반 13건과 확인 필요 3건을 찾아 앞 5건을 보여 주고, 리포트를 report.md로 써요.',
    lang: 'ko',
    head: '위반 13 · △ 확인 필요 3 · 규칙 3 / AI 11 / 키보드 2',
    report: '리포트:',
    violations: [
      'KWCAG 5.1.1 적절한 대체 텍스트 제공 · #product-hero-img',
      'KWCAG 5.1.1 적절한 대체 텍스트 제공 · #thumb-front',
      'KWCAG 5.4.1 색에 무관한 콘텐츠 인식 · #size-m',
      'KWCAG 6.4.3 적절한 링크 텍스트 · #more-material',
      'KWCAG 6.1.1 키보드 사용 보장 · #more-reviews',
    ],
  },
  en: {
    label:
      'Terminal example. Running npx @dalre/semantic-a11y https://shop.example --lang en finds 13 violations and 3 items that need review, shows the first 5, and writes the report to report.md.',
    lang: 'en',
    head: 'Violations 13 · △ Needs review 3 · Rule 3 / AI 11 / Keyboard 2',
    report: 'Report:',
    violations: [
      'WCAG 1.1.1 · KWCAG 5.1.1 Appropriate text alternatives · #product-hero-img',
      'WCAG 1.1.1 · KWCAG 5.1.1 Appropriate text alternatives · #thumb-front',
      'WCAG 1.4.1 · KWCAG 5.4.1 Use of color · #size-m',
      'WCAG 2.4.4 · KWCAG 6.4.3 Link purpose · #more-material',
      'WCAG 2.1.1 · KWCAG 6.1.1 Keyboard accessible · #more-reviews',
    ],
  },
};

/**
 * 바탕·글자색은 어두운 터미널 전용이라 토큰에 없는 값을 이 카드 안에서만 쓴다.
 * 폰에서는 키보드로 닿지 않는 가로 스크롤 영역을 만들지 않으려고 줄을 접는다.
 * 영문 줄은 어느 폭에서도 카드보다 길어 넓은 화면에서도 접는다(펼쳐 두면 중간 폭에서 화면이 가로로 넘친다).
 */
export function TerminalCard() {
  const messages = useMessages(MESSAGES);
  const locale = useLocaleStore((state) => state.locale);
  const wideLayout = locale === SITE_LOCALE.KO ? 'sm:overflow-x-auto sm:whitespace-pre' : '';

  return (
    <div
      role="img"
      aria-label={messages.label}
      className="relative mt-10 rounded-[20px] bg-[#211b29] [--scrollbar-thumb-hover:var(--color-wood-light)] [--scrollbar-thumb:var(--color-wood-light)] [--scrollbar-track:rgb(255_255_255/0.08)] px-4.5 pt-4 pb-5.5 text-[#efe9f7] shadow-[0_24px_40px_-28px_rgb(33_27_41/0.8)] lg:mt-0"
    >
      <span aria-hidden="true" className="absolute -top-11.5 right-5 w-14.5">
        <PetSprite kind={PET_KIND.DOG} className="w-full" />
      </span>
      <span aria-hidden="true" className="mb-2.5 flex gap-1.5">
        {WINDOW_DOTS.map((key) => (
          <span key={key} className="size-2.75 rounded-full bg-[#4a4058]" />
        ))}
      </span>
      <pre
        aria-hidden="true"
        className={`font-mono text-xs leading-[1.8] whitespace-pre-wrap wrap-anywhere sm:text-[13.5px] ${wideLayout}`}
      >
        <span className="text-[#c9bedb]">$</span> npx @dalre/semantic-a11y https://shop.example --lang {messages.lang}
        {'\n'}
        <span className="text-[#ffd36e]">✖</span> {messages.head}
        {'  '}https://shop.example/{'\n'}
        {messages.violations.map((line) => (
          <span key={line}>{`    - ${line}\n`}</span>
        ))}
        {'\n'}
        <span className="text-[#c9bedb]">{messages.report}</span> .semantic-a11y/20261202-103000/report.md
      </pre>
    </div>
  );
}
