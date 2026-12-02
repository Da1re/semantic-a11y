import { PET_KIND, PetSprite } from '@/app/mascot';

const WINDOW_DOTS = ['close', 'minimize', 'zoom'] as const;

// 실제 CLI(packages/cli/src/output/print-summary.ts)가 찍는 형식 그대로 둔다. 확정 위반은 앞 5건만 나온다
const TOP_VIOLATIONS = [
  'KWCAG 5.1.1 적절한 대체 텍스트 제공 · #product-hero-img',
  'KWCAG 5.1.1 적절한 대체 텍스트 제공 · #thumb-front',
  'KWCAG 5.4.1 색에 무관한 콘텐츠 인식 · #size-m',
  'KWCAG 6.4.3 적절한 링크 텍스트 · #more-material',
  'KWCAG 6.1.1 키보드 사용 보장 · #more-reviews',
] as const;

/**
 * 바탕·글자색은 어두운 터미널 전용이라 토큰에 없는 값을 이 카드 안에서만 쓴다.
 * 폰에서는 키보드로 닿지 않는 가로 스크롤 영역을 만들지 않으려고 줄을 접는다.
 */
export function TerminalCard() {
  return (
    <div
      role="img"
      aria-label="터미널 예시. npx semantic-a11y https://shop.example --lang ko 를 실행하면 위반 13건과 확인 필요 3건을 찾아 앞 5건을 보여 주고, 리포트를 report.md로 써요."
      className="relative mt-10 rounded-[20px] bg-[#211b29] px-4.5 pt-4 pb-5.5 text-[#efe9f7] shadow-[0_24px_40px_-28px_rgb(33_27_41/0.8)] lg:mt-0"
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
        className="font-mono text-xs leading-[1.8] whitespace-pre-wrap wrap-anywhere sm:overflow-x-auto sm:text-[13.5px] sm:whitespace-pre"
      >
        <span className="text-[#c9bedb]">$</span> npx semantic-a11y https://shop.example --lang ko{'\n'}
        <span className="text-[#ffd36e]">✖</span> 위반 13 · △ 확인 필요 3 · 규칙 3 / AI 11 / 키보드 2{'  '}https://shop.example/{'\n'}
        {TOP_VIOLATIONS.map((line) => (
          <span key={line}>{`    - ${line}\n`}</span>
        ))}
        {'\n'}
        <span className="text-[#c9bedb]">리포트:</span> .semantic-a11y/20261202-103000/report.md
      </pre>
    </div>
  );
}
