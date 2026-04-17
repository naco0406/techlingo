# Techlingo

CS 직군별 지식을 듀오링고 스타일로 학습하는 웹앱.
모바일 UI 우선 (max-width: 390px 기준, iPhone 15 Pro). Vite + React 18 + TypeScript (strict). Tailwind CSS v4, shadcn/ui, React Router v7 file-based routing (`vite-plugin-pages`). Cloudflare Pages 배포.

## 학습 카테고리

- **Basic CS** — 자료구조, 알고리즘, 운영체제, 네트워크
- **Frontend** — HTML/CSS, JavaScript, React, 브라우저 동작
- **Backend** — API 설계, 데이터베이스, 인증, 서버
- **Infra** — 클라우드, CI/CD, 컨테이너, 모니터링

## UX 원칙 (듀오링고 벤치마킹)

- 세션 5~10분 이내 완료. 한 문제씩 풀스크린으로 집중.
- 매 문제 즉각적 피드백 — 정답/오답 애니메이션 + 사운드 큐.
- 게이미피케이션 필수 — 스트릭, XP, 레벨, 리그.
- 진행률 항상 시각적으로 표시 (프로그레스 바, 완료 체크).
- 화면 전환은 부드럽고 경쾌하게 (slide, fade 트랜지션).

## 디자인 방향

- 모바일 네이티브 앱 느낌 (웹이지만 앱처럼).
- 밝고 에너제틱한 컬러 팔레트 (듀오링고 참고).
- 큰 터치 타겟 (최소 44px).
- 바텀 네비게이션 바. 카드 기반 레이아웃.
- 390px 기준 설계, `sm:` 이상은 센터 정렬 + max-width 제한.

## 디자인 작업 프로세스

새로운 UI 생성이나 큰 범위의 디자인 작업 시 반드시 아래 프로세스를 따른다.

1. **레퍼런스 리서치**: WebSearch로 유사 상용 서비스(Duolingo, Quizlet 등) UI 패턴 검색 + Dribbble/Behance/Pinterest에서 디자인 레퍼런스 검색. 발견한 패턴을 구체적으로 인용하며 디자인 방향 제안.
2. **디자인 시스템 우선**: 기존 컴포넌트로 해결 가능한지 먼저 확인. 불가능하면 `src/components/ui/`에 shadcn 패턴으로 새 컴포넌트를 추가한 뒤, 그 컴포넌트를 페이지에서 사용. 페이지에 직접 스타일 하드코딩 금지.
3. **구현 후 검증**: `npm run qa` 실행 + 스크린샷 직접 확인.

세세한 수정(버그 픽스, 미세 조정)에는 리서치 불필요.

## Quality Standard

이 프로젝트의 모든 작업은 아래 두 기준을 동시에 만족해야 한다. 기준 미달 시 작업을 완료로 간주하지 않는다.

### 시니어 프로덕트 디자이너 기준

**레이아웃 & 스페이싱**
- 8px 그리드 시스템 엄수 (4, 8, 12, 16, 24, 32, 48, 64px)
- 컴포넌트 내부 padding은 최소 12px 이상
- 섹션 간 spacing은 최소 24px 이상

**타이포그래피**
- 위계가 명확한 3단계 이상의 타입 스케일 유지
- body text 최소 16px (iOS 자동 줌 방지)
- line-height: 본문 1.5 이상, 제목 1.2 이하
- Inter, Roboto, Arial, system-ui 사용 금지

**컬러**
- 접근성 대비 비율: 일반 텍스트 4.5:1 이상, 대형 텍스트 3:1 이상
- 컬러만으로 정보 전달 금지 (아이콘 또는 텍스트 병행)
- 단색 배경에 단순 컬러 버튼 조합 금지 → 깊이감 필수

**인터랙션**
- 모든 클릭/탭 요소: hover + active 상태 필수
- 상태 전환 transition: 150~300ms, ease-out
- 로딩 상태: 스켈레톤 UI (spinner 단독 사용 금지)
- 에러 상태: 인라인 표시 + 복구 액션 제공

**모바일 UX (Techlingo 필수)**
- 터치 타겟 최소 44×44px
- 바텀 네비게이션: safe-area-inset-bottom 대응
- 스크롤 가능 영역: 스크롤바 숨김, 부드러운 관성 스크롤
- 폼 인풋: 16px 이상 (iOS 자동 줌 방지)

### 시니어 프론트엔드 개발자 기준

**TypeScript**
- any 타입 사용 금지 (unknown 또는 명시적 타입 사용)
- 모든 props에 명시적 인터페이스 정의
- 유틸리티 타입 활용 (Partial, Pick, Omit, Record 등)
- as 타입 단언 사용 시 주석으로 이유 명시

