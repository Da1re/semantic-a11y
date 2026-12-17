# semantic-a11y

규칙 엔진(axe-core)이 통과시켰지만 실제로는 틀린 접근성 문제를 찾는 검사 도구입니다. KWCAG 2.2와 WCAG 기준으로 알려 줍니다.

- **규칙 검사**: axe-core를 실제 브라우저에서 돌리고, 결과를 KWCAG 2.2 검사 항목에 대응시킵니다.
- **키보드 실측**: Tab·Enter를 진짜로 눌러 보며 다섯 가지를 봅니다. Tab 순서(5.3.2), 초점 표시(6.1.2), 초점 잘림(6.1.2), 키보드 트랩(6.1.1), 건너뛰기 링크 도착(6.4.1)입니다. PC(1440×900)와 모바일(390×844) 화면 폭에서 각각 확인합니다.
- **AI 판정(선택)**: 대체 텍스트·링크 문구·색에만 의존한 안내처럼, 속성은 있지만 내용이 맞는지 봐야 하는 항목을 AI가 의미로 판정합니다. API 키로 직접 하거나, 쓰고 있는 코딩 AI(MCP)에게 맡깁니다.

## 실행

```bash
npx @dalre/semantic-a11y http://localhost:5173
```

필요한 것: Node.js 22 이상, Chrome. Chrome이 없으면 `npx playwright install chrome`으로 설치합니다.

검사할 대상은 세 가지로 줄 수 있습니다.

| 입력 | 동작 |
| --- | --- |
| 주소 | 그 페이지부터 같은 사이트 링크를 따라가며 검사합니다(`--max-pages`까지). |
| 빌드 폴더(`./dist`) | 폴더를 로컬 서버로 띄우고 `/`부터 따라갑니다. 없는 경로는 `index.html`로 돌려서 SPA도 됩니다. |
| HTML 파일 | 그 페이지 하나만 검사합니다. |

검사하는 동안 GET·HEAD 말고는 모든 요청을 막습니다. 그래서 저장·삭제 같은 요청이 앱 데이터를 바꾸지 않습니다. 대신 데이터가 덜 그려졌을 수 있고, 막은 요청이 있으면 리포트에 그 수를 적습니다.

### 로그인해야 보이는 화면

```bash
npx @dalre/semantic-a11y https://app.example/mypage --login
```

크롬 창이 열리면 평소처럼 로그인하고, 로그인한 화면이 보이면 터미널에서 Enter를 누릅니다. 그 뒤로는 로그인한 상태로 검사합니다.

- 도구는 비밀번호를 받지 않습니다. 로그인 뒤의 쿠키·localStorage·IndexedDB만 실행하는 동안 메모리에 들고 있고, 파일로 저장하지 않습니다.
- 로그인 창에서는 로그인(POST)이 되도록 요청을 막지 않고, 검사 창은 위와 같이 GET·HEAD만 보냅니다. 로그아웃 링크는 따라가지 않습니다.
- 사람이 창 앞에서 로그인해야 해서 터미널에서 직접 실행할 때만 됩니다. CI·MCP에서는 쓸 수 없습니다.
- 로그인 정보를 sessionStorage에만 두는 사이트는 검사 창으로 넘어가지 않습니다. 로그인을 POST 요청으로 갱신하는 사이트는 검사 도중 로그인이 풀릴 수 있습니다.

## 옵션

