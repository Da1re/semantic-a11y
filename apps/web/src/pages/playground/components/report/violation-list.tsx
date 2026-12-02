import { useCurrentAudit } from '../../hooks/use-current-audit';
import { isCleanReport } from '../../models/clean-report';
import { isPetVisible } from '../../models/pet-filter';
import { usePlaygroundStore } from '../../store/use-playground-store';
import { ViolationItem } from './violation-item';

// 아예 없는 것과 친구 필터로 가려 없는 것을 구분해 알린다
function toEmptyText(total: number, shown: number): string | null {
  if (total === 0) return '규칙(axe)이 찾은 위반이 없어요.';
  if (shown === 0) return '고른 친구가 맡은 위반이 없어요. 위 "담당 친구별로 보기"에서 다른 친구를 켜 보세요.';
  return null;
}

export function ViolationList() {
  const { data } = useCurrentAudit();
  const petFilter = usePlaygroundStore((state) => state.petFilter);
  // 다 고친 결과는 위의 축하 화면이 대신 알린다
  if (!data || isCleanReport(data)) return null;

  // 번호는 미리보기 핀과 맞아야 해서 거르기 전에 매긴다
  const numbered = data.violations.map((violation, index) => ({ violation, number: index + 1 }));
  const shown = numbered.filter(({ violation }) => isPetVisible(petFilter, violation));
  const total = numbered.length;
  const emptyText = toEmptyText(total, shown.length);

  return (
    <section aria-labelledby="violations-title">
      <h3 id="violations-title" className="font-bold">
        위반 {total}건
        {shown.length !== total && <span className="text-sm font-normal text-sub"> · {shown.length}건 보는 중</span>}
      </h3>
      {emptyText ? (
        <p className="mt-2 rounded-2xl bg-surface px-3.5 py-3 text-sm text-sub inset-ring-2 inset-ring-line">{emptyText}</p>
      ) : (
        <>
          <p className="mt-1 text-sm text-sub">
            항목을 누르면 상세가 펼쳐지고 미리보기가 그 위치로 이동해요. 위·아래 화살표와 Home·End 키로 항목 사이를 옮겨 다닐
            수 있어요.
          </p>
          <ol className="mt-3.5 grid gap-2.5">
            {shown.map(({ violation, number }) => (
              <ViolationItem key={violation.fingerprint} violation={violation} number={number} />
            ))}
          </ol>
        </>
      )}
    </section>
  );
}
