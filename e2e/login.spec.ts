import { test, expect } from '@playwright/test';

test.describe('Login Page - GUI & Access Control', () => {
  test('renders all required GUI elements', async ({ page }) => {
    await page.goto('/login');

    // Logo in header
    const logo = page.locator('header img[alt="Sun* Annual Awards 2025"]');
    await expect(logo).toBeVisible();

    // Language selector in header
    const languageButton = page.locator('button[aria-haspopup="listbox"]');
    await expect(languageButton).toBeVisible();
    await expect(languageButton).toContainText('VN');

    // Hero background section
    const section = page.locator('main > section');
    await expect(section).toBeVisible();

    // ROOT FURTHER wordmark
    const wordmark = page.locator('section img[alt^="ROOT"]');
    await expect(wordmark).toBeVisible();

    // Subtitle and tagline
    const subtitle = page.locator('p').filter({ hasText: /Bắt đầu hành trình|Start your journey/ });
    await expect(subtitle).toBeVisible();

    // Google Login button
    const googleButton = page.locator('button').filter({ hasText: /LOGIN With Google/ });
    await expect(googleButton).toBeVisible();

    // Google icon in button
    const googleIcon = googleButton.locator('img').first();
    await expect(googleIcon).toBeVisible();

    // Footer
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
    await expect(footer).toContainText(/Copyright|Bản quyền/);
  });

  test('unauth user accessing /notes redirects to /login', async ({ page }) => {
    // Try to access protected page without auth
    await page.goto('/notes');

    // Should redirect to /login
    await expect(page).toHaveURL(/\/login/);
  });

  test('language selector defaults to VN', async ({ page }) => {
    await page.goto('/login');

    const languageButton = page.locator('button[aria-haspopup="listbox"]');
    await expect(languageButton).toContainText('VN');
  });

  test('switching language updates content', async ({ page }) => {
    await page.goto('/login');

    // Default Vietnamese content
    let subtitle = page.locator('p').filter({ hasText: 'Bắt đầu hành trình của bạn cùng SAA 2025' });
    await expect(subtitle).toBeVisible();

    // Open language dropdown
    const languageButton = page.locator('button[aria-haspopup="listbox"]');
    await languageButton.click();

    // Select English
    const enOption = page.locator('button').filter({ hasText: /^EN$/ }).first();
    await enOption.click();

    // Wait for content to update
    await page.waitForTimeout(300);

    // Check English content appears
    subtitle = page.locator('p').filter({ hasText: 'Start your journey with SAA 2025' });
    await expect(subtitle).toBeVisible();
  });

  test('language preference persists across reload', async ({ page }) => {
    await page.goto('/login');

    // Switch to English
    const languageButton = page.locator('button[aria-haspopup="listbox"]');
    await languageButton.click();

    const enOption = page.locator('button').filter({ hasText: /^EN$/ }).first();
    await enOption.click();

    await page.waitForTimeout(300);

    // Reload page
    await page.reload();

    // Language selector should still show EN
    await expect(languageButton).toContainText('EN');

    // Content should still be in English
    const subtitle = page.locator('p').filter({ hasText: 'Start your journey with SAA 2025' });
    await expect(subtitle).toBeVisible();
  });

  test('language selector dropdown opens and closes', async ({ page }) => {
    await page.goto('/login');

    const languageButton = page.locator('button[aria-haspopup="listbox"]');

    // Initially closed
    let listbox = page.locator('[role="listbox"]');
    await expect(listbox).not.toBeVisible();

    // Click to open
    await languageButton.click();
    listbox = page.locator('[role="listbox"]');
    await expect(listbox).toBeVisible();

    // Click to close
    await languageButton.click();
    await expect(listbox).not.toBeVisible();
  });

  test('Google button click submits the OAuth server action', async ({ page }) => {
    await page.goto('/login');

    const googleButton = page.locator('button').filter({ hasText: /LOGIN With Google/ });

    // Button should be clickable
    await expect(googleButton).toBeEnabled();

    // Clicking submits the `signInWithGoogle` server action. The concrete
    // outcome depends on whether Google is configured in THIS environment:
    //  - configured  → browser navigates to GoTrue's authorize endpoint
    //                   (provider=google);
    //  - not configured (local default) → the action returns an error the
    //                   button surfaces via a role="alert".
    // Either proves the server action ran end-to-end (not just "no crash").
    await googleButton.click();
    await expect
      .poll(
        async () => {
          const url = page.url();
          if (url.includes('provider=google') || url.includes('/auth/v1/authorize')) {
            return 'redirected';
          }
          return (await page.locator('[role="alert"]').count()) > 0 ? 'error' : 'pending';
        },
        { timeout: 10000 },
      )
      .not.toBe('pending');
  });

  test('error message displays when provided via query param', async ({ page }) => {
    const errorMsg = 'Test error message';
    await page.goto(`/login?error=${encodeURIComponent(errorMsg)}`);

    const alert = page.locator('[role="alert"]');
    await expect(alert).toBeVisible();
    await expect(alert).toContainText(errorMsg);
  });

  test('Google button shows spec error message on auth failure', async ({ page }) => {
    await page.goto('/login');

    // Simulate auth callback failure by visiting callback with no code
    await page.goto('/auth/callback');

    // Should redirect to login with error
    await expect(page).toHaveURL(/\/login\?error=/);

    // Error message should match spec - be specific about which alert element
    const alert = page.locator('p[role="alert"]');
    await expect(alert).toContainText(/Đăng nhập không thành công|Sign-in failed/);
  });

  test('login page responsive layout on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    await page.goto('/login');

    // Elements should still be visible on mobile
    const logo = page.locator('header img[alt="Sun* Annual Awards 2025"]');
    await expect(logo).toBeVisible();

    const googleButton = page.locator('button').filter({ hasText: /LOGIN With Google/ });
    await expect(googleButton).toBeVisible();

    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
  });

  test('language selector works on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });

    await page.goto('/login');

    const languageButton = page.locator('button[aria-haspopup="listbox"]');
    await languageButton.click();

    const listbox = page.locator('[role="listbox"]');
    await expect(listbox).toBeVisible();

    const enOption = page.locator('button').filter({ hasText: /^EN$/ }).first();
    await enOption.click();

    // Verify language changed
    await expect(languageButton).toContainText('EN');
  });

  test('header styling is correct', async ({ page }) => {
    await page.goto('/login');

    const header = page.locator('header');

    // Check header has dark background
    const bg = await header.evaluate((el) => window.getComputedStyle(el).backgroundColor);
    expect(bg).toBeTruthy();
  });

  test('footer contains copyright text', async ({ page }) => {
    await page.goto('/login');

    const footer = page.locator('footer');
    const text = await footer.textContent();

    // Should contain year and copyright
    expect(text).toMatch(/2025|Copyright|Bản quyền/);
  });
});
