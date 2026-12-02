import { useLocaleStore, useMessages, type SiteLocale } from '@/app/i18n';
import { PET_KIND } from '@/app/mascot';
import { ReportItem } from './report-item';

/**
 * 제목과 근거는 실제 리포트 데이터 그대로라 해요체로 바꾸지 않는다.
 * 영문 제목은 core의 toViolationTitle 영문 형식(WCAG 번호 먼저), 근거는 shop 샘플 판정의 영문 근거와 같다.
 */
const ITEMS = [
  {
    no: 1,
    kind: PET_KIND.RABBIT,
    severity: 'serious',
    title: { ko: 'KWCAG 5.1.1 적절한 대체 텍스트 제공', en: 'WCAG 1.1.1 · KWCAG 5.1.1 Appropriate text alternatives' },
    reason: {
      ko: '사진은 아이보리색 린넨 셔츠인데 대체 텍스트는 "빨간 원피스"다. 상품 종류와 색이 모두 다르다.',
      en: 'The photo shows an ivory linen shirt, but the alt text says "red dress". Both the product type and the color are wrong.',
    },
  },
  {
    no: 9,
    kind: PET_KIND.DOG,
    severity: 'critical',
    title: { ko: 'KWCAG 6.1.1 키보드 사용 보장', en: 'WCAG 2.1.1 · KWCAG 6.1.1 Keyboard accessible' },
    reason: {
      ko: '"리뷰 더보기"가 div에 onclick만 달려 있어 키보드로 초점을 옮기거나 실행할 수 없다.',
      en: '"More reviews" is a div with only an onclick handler, so it cannot be focused or activated with a keyboard.',
    },
  },
  {
    no: 5,
    kind: PET_KIND.CAT,
    severity: 'serious',
    title: { ko: 'KWCAG 5.4.1 색에 무관한 콘텐츠 인식', en: 'WCAG 1.4.1 · KWCAG 5.4.1 Use of color' },
    reason: {
      ko: '선택한 사이즈(M)를 테두리 색으로만 구분한다. 색을 구분하기 어려운 사용자와 화면낭독기 사용자는 어떤 사이즈가 선택됐는지 알 수 없다.',
      en: 'The selected size (M) is shown only by its border color. Users who cannot distinguish colors, and screen reader users, cannot tell which size is selected.',
    },
  },
] as const;

const MESSAGES: Record<SiteLocale, { prefix: string; page: string; summary: string }> = {
  ko: { prefix: '리포트 예시: ', page: 'shop.example · 린넨 오버핏 셔츠', summary: '위반 14건 · 사람 확인 1건' },
  en: { prefix: 'Sample report: ', page: 'shop.example · Linen oversized shirt', summary: '14 violations · 1 needs human review' },
};

interface ReportCardProps {
  className?: string;
}

export function ReportCard({ className = '' }: ReportCardProps) {
  const messages = useMessages(MESSAGES);
  const locale = useLocaleStore((state) => state.locale);

  return (
    <figure className={`rounded-3xl bg-surface p-5 inset-ring-2 inset-ring-line ${className}`}>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-1.5 border-b-2 border-dashed border-line pb-3.5">
        <span className="text-lg font-bold">
          <span className="sr-only">{messages.prefix}</span>
          {messages.page}
        </span>
        <span className="text-sm text-sub">{messages.summary}</span>
      </figcaption>
      <ol className="mt-3.5 grid gap-2.5">
        {ITEMS.map((item) => (
          <ReportItem
            key={item.no}
            no={item.no}
            kind={item.kind}
            severity={item.severity}
            title={item.title[locale]}
            reason={item.reason[locale]}
          />
        ))}
      </ol>
    </figure>
  );
}
