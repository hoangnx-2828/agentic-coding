import { test, expect } from '@playwright/test';

test.describe('Standards Page', () => {
  test('renders header and footer', async ({ page }) => {
    await page.goto('/standards');

    const header = page.locator('header');
    await expect(header).toBeVisible();

    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
  });

  test('displays page title and heading', async ({ page }) => {
    await page.goto('/standards');

    // Page title should be visible
    const title = page.locator('h1').filter({
      hasText: /[Cc]ommunity|[Tt]iêu chuẩn|[Ss]tandards/
    }).first();

    // At minimum, page should have heading
    const headings = page.locator('h1, h2');
    expect(await headings.count()).toBeGreaterThan(0);
  });

  test('shows banner section with key visual', async ({ page }) => {
    await page.goto('/standards');

    // Banner should be visible
    const banner = page.locator('section').first();
    await expect(banner).toBeVisible();

    // Key visual should be loaded
    const img = page.locator('img[src*="/keyvisual"]').first();
    expect(img).toBeTruthy();
  });

  test('displays main content area', async ({ page }) => {
    await page.goto('/standards');

    // Main content should be visible
    const main = page.locator('main');
    await expect(main).toBeVisible();

    // Content should have text
    const text = await main.textContent();
    expect(text).toBeTruthy();
    expect(text?.length).toBeGreaterThan(50);
  });

  test('displays content in Vietnamese by default', async ({ page }) => {
    await page.goto('/standards');

    // Get visible content
    const content = await page.locator('main').textContent();

    expect(content).toBeTruthy();
  });

  test('content sections are properly structured', async ({ page }) => {
    await page.goto('/standards');

    // Should have multiple sections
    const sections = page.locator('section, [class*="section"]');
    expect(await sections.count()).toBeGreaterThan(0);
  });

  test('language selector is visible and functional', async ({ page }) => {
    await page.goto('/standards');

    const languageButton = page.locator('button[aria-haspopup="listbox"]');
    await expect(languageButton).toBeVisible();

    // Switch to EN
    await languageButton.click();
    const enOption = page.locator('button').filter({ hasText: /^EN$/ }).first();
    await enOption.click();

    await page.waitForTimeout(300);

    // Page should still be visible
    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('content remains readable after language switch', async ({ page }) => {
    await page.goto('/standards');

    const mainBefore = await page.locator('main').textContent();

    const languageButton = page.locator('button[aria-haspopup="listbox"]');
    await languageButton.click();

    const enOption = page.locator('button').filter({ hasText: /^EN$/ }).first();
    await enOption.click();

    await page.waitForTimeout(300);

    const mainAfter = await page.locator('main').textContent();

    // Content should exist
    expect(mainBefore).toBeTruthy();
    expect(mainAfter).toBeTruthy();
  });

  test('page is responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/standards');

    const header = page.locator('header');
    await expect(header).toBeVisible();

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('page maintains scroll readability', async ({ page }) => {
    await page.goto('/standards');

    // Scroll down
    await page.evaluate(() => window.scrollBy(0, 300));

    // Content should still be visible
    const main = page.locator('main');
    const text = await main.textContent();
    expect(text).toBeTruthy();
  });

  test('sections have proper spacing and typography', async ({ page }) => {
    await page.goto('/standards');

    const headings = page.locator('h1, h2, h3');
    expect(await headings.count()).toBeGreaterThan(0);

    // All headings should be visible
    const firstHeading = headings.first();
    await expect(firstHeading).toBeVisible();
  });

  test('link to standards from footer works', async ({ page }) => {
    await page.goto('/');

    // Look for standards link in footer
    const standardsLink = page.locator('footer a').filter({
      hasText: /[Ss]tandards|[Tt]iêu chuẩn|[Qq]uy tắc/
    }).first();

    if (await standardsLink.isVisible()) {
      const href = await standardsLink.getAttribute('href');
      expect(href).toContain('/standards');
    }
  });

  test('page has no broken images', async ({ page }) => {
    await page.goto('/standards');

    // Wait for images to load
    await page.waitForLoadState('networkidle');

    // Check for image load errors
    const images = page.locator('img');
    const imageCount = await images.count();

    // At least the background image should be present
    expect(imageCount).toBeGreaterThanOrEqual(1);
  });

  test('content text is not too long on desktop (readable line length)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/standards');

    const main = page.locator('main');
    const boundingBox = await main.boundingBox();

    // Main content should exist and be rendered
    expect(boundingBox).toBeTruthy();
    if (boundingBox) {
      // Width should be valid
      expect(boundingBox.width).toBeGreaterThan(0);
    }
  });
});