**컴포넌트 설계**
- 단일 책임 원칙: 하나의 컴포넌트는 하나의 역할
- 100줄 초과 컴포넌트는 분리 검토
- boolean prop 금지 → variant 또는 composition 패턴
- children prop 과잉 사용 금지 → 명시적 slot 패턴

**성능**
- 불필요한 useEffect 금지 (파생 상태는 useMemo)
- 이벤트 핸들러를 JSX에 인라인 정의 금지 (컴포넌트 외부 또는 useCallback)
- 리스트 렌더링: 항상 stable key 사용 (index 금지)

**접근성 (필수)**
- 모든 img: alt 속성 (장식용은 alt="")
- 모든 button: 텍스트 또는 aria-label
- 인터랙티브 요소: focus-visible 스타일 필수
- 색상 대비 미달 시 빌드 실패 처리

**테스트**
- 새 컴포넌트 작성 시 테스트 파일 동시 작성
- 유저 행동 기준으로 테스트 작성 (구현 세부사항 테스트 금지)
- 커버리지 70% 미만 시 PR 불가

## Commands

- `npm run dev` — dev server (port 5173)
- `npm run build` — typecheck + production build
- `npm run typecheck` — `tsc -b --noEmit`
- `npm run test` — vitest watch / `npm run test:run` for single pass
- `npm run lint` — eslint / `npm run lint:fix` to autofix
- `npm run format` — prettier write / `npm run format:check` to verify
- `npm run validate` — typecheck + lint + test (CI gate)
- `npm run qa` — Playwright visual QA (screenshots + layout + a11y + nav)
- Deploy: push to `main` → Cloudflare Pages Git integration auto-deploys

## Visual QA (Mandatory)

**UI 변경 후 반드시 `npm run qa` 실행.** Playwright가 iPhone 15 Pro 뷰포트(390x844)에서 실제 렌더링을 검증한다.

검증 항목: 모든 라우트 스크린샷(`e2e/screenshots/`), 레이아웃 구조(TopBar/BottomNav), 폰트 로딩(Sora/Plus Jakarta Sans), 터치 타겟(44px 이상), 디자인 토큰 적용, 내비게이션 플로우, 가로 오버플로우.

스크린샷은 직접 열어 시각적으로 확인한 뒤 작업을 완료해야 한다.

## Architecture

- `src/pages/` — file-based routes. `index.tsx` → `/`, `about.tsx` → `/about`. **default export only here.**
- `src/components/` — reusable UI. `src/components/ui/` is shadcn-managed.
- `src/hooks/` — custom React hooks.
- `src/lib/` — utilities, API clients. `cn()` lives in `lib/utils.ts`.
- `src/types/` — shared TypeScript types.
- `src/assets/` — static files (images, fonts).
- Path alias: `@/` → `src/`.

## Coding Rules

- **Named exports only.** No default exports except page components in `src/pages/`.
- TypeScript strict mode. No `any`, no `@ts-ignore`. Explicit return types on exported functions.
- Functional components + hooks only. No class components.
- **No boolean props.** Use composition pattern (children, render props, compound components).
- All component props must have an explicit type or interface (not inline).
- **Tailwind classes only.** No inline `style={}`. Colors and spacing must use design tokens.
- Use `cn()` from `@/lib/utils` to merge classes conditionally.
- **No side effects in render.** Functions that mutate stores (addXp, completeLesson, etc.) must be called in useEffect or event handlers, never inline during render. Use a ref guard for one-time effects.

## Design System

- Use shadcn/ui components first (`npx shadcn@latest add <name>`). Don't rebuild what exists.
- Custom components follow shadcn patterns: `cva` for variants, `forwardRef`, `cn()` for className merging.
- Colors via CSS variables (`--primary`, `--muted`, etc.) through Tailwind theme tokens. No hex/rgb literals.

## Naming

- Files: `kebab-case.tsx` for components, `kebab-case.ts` for utils/hooks.
- Components: `PascalCase`. Hooks: `useCamelCase`. Types/interfaces: `PascalCase`.
- Test files: co-located next to source, `*.test.tsx` / `*.test.ts`.

## Commits

Conventional Commits: `type(scope): description`

Types: `feat`, `fix`, `refactor`, `test`, `chore`, `docs`, `style`, `perf`.
Scope = affected area (e.g., `auth`, `ui`, `router`). Keep subject under 72 chars, imperative mood.

## Steering Loop

작업 중 아래 실수가 발생하면:
1. 즉시 작업을 멈추고
2. 이 CLAUDE.md에 해당 실수를 방지하는 규칙을 추가하고
3. 이미 작성한 코드에서 같은 패턴을 검색해 전부 수정하고
4. 그 다음 작업을 재개한다

이 규칙은 대화가 끝나도 하네스에 영구적으로 남는다.
