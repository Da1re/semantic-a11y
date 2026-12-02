import type { PageApi } from '@semantic-a11y/core';

declare global {
  /** scripts/build.mjs가 빌드할 때 페이지에 주입할 코드(IIFE) 문자열로 바꿔 넣는다 */
  const __PAGE_SCRIPT__: string;
  /** scripts/build.mjs가 package.json의 version으로 바꿔 넣는다 */
  const __CLI_VERSION__: string;

  interface Window {
    __sa11y: PageApi;
  }
}

export {};
