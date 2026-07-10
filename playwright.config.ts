import { defineConfig, devices } from '@playwright/test';

// Load .env.local into process.env so specs (e.g. the auth helper) can read
// NEXT_PUBLIC_SUPABASE_* without any hardcoded keys. Node 22 built-in; the
// dev server started below loads it independently.
try {
  process.loadEnvFile('.env.local');
} catch {
  // .env.local absent (e.g. CI provides env directly) — ignore.
}

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
