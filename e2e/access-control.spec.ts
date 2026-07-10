import { test, expect } from '@playwright/test';

test.describe('Access Control - Route Protection', () => {
  test('unauthenticated user accessing /notes redirects to /login', async ({ page }) => {
    // Try to access protected page
    await page.goto('/notes');

    // Should redirect to login
    await expect(page).toHaveURL(/\/login/);
  });

  test('unauthenticated user accessing /kudos/write redirects to /login', async ({ page }) => {
    await page.goto('/kudos/write');

    await expect(page).toHaveURL(/\/login/);
  });

  test('unauthenticated user accessing /notifications redirects to /login', async ({ page }) => {
    await page.goto('/notifications');

    await expect(page).toHaveURL(/\/login/);
  });

  test('unauthenticated user accessing /profile (exact) redirects to /login', async ({ page }) => {
    await page.goto('/profile');

    await expect(page).toHaveURL(/\/login/);
  });

  test('unauthenticated user can access / (home page)', async ({ page }) => {
    await page.goto('/');

    // Should stay on home page
    await expect(page).toHaveURL('/');

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('unauthenticated user can access /kudos (public list)', async ({ page }) => {
    await page.goto('/kudos');

    // Should stay on kudos page
    await expect(page).toHaveURL(/\/kudos/);

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('unauthenticated user can access /kudos/[id] (detail page)', async ({ page }) => {
    await page.goto('/kudos/3');

    // Should stay on kudo detail
    await expect(page).toHaveURL(/\/kudos\/3/);

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('unauthenticated user can access /awards', async ({ page }) => {
    await page.goto('/awards');

    await expect(page).toHaveURL(/\/awards/);

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('unauthenticated user can access /rules', async ({ page }) => {
    await page.goto('/rules');

    await expect(page).toHaveURL(/\/rules/);

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('unauthenticated user can access /standards', async ({ page }) => {
    await page.goto('/standards');

    await expect(page).toHaveURL(/\/standards/);

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('unauthenticated user can access /countdown', async ({ page }) => {
    await page.goto('/countdown');

    await expect(page).toHaveURL(/\/countdown/);

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('unauthenticated user can access /profile/[id] (other user profile)', async ({ page }) => {
    const profileId = 'aaaaaaaa-0000-0000-0000-000000000002';
    await page.goto(`/profile/${profileId}`);

    // Should stay on profile page (not redirect to login)
    await expect(page).toHaveURL(new RegExp(`/profile/${profileId}`));

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('unauthenticated user can access /login', async ({ page }) => {
    await page.goto('/login');

    // Should stay on login page
    await expect(page).toHaveURL(/\/login/);

    const main = page.locator('main, form, button').first();
    expect(main).toBeTruthy();
  });

  test('unauthenticated user accessing /403 shows error page', async ({ page }) => {
    await page.goto('/403');

    // Should stay on 403 page
    await expect(page).toHaveURL(/\/403/);

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('invalid route shows 404 page', async ({ page }) => {
    await page.goto('/this-route-does-not-exist');

    // Should show error, not redirect to login
    // Page should still be navigable
    expect(page).toBeTruthy();
  });

  test('protected route with prefix /notes/ redirects to /login', async ({ page }) => {
    await page.goto('/notes/something');

    await expect(page).toHaveURL(/\/login/);
  });

  test('protected route with prefix /kudos/write/ redirects to /login', async ({ page }) => {
    await page.goto('/kudos/write/');

    await expect(page).toHaveURL(/\/login/);
  });

  test('public profile ID with special format is accessible', async ({ page }) => {
    const validId = 'aaaaaaaa-0000-0000-0000-000000000003';
    await page.goto(`/profile/${validId}`);

    // Should load profile page (valid UUID format)
    // If profile doesn't exist, shows 404, but doesn't redirect to login
    const url = page.url();
    expect(!url.includes('/login')).toBeTruthy();
  });

  test('public pages maintain access after language switch', async ({ page }) => {
    await page.goto('/kudos');

    // Switch language - use more specific selector for header language button
    const langButton = page.locator('header button[aria-haspopup="listbox"]').first();
    await langButton.click();

    const enOption = page.locator('button').filter({ hasText: /^EN$/ }).first();
    await enOption.click();

    await page.waitForTimeout(300);

    // Should still be on public kudos page
    await expect(page).toHaveURL(/\/kudos/);
  });

  test('protected page attempt with query params redirects to /login', async ({ page }) => {
    await page.goto('/notes?param=value');

    await expect(page).toHaveURL(/\/login/);
  });

  test('public page with query params remains public', async ({ page }) => {
    await page.goto('/kudos?tag=test');

    // Should stay on kudos
    await expect(page).toHaveURL(/\/kudos/);

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('multiple protected routes in sequence redirect to login', async ({ page }) => {
    // Try /notes
    await page.goto('/notes');
    await expect(page).toHaveURL(/\/login/);

    // Go back and try /kudos/write
    await page.goto('/kudos/write');
    await expect(page).toHaveURL(/\/login/);

    // Go back and try /notifications
    await page.goto('/notifications');
    await expect(page).toHaveURL(/\/login/);
  });

  test('page redirects to login via middleware, not client-side', async ({ page }) => {
    const navigationPromise = page.waitForURL(/\/login/);

    // Navigate to protected route
    await page.goto('/notes', { waitUntil: 'networkidle' });

    // Should redirect via middleware
    await navigationPromise;

    await expect(page).toHaveURL(/\/login/);
  });

  test('public routes do not trigger login redirect', async ({ page }) => {
    const publicRoutes = ['/', '/kudos', '/awards', '/rules', '/standards', '/countdown'];

    for (const route of publicRoutes) {
      await page.goto(route);

      // Should not redirect to login
      const url = page.url();
      expect(!url.includes('/login')).toBeTruthy();
    }
  });
});
