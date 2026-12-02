import { SEVERITY_LABEL } from '@semantic-a11y/core';
import { PET_NAME, PET_TONE, type PetKind } from '@/app/mascot';
import { PetBadge } from '../../shared';

// 심각도는 색만으로 알리지 않도록 느낌표 개수와 글자를 함께 쓴다. 글자는 실제 리포트와 같게 core 라벨을 쓴다
const SEVERITY = {
  critical: { mark: '!!', label: SEVERITY_LABEL.critical.ko, chip: 'bg-crit-soft text-crit', pin: 'bg-crit' },
  serious: { mark: '!', label: SEVERITY_LABEL.serious.ko, chip: 'bg-ser-soft text-ser', pin: 'bg-ser' },
} as const;

interface ReportItemProps {
  no: number;
  kind: PetKind;
  severity: keyof typeof SEVERITY;
  title: string;
  reason: string;
}

// 번호 핀이 네모면 AI 판정, 동그라미면 규칙 판정(체험하기 화면과 같은 약속)
export function ReportItem({ no, kind, severity, title, reason }: ReportItemProps) {
  const tone = SEVERITY[severity];

  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl bg-surface p-3 inset-ring-2 inset-ring-line">
      <div className={`grid w-13 justify-items-center gap-0.5 text-xs font-bold ${PET_TONE[kind].text}`}>
        <PetBadge kind={kind} size="sm" />
        {PET_NAME[kind].ko}
      </div>
      <div>
        <p className="flex flex-wrap items-center gap-1.5">
          <span className={`grid size-6 place-items-center rounded-md text-xs font-bold text-white ${tone.pin}`}>
            {no}
            <span className="sr-only">번</span>
          </span>
          <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-px text-xs font-bold ${tone.chip}`}>
            <span aria-hidden="true">{tone.mark}</span>
            {tone.label}
          </span>
          <span className="inline-flex rounded-lg bg-paper px-2 py-px text-xs font-bold text-ink inset-ring-[1.5px] inset-ring-line-strong">
            AI 판정
          </span>
        </p>
        <p className="mt-1.5 text-[15px] font-bold">{title}</p>
        <p className="mt-0.5 line-clamp-2 text-sm text-sub">{reason}</p>
      </div>
    </li>
  );
}
