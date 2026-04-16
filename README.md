# Techlingo

Vite + React 18 + TypeScript SPA deployed on Cloudflare Pages.

## Getting started

```bash
npm install
npm run dev          # http://localhost:5173
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check + production build → `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run test` | Vitest (watch) |
| `npm run test:run` | Vitest (single pass) |
| `npm run test:coverage` | Vitest + V8 coverage |
| `npm run validate` | typecheck → lint → test (all-in-one gate) |

## Deploy pipeline

```
PR opened/updated          push to main
       │                        │
       ▼                        ▼
   GitHub Actions           GitHub Actions
   (validate)               (validate)
       │                        │
       ▼                        ▼
   Cloudflare Pages         Cloudflare Pages
   (preview URL)            (production deploy)
```

- **GitHub Actions** (`.github/workflows/ci.yml`) — `typecheck`, `lint`, `test:run` on every push and PR.
- **Cloudflare Pages** (Git integration) — auto-builds and deploys on push. PRs get a preview URL automatically.

### Cloudflare Pages setup

1. Cloudflare dashboard → Pages → Create a project → Connect to Git
2. Select this repository
3. Build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: `22`
