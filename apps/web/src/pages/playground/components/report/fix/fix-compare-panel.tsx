import { usePlaygroundStore } from '../../../store/use-playground-store';
import { FixComparison } from './fix-comparison';
import { ReportViewToggle } from './report-view-toggle';

export function FixComparePanel() {
  const isSample = usePlaygroundStore((state) => state.auditTarget?.kind === 'sample');
  const isLlm = usePlaygroundStore((state) => Boolean(state.auditTarget?.llm));
  const fixesApplied = usePlaygroundStore((state) => state.fixesApplied);
  const applyAllFixes = usePlaygroundStore((state) => state.applyAllFixes);
  // 붙여 넣은 HTML은 AI가 연결되지 않아 수정 제안이 없으므로 적용·비교할 것이 없다
  if (!isSample) return null;
  // 적용할 수정 코드와 재점검 판정이 샘플의 mock 파일에 묶여 있어서, AI 판정 결과에 섞으면 비교가 틀어진다
  if (isLlm) {
    return (
      <p className="rounded-2xl bg-surface px-3.5 py-3 text-sm text-sub inset-ring-2 inset-ring-line">
        수정 코드 적용·재점검 비교는 아직 mock 판정에서만 돼요. AI 연결을 끊고 같은 샘플을 점검하면 볼 수 있어요.
      </p>
    );
  }

  return (
    <section aria-labelledby="fix-compare-title" className="rounded-2xl bg-secondary px-3.5 py-3 inset-ring-2 inset-ring-line">
      <h3 id="fix-compare-title" className="text-sm font-bold">
        개선 전후 비교
      </h3>
      {fixesApplied ? (
        <>
          <FixComparison />
          <ReportViewToggle />
        </>
      ) : (
        <>
          <p className="mt-1 text-sm text-sub">제안된 수정 코드를 샘플에 모두 적용한 뒤 같은 기준으로 다시 점검해요.</p>
          <button type="button" onClick={applyAllFixes} className="btn-primary mt-2.5 min-h-[38px] px-3.5 py-1.5 text-sm">
            수정 코드 모두 적용하고 다시 점검
          </button>
        </>
      )}
    </section>
  );
}
