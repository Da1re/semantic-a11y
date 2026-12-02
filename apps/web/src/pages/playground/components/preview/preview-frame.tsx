import { useState } from 'react';
import { useLocaleStore, useMessages, type SiteLocale } from '@/app/i18n';
import { REPORT_VIEW_LABEL } from '../../constants/report-view';
import { usePreviewSource } from '../../hooks/use-preview-source';
import { OverlayLayer } from './overlay-layer';
import { PreviewPlaceholder } from './preview-placeholder';

const MESSAGES: Record<SiteLocale, { title: string }> = {
  ko: { title: '미리보기' },
  en: { title: 'Preview' },
};

export function PreviewFrame() {
  const preview = usePreviewSource();
  const messages = useMessages(MESSAGES);
  const locale = useLocaleStore((state) => state.locale);
  const [doc, setDoc] = useState<Document | null>(null);
  if (!preview) return <PreviewPlaceholder />;

  return (
    <section aria-labelledby="preview-title" className="min-w-0">
      <h2 id="preview-title" className="flex items-center gap-2 text-[19px] font-bold">
        {messages.title}
        {preview.isFixedView && (
          <span className="rounded-lg bg-primary-soft px-2 py-0.5 text-sm font-bold text-primary">
            {REPORT_VIEW_LABEL.fixed[locale]}
          </span>
        )}
      </h2>
      <p className="mt-0.5 mb-3 truncate text-sm text-sub">{preview.address}</p>
      <div className="overflow-hidden rounded-[20px] border-2 border-line bg-surface">
        {/* 오버레이가 iframe 안 요소 위치를 읽어야 해서 같은 출처는 허용하고, 샘플 속 스크립트는 막는다 */}
        <iframe
          title={preview.title}
          srcDoc={preview.html}
          sandbox="allow-same-origin"
          onLoad={(event) => setDoc(event.currentTarget.contentDocument)}
          className="block h-[70vh] min-h-[480px] w-full"
        />
      </div>
      {doc && <OverlayLayer doc={doc} />}
    </section>
  );
}
