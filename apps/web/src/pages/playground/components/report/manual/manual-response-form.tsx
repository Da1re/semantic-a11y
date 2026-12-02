import { useQueryClient } from '@tanstack/react-query';
import { useId } from 'react';
import { useForm } from 'react-hook-form';
import { findManualResponseError } from '@semantic-a11y/core';
import { useLocaleStore, type SiteLocale } from '@/app/i18n';
import { toManualResponseErrorText } from '../../../models/audit-error-text';
import { withManualResponse } from '../../../models/audit-target';
import { usePlaygroundStore } from '../../../store/use-playground-store';

const MESSAGES: Record<SiteLocale, { label: string; submit: string }> = {
  ko: { label: 'AI의 답(JSON) 붙여 넣기', submit: '판정 반영' },
  en: { label: "Paste the AI's answer (JSON)", submit: 'Apply judgment' },
};

interface ManualResponseFormValues {
  response: string;
}

export function ManualResponseForm() {
  const auditTarget = usePlaygroundStore((state) => state.auditTarget);
  const startAudit = usePlaygroundStore((state) => state.startAudit);
  const locale = useLocaleStore((state) => state.locale);
  const queryClient = useQueryClient();
  const fieldId = useId();
  const errorId = useId();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ManualResponseFormValues>({ defaultValues: { response: auditTarget?.llm?.response ?? '' } });
  const messages = MESSAGES[locale];
  // core가 돌려준 한국어 문장을 담아 두고, 보여 줄 때 지금 화면 언어로 바꾼다(언어를 바꿔도 따라 바뀌게)
  const error = errors.response?.message ? toManualResponseErrorText(errors.response.message, locale) : null;
  // 읽을 수 없는 답으로 점검을 돌리면 결과 대신 오류 화면이 떠서 입력칸이 사라지므로, 보내기 전에 여기서 막는다
  const onSubmit = handleSubmit(({ response }) => {
    if (!auditTarget) return;
    queryClient.removeQueries({ queryKey: ['audit'], predicate: (query) => query.state.status === 'error' });
    startAudit(withManualResponse(auditTarget, response));
  });

  return (
    <form onSubmit={onSubmit} noValidate className="mt-4 space-y-2">
      <label htmlFor={fieldId} className="block text-sm font-semibold">
        {messages.label}
      </label>
      <textarea
        id={fieldId}
        rows={6}
        spellCheck={false}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...register('response', { validate: (value) => findManualResponseError(value) ?? true })}
        className="w-full rounded-xl border-2 border-line-strong bg-surface p-2 font-mono text-xs aria-invalid:border-crit"
      />
      {error && (
        <p id={errorId} className="text-sm font-semibold text-crit">
          {error.text}
          {error.koDetail && (
            <span lang="ko" className="mt-1 block font-normal">
              {error.koDetail}
            </span>
          )}
        </p>
      )}
      <button type="submit" className="btn-primary min-h-10 px-4 text-sm">
        {messages.submit}
      </button>
    </form>
  );
}
