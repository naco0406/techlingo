Create a new page route named `$ARGUMENTS` following the project conventions in CLAUDE.md.

## Steps

1. Determine the kebab-case filename and PascalCase component name from the argument.
   - Example: `settings` → file `settings.tsx`, component `SettingsPage`
   - Nested routes: `dashboard/analytics` → file `dashboard/analytics.tsx`

2. Create `src/pages/$filename.tsx` with this structure:
   - **default export** (required for vite-plugin-pages file-based routing)
   - Import `useEffect` from React for document title
   - Set `document.title` in a `useEffect` for basic SEO
   - Include a Suspense-friendly loading state using a local `loading` state pattern or React Suspense boundary
   - Include error handling with a try/catch or error boundary pattern
   - Use only Tailwind classes, no inline styles
   - Use semantic HTML (`<main>`, `<section>`, `<h1>`, etc.)
   - Structure:
     ```
     function PageNamePage() {
       // document.title via useEffect
       // loading/error state
       // return JSX with semantic HTML
     }
     export default PageNamePage;
     ```

3. Create `src/pages/$filename.test.tsx` co-located next to the source:
   - Import the page component (default import)
   - Wrap in `MemoryRouter` from `react-router-dom` for any Link/route usage
   - Test that the page renders without errors
   - Test that the document title is set correctly

4. Run `npm run typecheck` and `npm run test:run` to verify.

5. Show the user:
   - File paths created
   - What URL this page maps to (e.g., `src/pages/settings.tsx` → `/settings`)
   - A note that the route is auto-registered by vite-plugin-pages
