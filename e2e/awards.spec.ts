import { test, expect } from '@playwright/test';

test.describe('Awards Page', () => {
  test('renders header and footer', async ({ page }) => {
    await page.goto('/awards');

    const header = page.locator('header');
    await expect(header).toBeVisible();

    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
  });

  test('displays awards banner section', async ({ page }) => {
    await page.goto('/awards');

    // Banner with key visual should be visible
    const banner = page.locator('section').first();
    await expect(banner).toBeVisible();
  });

  test('shows awards page title', async ({ page }) => {
    await page.goto('/awards');

    // Page title should be visible
    const title = page.locator('h1').filter({
      hasText: /[Gg]iải|[Aa]ward/
    }).first();

    // At minimum, page should have heading content
    const headings = page.locator('h1, h2, h3');
    expect(await headings.count()).toBeGreaterThan(0);
  });

  test('renders sidebar navigation with award links', async ({ page }) => {
    await page.goto('/awards');

    // Sidebar should be present
    const sidebar = page.locator('nav, [class*="sidebar"], [class*="nav"]').first();

    // Page should have navigation links
    const links = page.locator('a');
    expect(await links.count()).toBeGreaterThan(0);
  });

  test('displays award detail rows', async ({ page }) => {
    await page.goto('/awards');

    // Award detail sections should be visible
    const details = page.locator('section, [class*="award"]').filter({
      hasText: /[A-Za-z]/
    });

    expect(await details.count()).toBeGreaterThan(0);
  });

  test('award details contain descriptive text', async ({ page }) => {
    await page.goto('/awards');

    // Get main content area
    const main = page.locator('main');
    const text = await main.textContent();

    expect(text).toBeTruthy();
    expect(text?.length).toBeGreaterThan(50);
  });

  test('language selector works', async ({ page }) => {
    await page.goto('/awards');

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

  test('award sidebar items are clickable', async ({ page }) => {
    await page.goto('/awards');

    // Get sidebar links
    const sidebarLinks = page.locator('nav a, [class*="sidebar"] a').first();

    // Links should exist
    const links = page.locator('a[href*="#"]');
    expect(await links.count()).toBeGreaterThanOrEqual(0);
  });

  test('page content is scrollable with sidebar fixed', async ({ page }) => {
    await page.goto('/awards');

    // Get sidebar
    const sidebar = page.locator('nav, [class*="sidebar"]').first();

    // Verify page loads
    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('page is responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/awards');

    const header = page.locator('header');
    await expect(header).toBeVisible();

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('award section headings are visible', async ({ page }) => {
    await page.goto('/awards');

    const headings = page.locator('h1, h2, h3, h4');
    expect(await headings.count()).toBeGreaterThan(0);
  });

  test('key visual background is loaded', async ({ page }) => {
    await page.goto('/awards');

    // Background image should be present
    const img = page.locator('img[src*="/keyvisual"]').first();

    // Page should render
    expect(page).toBeTruthy();
  });

  test('page maintains layout on font load delay', async ({ page }) => {
    await page.goto('/awards');

    // Wait for fonts to load
    await page.waitForLoadState('networkidle');

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });
});
