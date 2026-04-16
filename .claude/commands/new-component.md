Create a new reusable component named `$ARGUMENTS` following the project conventions in CLAUDE.md.

## Steps

1. Determine the kebab-case filename and PascalCase component name from the argument.
   - Example: `search-bar` → file `search-bar.tsx`, component `SearchBar`

2. Create `src/components/$filename.tsx` with this structure:
   - Import `React` and `cn` from `@/lib/utils`
   - Import `cva` and `VariantProps` from `class-variance-authority` if variants are needed
   - Define a `$ComponentNameProps` interface with explicit types (extend `React.HTMLAttributes<HTMLDivElement>` or appropriate element)
   - Do NOT use boolean props — use union types or composition pattern instead
   - Use `React.forwardRef` for the component
   - Use `cn()` for className merging
   - Use **named export** only (no default export)
   - Use only Tailwind classes, no inline styles
   - Colors and spacing must use design tokens (CSS variables via Tailwind)

3. Create `src/components/$filename.test.tsx` co-located next to the source:
   - Import `render` and `screen` from `@testing-library/react`
   - Write a basic render test that verifies the component mounts without errors
   - Write a test that verifies custom className is forwarded via `cn()`
   - Use `describe` / `it` blocks

4. Run `npm run typecheck` and `npm run test:run` to verify both files compile and tests pass.

5. Show the user the final file paths and a usage example.
