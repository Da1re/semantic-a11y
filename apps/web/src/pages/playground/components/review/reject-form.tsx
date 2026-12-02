import { useEffect, useId } from 'react';
import { useForm } from 'react-hook-form';
import { SMALL_BUTTON } from './constants/small-button';

interface RejectFormValues {
  reason: string;
}

interface RejectFormProps {
  onSubmit: (reason: string) => void;
  onCancel: () => void;
}

export function RejectForm({ onSubmit, onCancel }: RejectFormProps) {
  const {
    register,
    handleSubmit,
    setFocus,
    formState: { errors },
  } = useForm<RejectFormValues>({ defaultValues: { reason: '' } });
  const inputId = useId();
  const errorId = useId();
  const error = errors.reason?.message;

  // 반려 버튼을 누르면 버튼이 사라지므로, 키보드 사용자가 바로 사유를 쓰도록 입력칸으로 초점을 옮긴다
  useEffect(() => setFocus('reason'), [setFocus]);

  return (
    <form onSubmit={handleSubmit(({ reason }) => onSubmit(reason.trim()))} noValidate className="grid basis-full gap-2">
      <label htmlFor={inputId} className="text-sm font-bold">
        반려 사유 <span className="font-normal text-sub">(필수)</span>
      </label>
      <textarea
        id={inputId}
        rows={3}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...register('reason', { validate: (value) => value.trim() !== '' || '사유가 비어 있어요. 왜 반려하는지 적어 주세요.' })}
        className="block min-h-18 w-full resize-y rounded-xl border-2 border-line-strong bg-surface px-3 py-2.5 aria-invalid:border-crit"
      />
      {error && (
        <p id={errorId} className="text-sm font-bold text-crit">
          {error}
        </p>
      )}
      <div className="flex gap-2">
        <button type="submit" className={`btn-primary ${SMALL_BUTTON}`}>
          반려하기
        </button>
        <button type="button" onClick={onCancel} className={`btn-secondary ${SMALL_BUTTON}`}>
          취소
        </button>
      </div>
    </form>
  );
}
