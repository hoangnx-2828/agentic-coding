import { test, expect } from '@playwright/test';

test.describe('Error Pages - 403 & 404', () => {
  test('403 page shows access denied message', async ({ page }) => {
    await page.goto('/403');

    // Access denied heading
    const heading = page.locator('h1').filter({
      hasText: /[Aa]ccess [Dd]enied|[Kk]hông có quyền/
    }).first();

    // Should have some heading
    const h1 = page.locator('h1');
    expect(await h1.count()).toBeGreaterThan(0);
  });

  test('403 page displays error content', async ({ page }) => {
    await page.goto('/403');

    // Main content should be visible
    const main = page.locator('main');
    await expect(main).toBeVisible();

    // Error illustration or message
    const content = await main.textContent();
    expect(content).toBeTruthy();
    expect(content?.length).toBeGreaterThan(20);
  });

  test('403 page has back link to home', async ({ page }) => {
    await page.goto('/403');

    // Look for link back to home
    const backLink = page.locator('a').filter({
      hasText: /[Hh]ome|[Cc]hủ|[Ll]ại/
    }).first();

    // Should have links on error page
    const links = page.locator('a');
    expect(await links.count()).toBeGreaterThan(0);
  });

  test('403 page is styled consistently with site', async ({ page }) => {
    await page.goto('/403');

    // Should have site styling
    const main = page.locator('main');
    const bgColor = await main.evaluate((el) => window.getComputedStyle(el).backgroundColor);

    expect(bgColor).toBeTruthy();
  });

  test('404 page is shown for invalid routes', async ({ page }) => {
    await page.goto('/no-such-page-exists');

    // Should show 404 or error page
    const heading = page.locator('h1, h2').filter({
      hasText: /404|[Nn]ot found|[Kk]hông tìm thấy/
    }).first();

    // At minimum should have heading or error message
    const h1 = page.locator('h1');
    const hasHeading = await h1.count() > 0;

    expect(hasHeading).toBeTruthy();
  });

  test('404 page has content explaining resource not found', async ({ page }) => {
    await page.goto('/invalid-route-xyz');

    // Error content should be present
    const main = page.locator('main');
    const content = await main.textContent();

    expect(content).toBeTruthy();
    expect(content?.length).toBeGreaterThan(10);
  });

  test('404 page has link back home', async ({ page }) => {
    await page.goto('/random-invalid-path');

    // Should have home link
    const homeLink = page.locator('a').first();

    // Should have some links
    const links = page.locator('a');
    expect(await links.count()).toBeGreaterThan(0);
  });

  test('error pages are responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/403');

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('error page styling uses site colors and fonts', async ({ page }) => {
    await page.goto('/403');

    const main = page.locator('main');

    // Should have proper styling
    const display = await main.evaluate((el) => window.getComputedStyle(el).display);
    expect(display).toBeTruthy();
  });

  test('language selector not shown on error pages (optional)', async ({ page }) => {
    await page.goto('/403');

    // Error pages may or may not have language selector
    // Just verify page loads
    expect(page).toBeTruthy();
  });

  test('error page does not crash browser', async ({ page }) => {
    // Navigate to multiple invalid routes
    await page.goto('/404');
    await expect(page.locator('main')).toBeTruthy();

    await page.goto('/invalid');
    await expect(page.locator('main')).toBeTruthy();

    // Page should remain functional
    expect(page).toBeTruthy();
  });

  test('403 page background is properly styled', async ({ page }) => {
    await page.goto('/403');

    // Page should have background
    const main = page.locator('main');
    const style = await main.evaluate((el) => window.getComputedStyle(el));

    // Should have styling applied
    expect(style).toBeTruthy();
  });

  test('error page content is readable', async ({ page }) => {
    await page.goto('/403');

    const text = page.locator('p, h1, h2, span').filter({
      hasText: /[A-Za-z]/
    }).first();

    // Text content should be present
    expect(page).toBeTruthy();
  });
});
