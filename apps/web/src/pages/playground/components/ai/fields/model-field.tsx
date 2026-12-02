import { useId } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { LLM_MODEL_PRESET, type LlmModelPreset } from '@semantic-a11y/core';
import { useLocaleStore, useMessages, type SiteLocale } from '@/app/i18n';
import { CUSTOM_MODEL, type AiConnectionFormValues } from '../../../models/ai-connection';

const MESSAGES: Record<SiteLocale, { label: string; custom: string; customLabel: string; required: string }> = {
  ko: { label: '모델', custom: '직접 입력', customLabel: '모델 id', required: '모델 id를 적어 주세요.' },
  en: { label: 'Model', custom: 'Custom model ID', customLabel: 'Model ID', required: 'Enter a model ID.' },
};

// core의 모델 설명은 한국어뿐이라 영어 화면에서는 여기서 옮긴다. 목록에 없는 설명은 원문을 그대로 쓴다
const NOTE_EN: Record<string, string> = {
  기본: 'default',
  '빠르고 저렴': 'fast and low-cost',
  '가장 정확': 'most accurate',
  '내 AI': 'my AI',
};

function toNote(preset: LlmModelPreset, locale: SiteLocale): string {
  if (locale === 'ko') return preset.note;
  return NOTE_EN[preset.note] ?? preset.note;
}

export function ModelField() {
  const {
    register,
    formState: { errors },
  } = useFormContext<AiConnectionFormValues>();
  const provider = useWatch<AiConnectionFormValues, 'provider'>({ name: 'provider' });
  const modelChoice = useWatch<AiConnectionFormValues, 'modelChoice'>({ name: 'modelChoice' });
  const messages = useMessages(MESSAGES);
  const locale = useLocaleStore((state) => state.locale);
  const selectId = useId();
  const customId = useId();
  const errorId = useId();
  const error = errors.customModel ? messages.required : undefined;

  return (
    <div>
      <label htmlFor={selectId} className="flex h-6 items-center text-sm font-semibold">
        {messages.label}
      </label>
      <select
        id={selectId}
        {...register('modelChoice')}
        className="mt-1.5 block h-11 w-full cursor-pointer rounded-xl border-2 border-line-strong bg-surface px-3 text-sm"
      >
        {LLM_MODEL_PRESET[provider].map((preset) => (
          <option key={preset.id} value={preset.id}>
            {preset.id} · {toNote(preset, locale)}
          </option>
        ))}
        <option value={CUSTOM_MODEL}>{messages.custom}</option>
      </select>
      {modelChoice === CUSTOM_MODEL && (
        <div className="mt-2">
          <label htmlFor={customId} className="sr-only">
            {messages.customLabel}
          </label>
          <input
            id={customId}
            type="text"
            spellCheck={false}
            autoComplete="off"
            placeholder={messages.customLabel}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            {...register('customModel', {
              validate: (value, { modelChoice: choice }) => choice !== CUSTOM_MODEL || value.trim() !== '',
            })}
            className="block h-11 w-full rounded-xl border-2 border-line-strong bg-surface px-3 font-mono text-sm aria-invalid:border-crit"
          />
          {error && (
            <p id={errorId} className="mt-1 text-sm font-semibold text-crit">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
