// CLI를 npm에 낼 파일 하나로 묶는다. core는 워크스페이스 패키지라 npm에 따로 내지 않고 여기에 넣는다.
// 번들러는 웹의 Vite가 이미 쓰는 rolldown이다. esbuild는 설치 스크립트가 있어 pnpm이 막는다
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'rolldown';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { version } = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
const RAW_PREFIX = '\0raw:';

// 기준서(rubric.md)를 글자로 읽는다. 웹은 Vite의 ?raw가, CLI는 이 플러그인이 맡는다
const rawPlugin = {
  name: 'raw',
  resolveId(source, importer) {
    if (!source.endsWith('?raw') || !importer) return null;
    return RAW_PREFIX + resolve(dirname(importer), source.slice(0, -'?raw'.length));
  },
  load(id) {
    if (!id.startsWith(RAW_PREFIX)) return null;
    return `export default ${JSON.stringify(readFileSync(id.slice(RAW_PREFIX.length), 'utf8'))};`;
  },
};

// 1) 검사할 페이지 안에서 돌 코드(후보 모으기·키보드 스냅숏)를 IIFE 하나로 묶는다
const page = await build({
  input: resolve(root, '../core/src/page/browser-entry.ts'),
  platform: 'browser',
  plugins: [rawPlugin],
  write: false,
  output: { format: 'iife', minify: true },
});

// 2) CLI 본체. 페이지 코드는 문자열로 넣어 Playwright가 페이지에 주입한다
await build({
  input: resolve(root, 'src/cli.ts'),
  platform: 'node',
  // MCP SDK는 zod/v4로 스키마를 읽으므로 zod는 하위 경로까지 묶지 않는다(두 벌이 되면 스키마를 못 알아본다)
  external: ['playwright-core', /^@modelcontextprotocol\//, /^zod(\/|$)/],
  plugins: [rawPlugin],
  transform: { define: { __PAGE_SCRIPT__: JSON.stringify(page.output[0].code), __CLI_VERSION__: JSON.stringify(version) } },
  // axe 한국어 로케일을 동적으로 불러오는 코드가 있어도 npm에 낼 파일은 하나로 둔다
  output: { file: resolve(root, 'dist/cli.js'), format: 'esm', banner: '#!/usr/bin/env node', codeSplitting: false },
});
