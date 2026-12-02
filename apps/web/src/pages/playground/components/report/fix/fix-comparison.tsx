import { useMessages, type SiteLocale } from '@/app/i18n';
import { useAuditQuery } from '../../../hooks/query/use-audit-query';
import { useFixedAuditQuery } from '../../../hooks/query/use-fixed-audit-query';
import { toSampleId } from '../../../models/audit-target';
import { compareReports } from '../../../models/compare-reports';
import { usePlaygroundStore } from '../../../store/use-playground-store';

const MESSAGES: Record<SiteLocale, { change: (before: number, after: number) => string; resolved: string; remaining: string; added: string }> = {
  ko: {
    change: (before, after) => `수정 전 ${before}건 → 수정 후 ${after}건`,
    resolved: '해결',
    remaining: '남음',
    added: '새로 생김',
  },
  en: {
    change: (before, after) => `Before fixes: ${before} → after fixes: ${after}`,
    resolved: 'Resolved',
    remaining: 'Remaining',
    added: 'New',
  },
};

export function FixComparison() {
  const auditTarget = usePlaygroundStore((state) => state.auditTarget);
  const messages = useMessages(MESSAGES);
  // 수정 비교는 mock 판정에서만 열려서(FixComparePanel) AI 연결 정보 없이 캐시된 원본 결과를 읽는다
  const { data: before } = useAuditQuery(auditTarget, null);
  const { data: after } = useFixedAuditQuery(toSampleId(auditTarget));
  if (!before || !after) return null;

  const { resolved, remaining, added } = compareReports(before, after);
  const items = [
    [messages.resolved, resolved.length],
    [messages.remaining, remaining.length],
    [messages.added, added.length],
  ] as const;

  return (
    <div className="mt-2">
      <p className="font-semibold">{messages.change(before.violations.length, after.violations.length)}</p>
      <dl className="mt-2 grid grid-cols-3 gap-2">
        {items.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-surface px-2.5 py-2 inset-ring-2 inset-ring-line">
            <dt className="text-xs text-sub">{label}</dt>
            <dd className="text-xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
