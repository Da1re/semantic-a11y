# 다음 세션 인수인계

> 마지막 갱신: 2026-11-27(VS Code 세션). 세션이 끝날 때마다 이 파일을 최신 상태로 덮어쓴다.
> 먼저 `CLAUDE.md`(작업·코드 규칙)와 `docs/history/2026-11-27.md`를 읽는다. CLI·MCP·키보드 설계와 계획은 `docs/superpowers/specs/2026-11-27-cli-mcp-keyboard-design.md`·`docs/superpowers/plans/2026-11-27-cli-mcp-keyboard.md`(git 제외), 실행 기록·판단은 `.superpowers/sdd/2026-11-27-cli-mcp-keyboard/progress.md`(git 제외)에 있다.

## 1. 지금 상태

- 기말평가: **12/10(목) 23:59 제출**(PPT·URL·소스 ZIP·데이터 샘플), **12/17 온라인 발표**. 목표 고객은 접근성을 맞춰야 하는 FE 개발자, 개발 중에 계속 돌리는 검증 도구(Prettier처럼). PPT 메모는 `docs/local/final-ppt.md`(이 PC에서만 git 제외)
- 공개 URL: https://semantic-a11y.vercel.app (main 푸시 → Vercel 자동 배포). GitHub: https://github.com/Da1re/semantic-a11y (public, MIT)
- main(ab1136e)에는 웹 플레이그라운드와 "내 AI로 판정"·API 키 판정까지 있다
- 브랜치 `feat/cli-mcp-keyboard-v1-dalre`: 엔진을 `packages/core`로 옮기고, CLI·키보드 검사·API 키 묶음 판정·MCP 서버를 만들었다. **커밋 없음**(수빈 승인 뒤 나눠 커밋). 계획 Task 0~9 끝, Task 10은 수빈 차례만 남음
- 작업 현황판: https://claude.ai/artifact/2ce6e2BTbJqGyUjjcjroTg

### 동작하는 것

- 웹 `/playground`·`/playground/review`·랜딩: 10/22 기능 그대로(샘플 3종, 붙여넣기, mock·내 AI·API 키 판정, 오버레이, 내보내기, 검수 대기열). 웹 기준선이 Task 0과 같은 것을 매 단계 확인했다
- CLI `semantic-a11y`(`pnpm build:cli` 뒤 `pnpm cli <주소|폴더|HTML 파일>`)
  - 주소: 같은 사이트 링크를 너비 우선으로 `--max-pages`(20)까지. 폴더: 정적 서버(없는 확장자 없는 경로는 index.html). HTML 파일: 그 페이지만
  - 페이지마다 axe(PC 화면 한 번) + 키보드 5종(PC·모바일) + AI 판정(`--judge api`, 키는 `ANTHROPIC_API_KEY`로만)
  - GET·HEAD 말고 요청 차단(막은 수는 리포트 메모), `--exclude`, 접속 실패·HTTP 오류(직접 준 주소는 '다 못 함', 크롤 링크는 건너뜀)
  - 리포트 `.semantic-a11y/<시각>/`·`latest/`(md·json), 폴더 안 `.gitignore`(`*`). 종료 코드 0·1·2(기본 KWCAG 확정 위반만, `--strict`는 axe 권장까지)
  - `--expect expected.json`으로 출처별 정답 대비(맞음·놓침·오탐·정답표 밖)
- 키보드 검사: Tab 순서(5.3.2, 같은 줄 왼쪽·위 줄로 되돌아감·고정 영역 늦음), 초점 표시(6.1.2, 계산 스타일 → 같으면 화면 캡처 비교), 초점 잘림(6.1.2, 스크롤로 닿는 범위 기준), 트랩(6.1.1, aria-modal 안은 정상), 건너뛰기 도착(6.4.1)
- MCP 서버 `semantic-a11y mcp`: `check_page`·`get_judge_batch`·`submit_judgements`·`check_site`. 판정은 연결한 코딩 AI가 하고 같은 검증기를 거친다. 세션은 `.semantic-a11y/audits/<id>.json`

