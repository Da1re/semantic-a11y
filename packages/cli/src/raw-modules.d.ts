// CLI 타입 검사가 core의 AI 판정 코드(prompt.ts)를 따라가면 기준서(rubric.md?raw)를 만난다. 빌드에서는 scripts/build.mjs의 raw 플러그인이 글자로 바꾼다
declare module '*.md?raw' {
  const content: string;
  export default content;
}