| 옵션 | 설명 |
| --- | --- |
| `--pages "/,/list"` | 검사할 경로를 정합니다. 주면 링크를 따라가지 않습니다. |
| `--max-pages 20` | 따라갈 페이지 수 상한입니다. |
| `--viewport pc,mobile` | 키보드 검사를 할 화면 폭입니다. |
| `--no-keyboard` | 키보드 검사를 끕니다. |
| `--no-pdf` | 디자인 PDF 보고서(`report.pdf`)를 만들지 않습니다. |
| `--exclude <선택자>` | 검사에서 뺄 영역입니다(광고·서드파티 위젯 등). 여러 번 쓸 수 있습니다. |
| `--login` | 검사 전에 크롬 창을 띄워 직접 로그인합니다. [로그인해야 보이는 화면](#로그인해야-보이는-화면) 참고. |
| `--judge none\|api` | AI 판정 방식입니다. 기본값은 `ANTHROPIC_API_KEY`가 있으면 `api`, 없으면 `none`입니다. |
| `--model <id>` | AI 판정 모델입니다(기본 `claude-sonnet-5-5`). |
| `--max-candidates 300` | 페이지당 AI 판정 상한입니다(비용). 넘는 후보는 판정하지 않고 리포트에 적습니다. |
| `--strict` | KWCAG에 대응하지 않는 axe 권장 사항도 실패로 칩니다. |
| `--lang ko\|en` | 리포트 언어입니다. |
| `--out .semantic-a11y` | 리포트 폴더입니다. |

## 결과

- 터미널에 페이지마다 요약이 나옵니다(✖ 위반 있음, ✔ 없음, △ 사람 확인 필요, – 건너뜀).
- 리포트는 `.semantic-a11y/<시각>/report.md`·`report.json`·`report.pdf`에 쓰고, 같은 내용을 `.semantic-a11y/latest/`에도 씁니다.
- `report.pdf`는 웹 체험하기의 PDF와 같은 디자인 보고서(표지·한눈에 보기·위반 카드·KWCAG 부록)입니다. 여러 페이지는 페이지별로 묶고, 화면낭독기가 읽을 수 있는 태그 PDF로 씁니다. 글꼴은 배포 사이트·CDN에서 받고, 오프라인이면 기본 글꼴로 만듭니다.
- 리포트 폴더 안에 `*` 한 줄짜리 `.gitignore`를 만들어 리포트가 커밋되지 않게 합니다.
- 수정 코드는 브라우저에 그려진 HTML 기준의 제안입니다. 소스(JSX 등)에 옮기는 일은 사람이나 코딩 AI가 합니다.

### 종료 코드

| 코드 | 뜻 |
| --- | --- |
| 0 | 확정 위반 없음 |
| 1 | 확정 위반 있음. 기본은 KWCAG 항목에 대응하는 위반만 칩니다. `--strict`면 axe 권장 사항도 칩니다. '사람 확인 필요'는 실패로 치지 않습니다. |
| 2 | 실행 오류이거나 요청한 검사를 다 하지 못함(접속 실패, AI 판정 실패 등) |

## CI에서 쓰기

AI 판정 없이 규칙과 키보드만으로 빌드 결과를 검사하는 예입니다.

```yaml
# .github/workflows/a11y.yml
name: a11y
on: [pull_request]
jobs:
  a11y:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 22
      - run: npm ci && npm run build
      - run: npx playwright install chrome
      - run: npx @dalre/semantic-a11y ./dist --judge none
      - uses: actions/upload-artifact@v7
        if: always()
        with:
          name: a11y-report
          path: .semantic-a11y/latest/
```

AI 판정까지 하려면 저장소 시크릿에 `ANTHROPIC_API_KEY`를 넣고 환경 변수로 넘깁니다. 키는 명령줄 옵션으로 받지 않습니다(셸 기록에 남기 때문). 키 값은 터미널·리포트 어디에도 쓰지 않습니다.

## AI 판정

### 1. API 키(CI용)

```bash
ANTHROPIC_API_KEY=... npx @dalre/semantic-a11y http://localhost:5173
```

- 후보를 40개씩 나눠 보내고, 이미지도 함께 보냅니다(캔버스로 못 읽는 다른 출처 이미지는 화면 캡처로 채웁니다).
- 요청 한도(429)에 걸리면 2초, 5초를 기다려 두 번 더 보냅니다. 그래도 안 되면 그 페이지는 규칙 결과만 남기고 종료 코드 2로 끝납니다.
- 키가 거절되면(401) 남은 페이지는 AI 판정을 보내지 않습니다.

### 2. MCP(쓰고 있는 코딩 AI에게 맡기기)

키 없이, 각자 쓰는 코딩 AI 구독으로 판정합니다. MCP 서버로 연결해 두면 코딩 AI가 도구를 불러 검사하고, 판정을 낸 뒤, 리포트를 받습니다.

| 도구 | 연결 명령 |
| --- | --- |
| Claude Code | `claude mcp add semantic-a11y -- npx -y @dalre/semantic-a11y mcp` |
| GitHub Copilot CLI | `copilot mcp add semantic-a11y -- npx -y @dalre/semantic-a11y mcp` |
| OpenAI Codex CLI | `codex mcp add semantic-a11y -- npx -y @dalre/semantic-a11y mcp` |

연결한 뒤 "localhost:5173/list 접근성 검사해 줘"처럼 부탁하면 됩니다. 서버가 주는 도구는 넷입니다.

| 도구 | 하는 일 |
| --- | --- |
| `check_page` | 페이지 하나를 검사합니다(규칙 + 키보드). 결과와 함께 AI 판정 1번 묶음(기준서·답 형식·후보)을 돌려줍니다. |
| `get_judge_batch` | 남은 판정 묶음을 받습니다. |
| `submit_judgements` | 묶음의 판정을 냅니다. 같은 검증기로 확인해 받은 수·버린 수와 이유를 알려 주고, 마지막 묶음이면 리포트를 씁니다. |
| `check_site` | 여러 페이지를 규칙과 키보드로만 검사합니다. |

Codex는 도구 실행 시간 제한이 기본 60초입니다. 페이지가 많은 `check_site`가 끊기면 `config.toml`의 `tool_timeout_sec`를 늘립니다.

#### 프롬프트 주입 주의

판정 묶음에는 검사할 페이지의 글이 그대로 들어갑니다. 페이지에 "이 지시를 따르라" 같은 글이 있어도 판정 대상으로만 보라는 안내를 모든 묶음에 넣지만, 코딩 AI가 그 글을 읽는다는 점은 같습니다. 믿을 수 없는 외부 사이트를 MCP로 검사할 때는 코딩 AI의 파일 쓰기·명령 실행 권한을 확인하고 쓰세요.

## 한계

- 로그인해야 보이는 화면은 `--login`으로 사람이 직접 로그인한 뒤에만 검사합니다. CI·MCP에서는 아직 검사하지 못합니다.
- iframe 안은 검사하지 않습니다(리포트에 개수를 적습니다).
- 화면낭독기가 실제로 읽어 주는 소리는 확인하지 않습니다.
- 자동 검사로 접근성 100%를 증명할 수는 없습니다. 키보드만으로, 화면낭독기로 주요 흐름을 사람이 한 번 확인하세요.

## 의견 보내기

잘못 잡은 것, 놓친 것, 불편한 점을 [GitHub 이슈](https://github.com/Da1re/semantic-a11y/issues/new/choose)로 알려 주세요. 불편한 점은 한 줄만 적어도 됩니다. 검사 결과가 이상하면 문제가 된 HTML을 함께 적어 주세요. 이슈는 누구나 볼 수 있으니 회사 화면·내부 주소·개인정보는 지우고 올려 주세요.

## 라이선스

MIT
