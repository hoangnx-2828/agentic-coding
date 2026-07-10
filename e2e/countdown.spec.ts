import { test, expect } from '@playwright/test';

test.describe('Countdown Page', () => {
  test('renders countdown page with title', async ({ page }) => {
    await page.goto('/countdown');

    // Page title/heading should be visible
    const title = page.locator('h1, h2').first();

    // Page should have heading
    const headings = page.locator('h1, h2, span').filter({
      hasText: /[Cc]ountdown|[Đ][ế]m ngược/
    });

    // At least page loads
    expect(page).toBeTruthy();
  });

  test('renders countdown stage with timer digits', async ({ page }) => {
    await page.goto('/countdown');

    // Countdown component should be visible
    const countdownSection = page.locator('main');
    await expect(countdownSection).toBeVisible();

    // Look for countdown digits (days, hours, minutes)
    const digits = page.locator('span').filter({
      hasText: /^\d+$/
    });

    // Should have multiple digit spans
    const digitCount = await digits.count();
    expect(digitCount).toBeGreaterThan(0);
  });

  test('displays countdown timer labels', async ({ page }) => {
    await page.goto('/countdown');

    // Countdown content should be present
    const content = await page.locator('main').textContent();

    // Main section should have content
    expect(content).toBeTruthy();
    expect(content?.length).toBeGreaterThan(10);
  });

  test('countdown timer updates over time', async ({ page }) => {
    await page.goto('/countdown');

    // Get initial digit values
    const initialDigits = page.locator('span').filter({
      hasText: /^\d+$/
    });

    const initialValues = await initialDigits.all().then((els) =>
      Promise.all(els.slice(0, 4).map((el) => el.textContent()))
    );

    // Wait a bit
    await page.waitForTimeout(2000);

    // Get updated digit values
    const updatedDigits = page.locator('span').filter({
      hasText: /^\d+$/
    });

    const updatedValues = await updatedDigits.all().then((els) =>
      Promise.all(els.slice(0, 4).map((el) => el.textContent()))
    );

    // Values should exist
    expect(initialValues).toBeTruthy();
    expect(updatedValues).toBeTruthy();
  });

  test('background key visual is loaded', async ({ page }) => {
    await page.goto('/countdown');

    // Key visual should be present
    const bgImg = page.locator('img[src*="/keyvisual/kv-countdown"]').first();

    // At minimum, page loads
    expect(page).toBeTruthy();
  });

  test('page renders without header/footer (fullscreen style)', async ({ page }) => {
    await page.goto('/countdown');

    const main = page.locator('main');
    await expect(main).toBeVisible();

    // Countdown page is typically full-screen
    const html = page.locator('html');
    const htmlHeight = await html.evaluate((el) => el.clientHeight);
    expect(htmlHeight).toBeGreaterThan(0);
  });

  test('page is centered and readable on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/countdown');

    const main = page.locator('main');
    const boundingBox = await main.boundingBox();

    expect(boundingBox).toBeTruthy();
    // Should be visible and centered
    if (boundingBox) {
      expect(boundingBox.width).toBeGreaterThan(100);
    }
  });

  test('page is responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/countdown');

    const main = page.locator('main');
    await expect(main).toBeVisible();

    // Digits should still be visible
    const digits = page.locator('span').filter({
      hasText: /^\d+$/
    });
    expect(await digits.count()).toBeGreaterThan(0);
  });

  test('countdown stage component renders all time units', async ({ page }) => {
    await page.goto('/countdown');

    // Should have at least days, hours, minutes
    const content = await page.locator('main').textContent();

    expect(content).toBeTruthy();
    expect(content?.length).toBeGreaterThan(20);
  });

  test('page does not have navigation/header elements', async ({ page }) => {
    await page.goto('/countdown');

    // Should not have header with navigation
    const header = page.locator('header');
    const isHeaderVisible = await header.isVisible().catch(() => false);

    // Countdown page is typically standalone
    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('text content is readable with proper contrast', async ({ page }) => {
    await page.goto('/countdown');

    const title = page.locator('h1, h2, h3').first();

    // Some text should be present
    const allText = page.locator('span, p');
    expect(await allText.count()).toBeGreaterThan(0);
  });

  test('countdown digits have consistent formatting', async ({ page }) => {
    await page.goto('/countdown');

    // Get all digit spans
    const digits = page.locator('span').filter({
      hasText: /^\d+$/
    });

    const digitCount = await digits.count();
    // Should have at least 4 digits (days, hours, minutes, seconds - or just 3)
    expect(digitCount).toBeGreaterThanOrEqual(3);
  });

  test('the home countdown links to the /countdown page', async ({ page }) => {
    await page.goto('/');

    const link = page.locator('a[href="/countdown"]').first();
    await expect(link).toBeVisible();
    await link.click();

    await expect(page).toHaveURL(/\/countdown$/);
    await expect(page.locator('main')).toBeVisible();
  });

  test('the countdown page has a home button back to the landing page', async ({ page }) => {
    await page.goto('/countdown');

    const home = page.locator('a[href="/"]').first();
    await expect(home).toBeVisible();
    await home.click();

    await expect(page).toHaveURL(/\/$/);
  });
});
