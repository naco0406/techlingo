Review the current UI as a senior product designer. Analyze the component or page specified by `$ARGUMENTS` (or all components/pages if no argument given).

## Review checklist

### 1. Accessibility (a11y)
- Check all interactive elements have appropriate ARIA attributes (`aria-label`, `role`, `aria-describedby`)
- Verify buttons and links have discernible text (no icon-only buttons without `aria-label`)
- Check form inputs have associated `<label>` elements or `aria-label`
- Verify focus management: `focus-visible` styles exist, tab order is logical
- Check color contrast: ensure text/background combinations meet WCAG AA (4.5:1 for normal text, 3:1 for large text)
- Verify keyboard navigation works for all interactive elements (no mouse-only interactions)
- Check images have meaningful `alt` text

### 2. Responsive design
- Check for mobile-first approach: base styles should be mobile, then `sm:`, `md:`, `lg:` breakpoints
- Verify no fixed widths that would break on small screens (look for `w-[px]` without responsive alternatives)
- Check text sizes are readable on mobile (minimum 16px base)
- Verify touch targets are at least 44x44px on mobile
- Check for horizontal overflow issues (`overflow-x-hidden` where needed)

### 3. Tailwind class consistency
- Verify spacing follows a consistent scale (e.g., don't mix `gap-3` and `gap-[13px]`)
- Check for arbitrary values `[...]` that could use design tokens instead
- Verify color usage only uses CSS variable tokens (`text-primary`, `bg-muted`, etc.), no hex/rgb literals
- Check for duplicate or conflicting classes
- Verify `cn()` from `@/lib/utils` is used for conditional class merging

### 4. Component quality
- Check components follow shadcn/ui patterns (cva, forwardRef, cn)
- Verify no boolean props — should use composition pattern
- Check all props have explicit TypeScript types
- Verify proper use of semantic HTML elements

## Output format

For each issue found, report:
- **File and line**: exact location
- **Severity**: critical / warning / suggestion
- **Issue**: what's wrong
- **Fix**: specific code change to resolve it

End with a summary count: X critical, Y warnings, Z suggestions.