검증된 숫자: 웹 shop 14(규칙 3·AI 11)·signup 12·notice 13, 수정 후 0, 내 AI 정답 대비 규칙 4/4·AI 14/14. CLI 샘플 규칙 4/4·5/5·6/6. 키보드 시험 페이지 11/11·trap 1/1·modal 1/1. API 키 판정(가짜 서버) shop AI 14/14. MCP(스크립트 클라이언트) shop AI 11. 플레이그라운드 자기 점검(`--strict`, 규칙·키보드) 위반 0. 웹 첫 화면 묶음 541.9KB.

### 파일 지도

```
packages/core/src/          @semantic-a11y/core (웹·CLI가 같이 씀, 소스 TS 그대로 export)
  page/                     페이지 안에서 도는 수집: collect-page-facts(진입점), run-axe, extract-candidates, judge-request,
                            candidate-input·unique-selector·page-context, candidate-images, document-lookup, browser-entry(CLI 주입용 IIFE)
  page/keyboard/            페이지 안 키보드 스냅숏: snapshot-active, focus-style, clip-info, list-tabbables, landed-in-target, baseline-styles, center-element
  keyboard/                 어디서나 도는 키보드 분석: walk(걸음·건너뛰기 탐침), analyze-*(순서·트랩·건너뛰기·초점 표시·잘림), to-keyboard-violations
  judge/                    판정기: mock·disconnected·precomputed, llm-judge(API 키, 묶음·재시도, MCP용 도구 다시 내보냄), llm-payload, batches, merge-outputs,
                            judge-schema, validate-judge-output, prompt·rubric.md, providers/, manual/
  report/                   judge-facts(리포트 만들기), facts-lookup, report-document·to-markdown, evaluate-judgements(정답 대비), with-extra-violations, source-key …
  constants/ types.ts
packages/cli/src/           semantic-a11y (npm 이름)
  cli.ts args.ts help.ts    진입점·인자(defaultOptions는 MCP와 같이 씀)
  browser/                  launch-browser, open-page(요청 차단), inject-engine
  run/                      run-check → resolve-input → run-site(크롤) → audit-page → collect-page → judge-page(AI 실패 처리), create-cli-judge, fill-missing-images
  keyboard/                 run-keyboard, focus-walk(초점 표시 캡처), driver-page, playwright-driver
  output/                   write-reports, site-report, print-summary, print-accuracy, exit-code
  mcp/                      server, register-*(도구 넷), audit-store, batch-prompt, inspect-page, check-answer, finalize-audit …
packages/cli/fixtures/      keyboard·keyboard-trap·keyboard-modal·keyboard-frames·keyboard-layouts·keyboard-skip-text(정답표 있음), edge(404·POST·빈 페이지·버튼 500개)
apps/web/src/pages/playground/engine/   웹 전용으로 남은 것: audit-html(진입점), audit-frame, run-axe(axe 소스 주입), apply-fixes, sanitize-html, judge/manual/image-sheet
```

## 2. 바꾸지 않을 결정

