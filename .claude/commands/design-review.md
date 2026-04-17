Review the current working changes as a senior product designer + senior frontend developer. Analyze the component or page specified by `$ARGUMENTS` (or all changed files if no argument given).

## Process

1. Read all changed files (`git diff` for modified, check untracked files)
2. Run through every checklist item below
3. For each failing item: fix the code immediately
4. After all fixes: re-run the checklist to verify
5. Only report "complete" when every item passes

## Checklist

### Design quality
- [ ] **8px grid**: all spacing/sizing values are multiples of 4px (4, 8, 12, 16, 24, 32, 48, 64). No arbitrary pixel values outside this scale.
- [ ] **Typography hierarchy**: at least 3 levels of type scale are visually distinct. body >= 16px. line-height: body >= 1.5, headings <= 1.2.
- [ ] **Forbidden fonts**: no Inter, Roboto, Arial, or system-ui in any Tailwind class or CSS.
- [ ] **Color contrast**: text on backgrounds meets WCAG AA (4.5:1 normal, 3:1 large). No color-only information encoding.
- [ ] **Depth**: no flat colored button on flat colored background without shadow, border, or gradient for depth.
- [ ] **Hover/active states**: every clickable/tappable element has hover and active visual feedback.
- [ ] **Transitions**: state changes use 150–300ms ease-out transitions. No instant jumps, no slow animations.
- [ ] **Loading states**: skeleton UI used for async content. No standalone spinners.
- [ ] **Error states**: errors shown inline with recovery action. No silent failures.
- [ ] **Touch targets**: all interactive elements >= 44×44px on mobile.
- [ ] **Safe area**: bottom navigation respects safe-area-inset-bottom.
- [ ] **Scroll UX**: scrollable areas use smooth momentum scroll, scrollbar hidden on mobile.
- [ ] **Form inputs**: font-size >= 16px (prevents iOS auto-zoom).

### Code quality
- [ ] **No `any`**: zero uses of `any` type. Use `unknown` or explicit types.
- [ ] **No boolean props**: use variant unions or composition pattern instead.
- [ ] **Props interface**: every component has an explicit named Props type/interface.
- [ ] **Component size**: no single component file exceeds 100 lines. Split if needed.
- [ ] **No inline handlers**: event handlers extracted to named functions or useCallback.
- [ ] **Stable keys**: list rendering uses stable unique keys, never array index.
- [ ] **No unnecessary useEffect**: derived state uses useMemo, not useEffect+setState.

### Accessibility
- [ ] **img alt**: every `<img>` has `alt` (decorative: `alt=""`).
- [ ] **Button labels**: every `<button>` has visible text or `aria-label`.
- [ ] **Focus visible**: all interactive elements have `focus-visible` outline/ring styles.
- [ ] **Semantic HTML**: proper use of `<main>`, `<nav>`, `<section>`, `<h1>`–`<h6>`.

### Validation
- [ ] **Test file exists**: every new component has a co-located `.test.tsx`.
- [ ] **`npm run validate` passes**: typecheck + lint + test all green.

## Output format

```
Design Review — [scope]

[x] 8px grid
[x] Typography hierarchy
[ ] Hover/active states — Button in quiz-card.tsx:23 missing hover state
    → Fixed: added hover:brightness-105 active:scale-[0.98]
...

Result: X/Y passed → [PASS | FAIL — fixing...]
```

If any item fails, fix it, then re-run this entire checklist. Repeat until all items pass. Only then report the work as complete.
