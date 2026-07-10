---
name: login-test-patterns
description: Test patterns and best practices used in Login screen test suite
metadata:
  type: project
---

## Test Patterns & Best Practices

### Component Testing (React + jsdom)
- Use `render()` from @testing-library/react
- Query by role/text, not CSS classes (accessibility-first)
- Use `userEvent.setup()` for async interactions (better than fireEvent)
- Mock server actions with `vi.fn(async () => {})`
- Always cleanup: `afterEach(() => cleanup())`
- jsdom > happy-dom for React 19 compatibility

### Server Action Testing
- Mock next/headers, next/cache, next/navigation
- Test mocked Supabase client responses
- Verify URL encoding/decoding for error params
- Ensure redirects to correct paths with search params

### i18n Testing
- Test locale validation (isLocale) thoroughly
- Verify dictionary loading async behavior
- Test fallback to default locale
- Check that all required fields present in each locale

### E2E Testing (Playwright)
- Use page.locator() with accessible selectors (role, text)
- Avoid flaky CSS class matchers; prefer data attributes or semantic selectors
- Wait for elements with timeout, not fixed sleeps
- Test responsive behavior with setViewportSize()
- Check both positive (element present) and negative (element absent) cases
- Expect exact URLs with waitFor() for redirects

### Error Testing
- Test with exact spec error messages
- Verify error messages are user-facing, not stack traces
- Test open-redirect guards with various payloads
- Validate that errors don't crash the app

### Mocking Strategies
- Mock next/image to return HTML img element
- Mock server actions to control return values
- Never mock the actual component being tested
- Use `vi.fn()` with return values, not implementations

### Async State (React 18+)
- Use `await waitFor()` for state transitions
- Set longer timeouts (2000ms) for useTransition completion
- userEvent automatically waits for state updates
- Test that UI reflects state changes eventually

### Coverage Goals
- **Login components:** 80%+ (achieved 80+%)
- **i18n:** 100% on validation, ~75% on async load
- **Server actions:** 100% on error paths, redirect logic
- Focus on behavior, not line coverage
- Edge cases matter more than happy paths
