import { useRef } from 'react';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { useCurrentAudit } from '../../hooks/use-current-audit';
import { useDetailPosition } from '../../hooks/use-detail-position';
import { useEscapeKey } from '../../hooks/use-escape-key';
import { useListReturn } from '../../hooks/use-list-return';
import { toViolationNoun } from '../../models/violation-noun';
import { toReportStatus } from '../../models/report-status';
import { usePlaygroundStore } from '../../store/use-playground-store';
import { DetailNav } from './detail-page/detail-nav';
import { ViolationDetailPage } from './detail-page/violation-detail-page';
import { ReportOverview } from './report-overview';
import { AuditError } from './states/audit-error';
import { AuditIdle } from './states/audit-idle';
import { AuditProgress } from './states/audit-progress';

const MESSAGES: Record<
  SiteLocale,
  { title: string; loading: string; error: string; doneFixed: string; doneOriginal: string; found: (count: number) => string }
> = {
  ko: {
    title: '점검 결과',
    loading: '점검하고 있어요.',
    error: '점검에 실패했어요.',
    doneFixed: '수정 코드를 적용한 페이지의 점검 결과예요.',
    doneOriginal: '점검이 끝났어요.',
    found: (count) => `위반 ${count}건을 찾았어요.`,
  },
  en: {
    title: 'Results',
    loading: 'Running the check.',
    error: 'The check failed.',
    doneFixed: 'These are the results for the page with the suggested fixes applied.',
    doneOriginal: 'The check is done.',
    found: (count) => `Found ${count} ${toViolationNoun(count)}.`,
  },
};

export function ReportPanel() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const auditTarget = usePlaygroundStore((state) => state.auditTarget);
  const isFixedView = usePlaygroundStore((state) => state.view === 'fixed');
  const { data, isError } = useCurrentAudit();
  const status = toReportStatus(auditTarget !== null, isError, data !== undefined);
  const position = useDetailPosition();
  const closeViolation = usePlaygroundStore((state) => state.closeViolation);
  const messages = useMessages(MESSAGES);
  const detail = status === 'done' ? position : null;
  useListReturn(scrollRef, detail !== null);
  // 목록·이전·다음 줄이 상세 밖(고정 머리)에 있어서 Esc는 결과 칸 전체에서 받는다
  const closeDetail = () => {
    if (detail) closeViolation();
  };
  useEscapeKey(sectionRef, closeDetail);

  const body = {
    idle: <AuditIdle />,
    loading: <AuditProgress />,
    error: <AuditError />,
    done: detail ? <ViolationDetailPage position={detail} /> : <ReportOverview />,
  }[status];
  const doneLead = isFixedView ? messages.doneFixed : messages.doneOriginal;
  // 상태가 바뀔 때마다 화면낭독기에 알리려면 알림 영역이 처음부터 있어야 한다
  const announcement = {
    idle: '',
    loading: messages.loading,
    error: messages.error,
    done: `${doneLead} ${messages.found(data?.violations.length ?? 0)}`,
  }[status];

  return (
    // 넓은 화면에서는 제목과 목록·이전·다음 줄을 고정하고 그 아래 내용만 칸 안에서 스크롤한다
    <section
      ref={sectionRef}
      aria-labelledby="report-title"
      className="grid min-w-0 content-start gap-3.5 min-[1060px]:sticky min-[1060px]:top-[calc(var(--header-offset,0px)+1rem)] min-[1060px]:flex min-[1060px]:max-h-[calc(100dvh-var(--header-offset,0px)-2rem)] min-[1060px]:flex-col min-[1060px]:transition-[top,max-height] min-[1060px]:duration-200 motion-reduce:transition-none"
    >
      <h2 id="report-title" className="text-[19px] font-bold">
        {messages.title}
      </h2>
      <p role="status" className="sr-only">
        {announcement}
      </p>
      {detail && <DetailNav index={detail.index} total={detail.total} prev={detail.prev} next={detail.next} />}
      {/* 좁은 칸 안에서 스크롤될 때 가장자리 요소의 포커스 테두리가 잘리지 않게 안쪽 여백을 두고 그만큼 바깥으로 당긴다 */}
      <div
        ref={scrollRef}
        className="grid min-w-0 content-start gap-3.5 min-[1060px]:-mx-1.5 min-[1060px]:min-h-0 min-[1060px]:flex-1 min-[1060px]:overflow-y-auto min-[1060px]:px-1.5 min-[1060px]:pb-1.5"
      >
        {body}
      </div>
    </section>
  );
}
