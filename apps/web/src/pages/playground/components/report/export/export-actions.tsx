import { useExportReport } from '../../../hooks/use-export-report';

const BUTTON_CLASS = 'btn-secondary min-h-[38px] px-3.5 py-1.5 text-sm';

export function ExportActions() {
  const { exportJson, exportMarkdown, printPdf, message } = useExportReport();

  return (
    <section aria-labelledby="export-title" className="rounded-2xl bg-surface px-3.5 py-3 inset-ring-2 inset-ring-line">
      <h3 id="export-title" className="text-sm font-bold">
        리포트 내보내기
      </h3>
      <p className="mt-1 text-[13px] text-sub">
        Markdown과 PDF는 위에서 고른 언어로, JSON은 한·영 근거를 모두 담아 지금 보는 결과를 내보내요.
      </p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        <button type="button" onClick={exportJson} className={BUTTON_CLASS}>
          JSON 내려받기
        </button>
        <button type="button" onClick={exportMarkdown} className={BUTTON_CLASS}>
          Markdown 내려받기
        </button>
        <button type="button" onClick={printPdf} className={BUTTON_CLASS}>
          PDF로 인쇄(새 창)
        </button>
      </div>
      <p role="status" className="mt-2 text-sm text-sub">
        {message}
      </p>
    </section>
  );
}
