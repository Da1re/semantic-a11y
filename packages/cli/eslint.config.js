import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// 웹(apps/web)과 같은 팀 규칙에서 React 계열 플러그인만 뺐다. page.evaluate 안의 코드는 브라우저에서 돌아서 browser 전역도 둔다
export default defineConfig([
  globalIgnores(['dist', 'fixtures']),
  {
    files: ['**/*.ts'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    // 루트를 연 에디터가 설정 세 개를 함께 읽으면 tsconfig 기준 폴더를 못 정해서 이 파일의 폴더로 고정한다
    languageOptions: {
      ecmaVersion: 2022,
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      // 팀 규칙: 제어문 중첩 1단계, 중첩 삼항 금지, 함수 본문 120줄 상한
      'max-depth': ['error', 1],
      'no-nested-ternary': 'error',
      'max-lines-per-function': ['warn', { max: 120, skipBlankLines: true, skipComments: true }],
    },
  },
  {
    // 팀 규칙: src 안에서는 default export 대신 named export만 쓴다. 모듈 선언(.d.ts)은 default 모양을 선언해야 해서 뺀다
    files: ['src/**/*.ts'],
    ignores: ['src/**/*.d.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        { selector: 'ExportDefaultDeclaration', message: 'default export 대신 named export를 쓴다.' },
      ],
    },
  },
]);
