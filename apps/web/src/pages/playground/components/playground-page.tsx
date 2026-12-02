import { FormProvider, useForm } from 'react-hook-form';
import { INPUT_SOURCE } from '../constants/input-source';
import { SAMPLE_ID } from '../constants/sample';
import type { AuditFormValues } from '../models/audit-form';
import { AiConnectionStoreProvider } from '../store/ai-connection-store-provider';
import { PlaygroundStoreProvider } from '../store/playground-store-provider';
import { ReviewStoreProvider } from '../store/review-store-provider';
import { AiConnectionPanel } from './ai/ai-connection-panel';
import { AuditForm } from './input/audit-form';
import { PlaygroundIntro } from './intro/playground-intro';
import { PreviewFrame } from './preview/preview-frame';
import { ReportPanel } from './report/report-panel';

export function PlaygroundPage() {
  const form = useForm<AuditFormValues>({
    defaultValues: { source: INPUT_SOURCE.SAMPLE, sampleId: SAMPLE_ID.SHOP, html: '' },
  });

  return (
    <ReviewStoreProvider>
      <PlaygroundStoreProvider>
        <AiConnectionStoreProvider>
          <div className="mx-auto max-w-6xl px-4 py-[clamp(28px,4vw,48px)] sm:px-6">
            <PlaygroundIntro />
            <AiConnectionPanel />
            <FormProvider {...form}>
              <AuditForm />
              <div className="mt-10 grid items-start gap-7 min-[1060px]:grid-cols-[minmax(0,1fr)_minmax(0,27rem)]">
                <PreviewFrame />
                <ReportPanel />
              </div>
            </FormProvider>
          </div>
        </AiConnectionStoreProvider>
      </PlaygroundStoreProvider>
    </ReviewStoreProvider>
  );
}
