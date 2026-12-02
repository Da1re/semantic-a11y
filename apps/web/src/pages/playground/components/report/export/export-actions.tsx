import { useMessages, type SiteLocale } from '@/app/i18n';
import { useExportReport, type ExportStatus } from '../../../hooks/use-export-report';

const BUTTON_CLASS = 'btn-secondary min-h-[38px] px-3.5 py-1.5 text-sm';

// 버튼·안내만 화면 언어를 따른다. 내보낸 파일의 내용은 위에서 고른 리포트 언어로 core가 만든다
const MESSAGES: Record<SiteLocale, { title: string; hint: string; json: string; markdown: string; pdf: string; status: Record<ExportStatus, string> }> = {
  ko: {
    title: '리포트 내보내기',
    hint: 'Markdown과 PDF는 위에서 고른 언어로, JSON은 한·영 근거를 모두 담아 지금 보는 결과를 내보내요.',
    json: 'JSON 내려받기',
    markdown: 'Markdown 내려받기',
    pdf: 'PDF로 인쇄(새 창)',
    status: {
      idle: '',
      json: 'JSON 파일을 내려받았어요.',
      markdown: 'Markdown 파일을 내려받았어요.',
      'print-opened': '인쇄 창을 열었어요. 대상에서 "PDF로 저장"을 고르면 PDF 파일이 돼요.',
      'popup-blocked': '팝업이 차단되어 인쇄 창을 열지 못했어요. 이 사이트의 팝업을 허용한 뒤 다시 눌러 주세요.',
    },
  },
  en: {
    title: 'Export report',
    hint: 'Exports the results you are viewing. Markdown and PDF use the language chosen above; JSON includes reasons in both Korean and English.',
    json: 'Download JSON',
    markdown: 'Download Markdown',
    pdf: 'Print to PDF (new window)',
    status: {
      idle: '',
      json: 'Downloaded the JSON file.',
      markdown: 'Downloaded the Markdown file.',
      'print-opened': 'Opened the print window. Choose "Save as PDF" as the destination to get a PDF file.',
      'popup-blocked': "The pop-up was blocked, so the print window couldn't open. Allow pop-ups for this site and try again.",
    },
  },
};

export function ExportActions() {
  const { exportJson, exportMarkdown, printPdf, status } = useExportReport();
  const messages = useMessages(MESSAGES);

  return (
    <section aria-labelledby="export-title" className="rounded-2xl bg-surface px-3.5 py-3 inset-ring-2 inset-ring-line">
      <h3 id="export-title" className="text-sm font-bold">
        {messages.title}
      </h3>
      <p className="mt-1 text-[13px] text-sub">{messages.hint}</p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        <button type="button" onClick={exportJson} className={BUTTON_CLASS}>
          {messages.json}
        </button>
        <button type="button" onClick={exportMarkdown} className={BUTTON_CLASS}>
          {messages.markdown}
        </button>
        <button type="button" onClick={printPdf} className={BUTTON_CLASS}>
          {messages.pdf}
        </button>
      </div>
      <p role="status" className="mt-2 text-sm text-sub">
        {messages.status[status]}
      </p>
    </section>
  );
}
