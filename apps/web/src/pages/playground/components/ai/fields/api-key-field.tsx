import { useId } from 'react';
import { useFormContext } from 'react-hook-form';
import { useMessages, type SiteLocale } from '@/app/i18n';
import type { AiConnectionFormValues } from '../../../models/ai-connection';

const MESSAGES: Record<SiteLocale, { label: string; issue: string; required: string }> = {
  ko: { label: 'Claude API 키', issue: '키 발급(새 창)', required: 'API 키를 넣어 주세요.' },
  en: { label: 'Claude API key', issue: 'Get a key (new window)', required: 'Enter your API key.' },
};

export function ApiKeyField() {
  const {
    register,
    formState: { errors },
  } = useFormContext<AiConnectionFormValues>();
  const messages = useMessages(MESSAGES);
  const inputId = useId();
  const errorId = useId();
  // 검사 때 문장을 남기면 그 뒤 언어를 바꿔도 예전 언어로 남아서, 오류 여부만 보고 문장은 지금 언어로 고른다
  const error = errors.apiKey ? messages.required : undefined;

  return (
    <div>
      <div className="flex h-6 items-center justify-between gap-2">
        <label htmlFor={inputId} className="text-sm font-semibold">
          {messages.label}
        </label>
        {/* 2026-10-21 공식 문서에서 확인한 키 발급 페이지 */}
        <a
          href="https://platform.claude.com/settings/keys"
          target="_blank"
          rel="noreferrer"
          className="text-sm text-primary underline underline-offset-[3px]"
        >
          {messages.issue}
        </a>
      </div>
      <input
        id={inputId}
        // 화면 공유·어깨 너머로 키가 보이지 않게 가리고, 브라우저가 비밀번호로 저장하지 않게 한다
        type="password"
        autoComplete="off"
        spellCheck={false}
        placeholder="sk-ant-…"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...register('apiKey', { validate: (value) => value.trim() !== '' })}
        className="mt-1.5 block h-11 w-full rounded-xl border-2 border-line-strong bg-surface px-3 font-mono text-sm aria-invalid:border-crit"
      />
      {error && (
        <p id={errorId} className="mt-1 text-sm font-semibold text-crit">
          {error}
        </p>
      )}
    </div>
  );
}