- AI를 연결하지 않으면 AI 판정은 mock이고 화면에 그렇다고 적는다. **붙여 넣은 HTML의 AI 판정은 지어내지 않는다**("AI 미연결"). CLI도 판정하지 않았으면 AI 칸을 '미연결', 키보드를 안 돌렸으면 '안 함'으로 쓰고 0으로 싣지 않는다
- 판정은 각자 자기 AI로: 웹은 "내 AI로 판정"이 기본, API 키는 선택. CLI·CI는 API 키, 개발 중에는 MCP(코딩 AI 구독). 구독 로그인·세션을 도구가 직접 받지 않는다(Anthropic이 서드파티의 구독 로그인 사용을 허용하지 않음)
- API 키는 환경 변수·화면 입력으로만 받고, queryKey·내보내기·콘솔·오류 문구·터미널 출력·리포트에 넣지 않는다
- 모델 응답은 어디서 왔든(API·내 AI·MCP) 같은 검증기를 통과한 것만 리포트에 넣는다. 묶음으로 보내면 그 묶음의 후보·규칙 대상으로만 검증한다
- 이미지를 못 본 5.1.1 판정은 신뢰도를 0.69로 낮춰 사람 확인으로 보낸다
- 키보드 검사의 초점 잘림은 스크롤로 닿을 수 있는 범위와 비교한다(Chrome이 반쯤 보이는 요소를 가장자리에 맞춰 스크롤해 잠깐 잘리는 것은 결함이 아님, 2026-11-27 실험)
- CI 실패 기준: 기본은 KWCAG에 대응하는 확정 위반만, `--strict`면 axe 권장까지. 우리 사이트는 `--strict`로 확정 위반 0건을 지킨다
- 회사(Saycore) 화면·데이터는 쓰지 않는다. 샘플·시험 페이지 도메인은 `.example`
- 지문 = FNV-1a(sourceKey + KWCAG(없으면 rule id) + selector, 키보드는 검사 이름도), sourceKey = `sample:<id>`·`html:<hash>`·`url:<정규화한 주소>`(해시 제거)
- 웹 결과·내보내기는 core로 옮긴 뒤에도 바이트까지 같아야 한다(리포트 요약 줄 순서, JSON 키 순서)
- **이 프로젝트는 토스트 대신 화면 안 문장**. 결과 알림은 `role="status"`, 입력 오류는 `aria-describedby`
- 오버레이는 미리보기 iframe 안에 포털로, iframe은 `sandbox="allow-same-origin"`. 심각도는 색 + 글자, 출처는 선 모양 + 라벨
- axe 태그: wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice. KWCAG 매핑 예외는 button-name·input-button-name → 5.1.1, label·select-name → 7.3.2
- 리포트 언어는 queryKey에 넣지 않는다
- 검수 결정 저장 키 `semantic-a11y:review`(version 1)
- 목록 키보드 이동은 W3C APG 아코디언 패턴의 선택 키, Tab 순서는 그대로(roving tabindex 아님)

## 3. 할 일 (순서대로)

1. (끝남, 11/27) 브랜치 전체 최종 독립 리뷰 반영: Critical 1·Important 9 고침, 회귀 시험 페이지 3개(keyboard-frames·layouts·skip-text) 추가. 미룬 Minor 13건은 원장 `Final: minor (deferred)` 줄
2. (끝남, 11/27) 자기 점검에서 찾은 'PDF로 인쇄' 새 창 안내를 'PDF로 인쇄(새 창)'으로 고쳤다. 남은 자기 점검은 AI 판정(3번 시연 때)
3. Claude Code 시연(수빈과): `claude mcp add semantic-a11y -- node <레포 절대경로>/packages/cli/dist/cli.js mcp` 뒤 "localhost:5173/playground 접근성 검사해 줘". 자기 점검의 AI 판정도 이때 한다. 시연 내용을 세션 기록에
4. 키보드만으로·VoiceOver로 랜딩 → 플레이그라운드 점검 → 결과 목록 → 내보내기 한 번(수빈과)
5. npm 배포: 이름 `semantic-a11y`는 기존 `semantica11y`와 비슷하다고 npm이 막아서(12/2) `@dalre/semantic-a11y`로 올린다. 수빈이 `npm login` 뒤 `cd packages/cli && npm publish`(publishConfig로 공개). 빈 폴더에서 `npx @dalre/semantic-a11y --help`
6. 나눠서 커밋(승인 뒤): core 이동 / 두 단계 분리 / 리포트 일반화 / CLI 기본 / 크롤 / 키보드 / AI 묶음 / MCP / 자기 점검 수정. 설계·계획 문서는 커밋하지 않는다(수빈 11/27) → main에 합쳐 배포(Vercel이 apps/web 밖 packages/core를 빌드에 넣는지 첫 배포에서 확인)
7. PPT(`docs/local/final-ppt.md`)에 결과 숫자·시연 반영 → 슬라이드
8. 랜딩 리디자인: 레퍼런스 3~5장 받기 → 시안 2~3개 → 확정 뒤 구현. 후원 링크(받을 계정 미정)
9. 발표 뒤: 크롬 확장(같은 키보드 분석을 chrome.debugger로), 팝업 열고 닫기 검사, brew

