import { useMessages, type SiteLocale } from '@/app/i18n';
import { useCurrentAudit } from '../../hooks/use-current-audit';
import { isCleanReport } from '../../models/clean-report';
import { toViolationNoun } from '../../models/violation-noun';
import { toShownViolations } from '../../models/violation-order';
import { usePlaygroundStore } from '../../store/use-playground-store';
import { ViolationItem } from './violation-item';

interface ListMessages {
  title: (total: number) => string;
  showing: (shown: number) => string;
  none: string;
  filteredOut: string;
  hint: string;
}

const MESSAGES: Record<SiteLocale, ListMessages> = {
  ko: {
    title: (total) => `위반 ${total}건`,
    showing: (shown) => ` · ${shown}건 보는 중`,
    none: '규칙(axe)이 찾은 위반이 없어요.',
    filteredOut: '고른 분야의 위반이 없어요. 위 "분야별로 보기"에서 다른 분야를 켜 보세요.',
    hint: '항목을 누르면 이 칸에 상세가 열리고 미리보기가 그 위치로 이동해요. 위·아래 화살표와 Home·End 키로 항목 사이를 옮겨 다닐 수 있어요.',
  },
  en: {
    title: (total) => `${total} ${toViolationNoun(total)}`,
    showing: (shown) => ` · showing ${shown}`,
    none: 'The rules (axe) found no violations.',
    filteredOut: 'No violations in the areas you picked. Turn on other areas in "Filter by area" above.',
    hint: 'Select an item to open its details here and move the preview to that spot. Use the up and down arrow keys and Home and End to move between items.',
  },
};

// 아예 없는 것과 분야 필터로 가려 없는 것을 구분해 알린다
function toEmptyText(total: number, shown: number, messages: ListMessages): string | null {
  if (total === 0) return messages.none;
  if (shown === 0) return messages.filteredOut;
  return null;
}

export function ViolationList() {
  const { data } = useCurrentAudit();
  const petFilter = usePlaygroundStore((state) => state.petFilter);
  const messages = useMessages(MESSAGES);
  // 다 고친 결과는 위의 축하 화면이 대신 알린다
  if (!data || isCleanReport(data)) return null;

  const shown = toShownViolations(data.violations, petFilter);
  const total = data.violations.length;
  const emptyText = toEmptyText(total, shown.length, messages);

  return (
    <section aria-labelledby="violations-title">
      <h3 id="violations-title" className="font-bold">
        {messages.title(total)}
        {shown.length !== total && <span className="text-sm font-normal text-sub">{messages.showing(shown.length)}</span>}
      </h3>
      {emptyText ? (
        <p className="mt-2 rounded-2xl bg-surface px-3.5 py-3 text-sm text-sub inset-ring-2 inset-ring-line">{emptyText}</p>
      ) : (
        <>
          <p className="mt-1 text-sm text-sub">{messages.hint}</p>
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
