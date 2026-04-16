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
