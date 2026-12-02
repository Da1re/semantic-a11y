import { AccuracyPanel } from './accuracy/accuracy-panel';
import { ExportActions } from './export/export-actions';
import { FixComparePanel } from './fix/fix-compare-panel';
import { ManualJudgePanel } from './manual/manual-judge-panel';
import { ReportLocaleToggle } from './report-locale-toggle';
import { ReportSummary } from './report-summary';
import { AuditClean } from './states/audit-clean';
import { ViolationList } from './violation-list';

export function ReportOverview() {
  return (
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
  );
}
