---
name: login-testing-setup
description: Complete test infrastructure for Login screen (Vitest + Playwright)
metadata:
  type: project
---

## Test Infrastructure for Login Screen

**Setup completed:** 2026-07-02

### Dependencies Installed
- **Unit:** Vitest 4.1.9, @testing-library/react 16.3.2, jsdom, @testing-library/jest-dom, @vitejs/plugin-react
- **E2E:** @playwright/test 1.61.1
- **Coverage:** @vitest/coverage-v8

### Configuration Files
1. `vitest.config.ts` — Vitest with jsdom, setup files, coverage enabled
2. `vitest.setup.ts` — Jest-DOM matchers, React 19 JSX setup, Image mock
3. `playwright.config.ts` — Chromium headless, baseURL http://localhost:3000, webServer auto-start

### NPM Scripts
```json
"test": "vitest",
"test:ui": "vitest --ui",
"test:coverage": "vitest --coverage",
"test:e2e": "playwright test",
"test:all": "npm run test && npm run test:e2e"
```

### Environment
- Node 22.23.1 required for @supabase/supabase-js
- Local Supabase running at http://127.0.0.1:54321
- Next dev server runs on http://localhost:3000

### Test Organization
```
Unit tests: **/__tests__/*.test.ts(x) files
E2E tests:  e2e/*.spec.ts files
Coverage:   reports/coverage/ (HTML)
```

### Key Configuration Details
- **Environment:** jsdom (better for React 19)
- **JSX Import Source:** react (not jsx-runtime, avoids multi-React issue)
- **Globals:** Vitest globals enabled (describe, it, expect)
- **Coverage:** v8 provider, HTML reporter
