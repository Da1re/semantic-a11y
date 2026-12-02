// 기준서(rubric.md)를 웹(Vite)과 CLI 빌드 양쪽에서 글자로 읽는다. Vite는 vite/client 타입이, core 단독 검사는 이 선언이 맡는다
declare module '*.md?raw' {
  const content: string;
  export default content;
}