## 4. 함정 메모

- pnpm 12는 설치 스크립트가 있는 패키지(esbuild 등)를 기본으로 막는다(ERR_PNPM_IGNORED_BUILDS). 허용하려면 `pnpm-workspace.yaml`(전역)을 고쳐야 해서 CLI 번들러는 rolldown으로 했다
- 루트 package.json과 CLI 패키지 이름이 둘 다 `semantic-a11y`라서 `pnpm --filter semantic-a11y`는 둘 다 잡는다. 경로 필터(`--filter ./packages/cli`)를 쓴다
- MCP 모드에서 stdout은 JSON-RPC 통로다. 그 경로의 코드는 stdout에 쓰지 않는다(터미널 요약은 run-check에서만)
- MCP SDK v2는 `zod/v4`로 스키마를 읽는다. 빌드 external을 `/^zod(\/|$)/`로 둬서 zod가 두 벌 묶이지 않게 한다
- CLI 타입 검사가 core의 `prompt.ts`를 따라가면 `rubric.md?raw`를 만난다. `packages/cli/src/raw-modules.d.ts`가 선언을 맡는다
- Chrome은 `outline: none`이어도 계산값 두께를 3px로 돌려주고, 전역 `:focus-visible`의 `outline-offset`은 남는다. 초점 표시 비교에서 outline이 none이면 두께·offset을 보지 않는다
- CSS 선택자 `title`은 인라인 SVG의 `<title>`에도 걸린다. 문서 제목 후보는 `head > title`만, 선택자는 겹치면 `head > title`
- `execFileSync`로 CLI를 돌리면 같은 프로세스의 시험 서버가 응답하지 못해 `networkidle` 대기가 끝나지 않는다(시험 스크립트는 비동기 실행)
- eslint-plugin-react-hooks v7은 effect 안의 바로 setState를 경고한다. `useQuery`를 끌 때는 `skipToken`
- axe-core는 `exports` 필드가 없어 `axe-core/axe.min.js?raw`를 그대로 import한다. axe 한국어 로케일에 없는 규칙은 근거가 영어
- 미리보기 iframe은 스크립트가 막혀 인라인 핸들러를 `data-sa11y-on*`로 바꿔 넣는다. 크기 0인 요소(`title`)는 오버레이를 건너뛴다
- DOMPurify 3.4는 `<title>`을 기본으로 지우고, `SAFE_FOR_XML`이 "<영문자"가 든 `<style>`을 지운다
- Anthropic 구조화 출력은 `output_config.format`(베타 헤더 불필요), 스키마에 `minimum`·`maximum` 불가, null 합집합 수 상한. 브라우저 호출은 `anthropic-dangerous-direct-browser-access: true` 헤더가 있어야 CORS가 열린다
- 제공자는 SVG 이미지를 받지 않아 캔버스로 PNG로 다시 그린다. 다른 출처 이미지는 캔버스가 막혀, CLI는 화면 캡처로 채운다
- 제공자·브라우저 확인은 과금 없이: 웹은 Playwright `page.route` 가짜 응답, CLI는 `ANTHROPIC_BASE_URL`로 가짜 서버(시험 스크립트는 scratchpad에 두고 커밋하지 않음)
- 전역 파일(설정, 라우터, 레이아웃, 전역 스타일, 의존성)은 고치기 전에 수빈에게 묻는다
