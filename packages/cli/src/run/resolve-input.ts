import { stat } from 'node:fs/promises';
import { basename, dirname, resolve } from 'node:path';
import { CliError } from '../types';
import { toCanonicalUrl } from './crawl';
import { serveStatic } from './static-server';

import type { SiteStart } from './run-site';

export interface ResolvedInput extends SiteStart {
  close(): Promise<void>;
}

async function noop(): Promise<void> {}

function toHttpInput(input: string): ResolvedInput {
  if (!URL.canParse(input)) throw new CliError(`주소를 읽지 못했습니다: ${input}`);
  return { startUrl: toCanonicalUrl(input), follow: true, close: noop };
}

// 주소는 그대로 쓰고, 폴더·HTML 파일은 로컬 서버로 띄운다. file:// 로 열면 절대 경로(/assets/…)가 깨지기 때문이다.
// 파일 하나를 주면 그 페이지만 본다. 그 파일의 링크(앱 경로)는 정적 서버에 없어서 404만 쌓인다
export async function resolveInput(input: string): Promise<ResolvedInput> {
  if (/^https?:\/\//.test(input)) return toHttpInput(input);
  const abs = resolve(input);
  const info = await stat(abs).catch(() => null);
  if (!info) throw new CliError(`검사할 주소나 폴더·파일을 찾지 못했습니다: ${input}`);
  const server = await serveStatic(info.isDirectory() ? abs : dirname(abs));
  const entry = info.isDirectory() ? '' : basename(abs);
  return { startUrl: new URL(entry, server.url).href, follow: info.isDirectory(), close: server.close };
}
