export const JUDGED_BY = {
  RULE: 'rule',
  AI: 'ai',
  /** 실제 브라우저에서 키를 눌러 잰 결과(CLI) */
  KEYBOARD: 'keyboard',
} as const;

export type JudgedBy = (typeof JUDGED_BY)[keyof typeof JUDGED_BY];

export const JUDGED_BY_LABEL: Record<JudgedBy, { ko: string; en: string }> = {
  rule: { ko: '규칙', en: 'Rule' },
  ai: { ko: 'AI', en: 'AI' },
  keyboard: { ko: '키보드', en: 'Keyboard' },
};
