import { usePlaygroundStore } from '../../../store/use-playground-store';

interface DetailNavProps {
  index: number;
  total: number;
  prev: string | null;
  next: string | null;
}

export function DetailNav({ index, total, prev, next }: DetailNavProps) {
  const openViolation = usePlaygroundStore((state) => state.openViolation);
  const closeViolation = usePlaygroundStore((state) => state.closeViolation);
  const go = (fingerprint: string | null) => {
    if (fingerprint) openViolation(fingerprint);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={closeViolation} className="btn-secondary min-h-[38px] px-3 py-1.5 text-sm">
        <span aria-hidden="true">←</span>
        목록으로
      </button>
      <p className="ml-auto text-sm font-bold text-sub tabular-nums">
        <span aria-hidden="true">
          {index + 1} / {total}
        </span>
        <span className="sr-only">
          {total}건 중 {index + 1}번째
        </span>
      </p>
      <button type="button" disabled={!prev} onClick={() => go(prev)} className="btn-secondary min-h-[38px] px-3 py-1.5 text-sm">
        이전<span className="sr-only"> 위반</span>
      </button>
      <button type="button" disabled={!next} onClick={() => go(next)} className="btn-secondary min-h-[38px] px-3 py-1.5 text-sm">
        다음<span className="sr-only"> 위반</span>
      </button>
    </div>
  );
}
