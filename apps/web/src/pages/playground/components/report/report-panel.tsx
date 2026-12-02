import { useCurrentAudit } from '../../hooks/use-current-audit';
import { toReportStatus } from '../../models/report-status';
import { usePlaygroundStore } from '../../store/use-playground-store';
import { AccuracyPanel } from './accuracy/accuracy-panel';
import { ExportActions } from './export/export-actions';
import { FixComparePanel } from './fix/fix-compare-panel';
import { ManualJudgePanel } from './manual/manual-judge-panel';
import { ReportLocaleToggle } from './report-locale-toggle';
import { ReportSummary } from './report-summary';
import { AuditClean } from './states/audit-clean';
import { AuditError } from './states/audit-error';
import { AuditIdle } from './states/audit-idle';
import { AuditProgress } from './states/audit-progress';
import { ViolationList } from './violation-list';

export function ReportPanel() {
  const auditTarget = usePlaygroundStore((state) => state.auditTarget);
  const isFixedView = usePlaygroundStore((state) => state.view === 'fixed');
  const { data, isError } = useCurrentAudit();
  const status = toReportStatus(auditTarget !== null, isError, data !== undefined);

  const body = {
    idle: <AuditIdle />,
    loading: <AuditProgress />,
    error: <AuditError />,
    done: (
      <>
        <AuditClean />
        <ManualJudgePanel />
        <FixComparePanel />
        <ReportSummary />
        <AccuracyPanel />
        <ReportLocaleToggle />
        <ExportActions />
        <ViolationList />
      </>
    ),
  }[status];
  const doneLead = isFixedView ? '수정 코드를 적용한 페이지의 점검 결과예요.' : '점검이 끝났어요.';
  // 상태가 바뀔 때마다 화면낭독기에 알리려면 알림 영역이 처음부터 있어야 한다
  const announcement = {
    idle: '',
    loading: '점검하고 있어요.',
    error: '점검에 실패했어요.',
    done: `${doneLead} 위반 ${data?.violations.length ?? 0}건을 찾았어요.`,
  }[status];

  return (
    <section
      aria-labelledby="report-title"
      // 좁은 칸 안에서 스크롤될 때 가장자리 요소의 포커스 테두리가 잘리지 않게 안쪽 여백을 두고 그만큼 바깥으로 당긴다
      className="grid min-w-0 content-start gap-3.5 min-[1060px]:sticky min-[1060px]:top-4 min-[1060px]:-mx-1.5 min-[1060px]:max-h-[calc(100dvh-2rem)] min-[1060px]:overflow-y-auto min-[1060px]:px-1.5 min-[1060px]:pb-1.5"
    >
      <h2 id="report-title" className="text-[19px] font-bold">
        점검 결과
      </h2>
      <p role="status" className="sr-only">
        {announcement}
      </p>
      {body}
    </section>
  );
}
