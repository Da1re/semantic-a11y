import { useEffect, useId } from 'react';
import { useForm } from 'react-hook-form';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { SMALL_BUTTON } from './constants/small-button';

const MESSAGES: Record<SiteLocale, { label: string; required: string; empty: string; submit: string; cancel: string }> = {
  ko: {
    label: '반려 사유',
    required: '(필수)',
    empty: '사유가 비어 있어요. 왜 반려하는지 적어 주세요.',
    submit: '반려하기',
    cancel: '취소',
  },
  en: {
    label: 'Reason for rejecting',
    required: '(required)',
    empty: 'The reason is empty. Please write why you are rejecting this.',
    submit: 'Reject',
    cancel: 'Cancel',
  },
};

interface RejectFormValues {
  reason: string;
}

interface RejectFormProps {
  onSubmit: (reason: string) => void;
  onCancel: () => void;
}

export function RejectForm({ onSubmit, onCancel }: RejectFormProps) {
  const messages = useMessages(MESSAGES);
  const {
    register,
    handleSubmit,
    setFocus,
    formState: { errors },
  } = useForm<RejectFormValues>({ defaultValues: { reason: '' } });
  const inputId = useId();
  const errorId = useId();
  // 오류 문장을 검사 규칙에 넣으면 그때 언어로 굳어서, 언어를 바꿔도 따라오도록 오류 여부만 받고 문장은 여기서 고른다
  const hasError = errors.reason !== undefined;

  // 반려 버튼을 누르면 버튼이 사라지므로, 키보드 사용자가 바로 사유를 쓰도록 입력칸으로 초점을 옮긴다
  useEffect(() => setFocus('reason'), [setFocus]);

  return (
    <form onSubmit={handleSubmit(({ reason }) => onSubmit(reason.trim()))} noValidate className="grid basis-full gap-2">
      <label htmlFor={inputId} className="text-sm font-bold">
        {messages.label} <span className="font-normal text-sub">{messages.required}</span>
      </label>
      <textarea
        id={inputId}
        rows={3}
        aria-invalid={hasError ? true : undefined}
        aria-describedby={hasError ? errorId : undefined}
        {...register('reason', { validate: (value) => value.trim() !== '' })}
        className="block min-h-18 w-full resize-y rounded-xl border-2 border-line-strong bg-surface px-3 py-2.5 aria-invalid:border-crit"
      />
      {hasError && (
        <p id={errorId} className="text-sm font-bold text-crit">
          {messages.empty}
        </p>
      )}
      <div className="flex gap-2">
        <button type="submit" className={`btn-primary ${SMALL_BUTTON}`}>
          {messages.submit}
        </button>
        <button type="button" onClick={onCancel} className={`btn-secondary ${SMALL_BUTTON}`}>
          {messages.cancel}
        </button>
      </div>
    </form>
  );
}
