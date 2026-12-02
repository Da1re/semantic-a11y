import type { LlmErrorKind } from './llm-error-kind';

export const AUDIT_ERROR_CODE = {
  CONNECTION_CHANGED: 'connection-changed',
  UNKNOWN: 'unknown',
} as const;

export type AuditErrorCode = (typeof AUDIT_ERROR_CODE)[keyof typeof AUDIT_ERROR_CODE] | LlmErrorKind;

interface AuditRunErrorOptions {
  cause?: unknown;
  /** 제공자 HTTP 상태. 화면이 상태별 문장을 고를 때 쓴다 */
  status?: number;
}

/**
 * fetcher는 React를 몰라 화면 언어를 알 수 없어서, 실패를 종류(code)로 정규화해 던진다.
 * message는 한국어 폴백이고, 화면은 code로 언어별 문장을 고른다
 */
export class AuditRunError extends Error {
  name = 'AuditRunError';
  readonly code: AuditErrorCode;
  readonly status?: number;

  constructor(code: AuditErrorCode, message: string, { cause, status }: AuditRunErrorOptions = {}) {
    super(message, { cause });
    this.code = code;
    this.status = status;
  }
}
