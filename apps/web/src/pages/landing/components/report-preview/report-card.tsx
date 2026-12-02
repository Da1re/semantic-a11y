import { PET_KIND } from '@/app/mascot';
import { ReportItem } from './report-item';

// 근거 문장은 리포트 데이터 그대로라 해요체로 바꾸지 않는다
const ITEMS = [
  {
    no: 1,
    kind: PET_KIND.RABBIT,
    severity: 'serious',
    title: 'KWCAG 5.1.1 적절한 대체 텍스트 제공',
    reason: '사진은 아이보리색 린넨 셔츠인데 대체 텍스트는 "빨간 원피스"다. 상품 종류와 색이 모두 다르다.',
  },
  {
    no: 9,
    kind: PET_KIND.DOG,
    severity: 'critical',
    title: 'KWCAG 6.1.1 키보드 사용 보장',
    reason: '"리뷰 더보기"가 div에 onclick만 달려 있어 키보드로 초점을 옮기거나 실행할 수 없다.',
  },
  {
    no: 5,
    kind: PET_KIND.CAT,
    severity: 'serious',
    title: 'KWCAG 5.4.1 색에 무관한 콘텐츠 인식',
    reason:
      '선택한 사이즈(M)를 테두리 색으로만 구분한다. 색을 구분하기 어려운 사용자와 화면낭독기 사용자는 어떤 사이즈가 선택됐는지 알 수 없다.',
  },
] as const;

interface ReportCardProps {
  className?: string;
}

export function ReportCard({ className = '' }: ReportCardProps) {
  return (
    <figure className={`rounded-3xl bg-surface p-5 inset-ring-2 inset-ring-line ${className}`}>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-1.5 border-b-2 border-dashed border-line pb-3.5">
        <span className="text-lg font-bold">
          <span className="sr-only">리포트 예시: </span>shop.example · 린넨 오버핏 셔츠
        </span>
        <span className="text-sm text-sub">위반 14건 · 사람 확인 1건</span>
      </figcaption>
      <ol className="mt-3.5 grid gap-2.5">
        {ITEMS.map((item) => (
          <ReportItem key={item.no} {...item} />
        ))}
      </ol>
    </figure>
  );
}
