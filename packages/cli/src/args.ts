import { parseArgs } from 'node:util';
import { LLM_MODEL_PRESET, type ReportLocale, type ViewportName } from '@semantic-a11y/core';
import { CliError, type CliOptions, type ParsedArgs } from './types';

const OPTIONS = {
  pages: { type: 'string' },
  'max-pages': { type: 'string' },
  viewport: { type: 'string' },
  'no-keyboard': { type: 'boolean' },
  'no-pdf': { type: 'boolean' },
  login: { type: 'boolean' },
  exclude: { type: 'string', multiple: true },
  judge: { type: 'string' },
  model: { type: 'string' },
  'max-candidates': { type: 'string' },
  strict: { type: 'boolean' },
  lang: { type: 'string' },
  out: { type: 'string' },
  expect: { type: 'string' },
  help: { type: 'boolean', short: 'h' },
} as const;

const VIEWPORTS: readonly ViewportName[] = ['pc', 'mobile'];

function toPositiveInt(value: string | undefined, fallback: number, name: string): number {
  if (value === undefined) return fallback;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1) throw new CliError(`--${name}에는 1 이상의 정수를 주세요. 받은 값: ${value}`);
  return parsed;
}

function toList(value: string | undefined): string[] {
  return (value ?? '').split(',').map((item) => item.trim()).filter(Boolean);
}

function toViewports(value: string | undefined): ViewportName[] {
  if (value === undefined) return [...VIEWPORTS];
  const list = toList(value);
  const unknown = list.filter((item) => !VIEWPORTS.some((name) => name === item));
  if (list.length === 0 || unknown.length > 0) throw new CliError(`--viewport는 pc, mobile 중에서 골라 주세요(쉼표로 여러 개). 받은 값: ${value}`);
  return VIEWPORTS.filter((name) => list.includes(name));
}

function toLocale(value: string | undefined): ReportLocale {
  if (value === undefined) return 'ko';
  const found = (['ko', 'en'] as const).find((locale) => locale === value);
  if (!found) throw new CliError(`--lang은 ko 또는 en입니다. 받은 값: ${value}`);
  return found;
}

// 키는 환경 변수로만 받는다. 명령줄 옵션은 셸 기록에 남기 때문이다
function toJudge(value: string | undefined): CliOptions['judge'] {
  const hasKey = Boolean(process.env.ANTHROPIC_API_KEY);
  const judge = value ?? (hasKey ? 'api' : 'none');
  if (judge !== 'none' && judge !== 'api') throw new CliError(`--judge는 none 또는 api입니다. 받은 값: ${value}`);
  if (judge === 'api' && !hasKey) throw new CliError('--judge api에는 ANTHROPIC_API_KEY 환경 변수가 필요합니다. 키는 명령줄 옵션으로 받지 않습니다.');
  return judge;
}

function readArgs(argv: string[]) {
  try {
    return parseArgs({ args: argv, options: OPTIONS, allowPositionals: true, strict: true });
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new CliError(`옵션을 읽지 못했습니다(${detail}). --help로 쓸 수 있는 옵션을 확인해 주세요.`);
  }
}

/** 옵션 기본값. CLI 인자와 MCP 도구가 같은 기본값을 쓰게 한 곳에 둔다 */
export function defaultOptions(input: string): CliOptions {
  return {
    input,
    pages: [],
    maxPages: 20,
    viewports: [...VIEWPORTS],
    keyboard: true,
    exclude: [],
    judge: 'none',
    model: LLM_MODEL_PRESET.anthropic[0]?.id ?? 'claude-sonnet-5-5',
    maxCandidates: 300,
    strict: false,
    locale: 'ko',
    outDir: '.semantic-a11y',
    pdf: true,
    login: false,
  };
}

export function parseCliArgs(argv: string[]): ParsedArgs {
  if (argv[0] === 'mcp') return { command: 'mcp' };
  const { values, positionals } = readArgs(argv);
  const input = positionals[0];
  if (values.help || input === undefined) return { command: 'help' };
  const base = defaultOptions(input);
  return {
    command: 'check',
    options: {
      ...base,
      pages: toList(values.pages),
      maxPages: toPositiveInt(values['max-pages'], base.maxPages, 'max-pages'),
      viewports: toViewports(values.viewport),
      keyboard: !values['no-keyboard'],
      exclude: values.exclude ?? base.exclude,
      judge: toJudge(values.judge),
      model: values.model ?? base.model,
      maxCandidates: toPositiveInt(values['max-candidates'], base.maxCandidates, 'max-candidates'),
      strict: values.strict ?? base.strict,
      locale: toLocale(values.lang),
      outDir: values.out ?? base.outDir,
      pdf: !values['no-pdf'],
      login: values.login ?? base.login,
      expect: values.expect,
    },
  };
}
