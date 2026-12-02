import './demo-motion.css';

export function FormDemo() {
  return (
    <div className="grid flex-1 content-center gap-3">
      <p className="demo-form-note text-[13px] font-semibold text-crit line-through decoration-ink decoration-2">
        빨간 글자는 필수 항목입니다
      </p>
      <div className="grid gap-1">
        <span className="demo-required text-sm font-bold text-crit">
          이름<em className="demo-required-mark text-cat-ink not-italic"> (필수)</em>
        </span>
        <span className="h-8.5 rounded-[9px] bg-surface inset-ring-2 inset-ring-line-strong" />
      </div>
      <div className="grid gap-1">
        <span className="text-sm font-bold">별명</span>
        <span className="h-8.5 rounded-[9px] bg-surface inset-ring-2 inset-ring-line-strong" />
      </div>
    </div>
  );
}
