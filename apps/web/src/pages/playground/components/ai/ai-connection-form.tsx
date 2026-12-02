import { FormProvider, useForm } from 'react-hook-form';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { useAiConnectionActions } from '../../hooks/use-ai-connection-actions';
import { toAiConnection, toConnectionFormValues, type AiConnectionFormValues } from '../../models/ai-connection';
import { ApiKeyField } from './fields/api-key-field';
import { ConnectionOptions } from './fields/connection-options';
import { ModelField } from './fields/model-field';

const MESSAGES: Record<SiteLocale, { form: string; submit: string }> = {
  ko: { form: 'Claude API 키로 연결', submit: '연결' },
  en: { form: 'Connect with a Claude API key', submit: 'Connect' },
};

interface AiConnectionFormProps {
  onDone: () => void;
}

// Claude API 키를 직접 붙여 넣는 연결. 키·모델·연결 버튼을 한 줄에 두고 옵션은 그 아래 작게 둔다
export function AiConnectionForm({ onDone }: AiConnectionFormProps) {
  const form = useForm<AiConnectionFormValues>({ defaultValues: toConnectionFormValues(null) });
  const { connect } = useAiConnectionActions();
  const messages = useMessages(MESSAGES);
  const onSubmit = form.handleSubmit((values) => {
    connect(toAiConnection(values));
    onDone();
  });

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} noValidate aria-label={messages.form} className="space-y-3">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_18rem_auto] md:items-start">
          <ApiKeyField />
          <ModelField />
          <button
            type="submit"
            className="btn-primary h-11 px-5 md:mt-7.5"
          >
            {messages.submit}
          </button>
        </div>
        <ConnectionOptions />
      </form>
    </FormProvider>
  );
}
