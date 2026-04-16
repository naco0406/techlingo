Run the full validation pipeline before committing. Execute each step in order, stop on first failure, and report exactly what to fix.

## Steps

### 1. TypeScript type check
Run `npm run typecheck`.

If it fails:
- List every error with file path, line number, and the error message
- For each error, explain what's wrong and show the fix
- Do NOT proceed to step 2 until this passes

### 2. ESLint
Run `npm run lint`.

If it fails:
- List every error (ignore warnings) with file path, line number, and rule name
- For auto-fixable errors, run `npm run lint:fix` and report what was fixed
- For non-auto-fixable errors, explain what's wrong and show the fix
- Do NOT proceed to step 3 until this passes

### 3. Tests
Run `npm run test:run`.

If it fails:
- List every failing test with the test name and assertion that failed
- Show the expected vs. received values
- Explain what likely caused the failure and suggest a fix

## Output

If all 3 steps pass, output:

```
All checks passed. Ready to commit.
  typecheck  ✓
  lint       ✓
  test       ✓
```

If any step fails, output which step failed, the specific errors, and the fixes needed. Do not continue past a failing step.
