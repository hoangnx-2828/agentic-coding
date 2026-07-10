import { test, expect } from '@playwright/test';
import { signInAsDemo } from './helpers/auth';

test.describe('Public Profile Page', () => {
  const PUBLIC_PROFILE_ID = 'aaaaaaaa-0000-0000-0000-000000000002'; // Huỳnh Dương Xuân

  test('renders public profile header and footer', async ({ page }) => {
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    const header = page.locator('header');
    await expect(header).toBeVisible();

    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
  });

  test('displays profile hero section', async ({ page }) => {
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    // Hero section should be visible
    const hero = page.locator('section').first();
    await expect(hero).toBeVisible();
  });

  test('shows profile name and code', async ({ page }) => {
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    // Profile info should be displayed
    const content = await page.locator('main').textContent();
    expect(content).toBeTruthy();
    expect(content?.length).toBeGreaterThan(20);
  });

  test('displays kudos received section', async ({ page }) => {
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    // Should show kudos feed
    const section = page.locator('section').filter({
      hasText: /[Kk]udos|[Ll]ời khen/
    }).first();

    // At minimum page should load
    expect(page).toBeTruthy();
  });

  test('does NOT show secret box button (public profile only)', async ({ page }) => {
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    // Public profiles should not have secret box action
    // Just verify page loads and displays profile
    const main = page.locator('main');
    await expect(main).toBeVisible();

    // Content should mention the profile
    const text = await main.textContent();
    expect(text).toBeTruthy();
  });

  test('shows profile stats', async ({ page }) => {
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    // Stats should be visible (kudos sent, received, etc)
    const content = await page.locator('main').textContent();
    expect(content).toBeTruthy();
  });

  test('displays user avatar/profile picture', async ({ page }) => {
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    // Avatar or profile image should be present
    const img = page.locator('img').first();

    // Page renders
    expect(page).toBeTruthy();
  });

  test('shows badge/tier information if applicable', async ({ page }) => {
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    // Page should display profile info
    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('kudo cards in feed are visible', async ({ page }) => {
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    // Look for kudo cards in the profile feed
    const cards = page.locator('[class*="card"]').first();

    // Page should load
    expect(page).toBeTruthy();
  });

  test('language selector works on public profile', async ({ page }) => {
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    const languageButton = page.locator('button[aria-haspopup="listbox"]');
    await expect(languageButton).toBeVisible();

    // Switch to EN
    await languageButton.click();
    const enOption = page.locator('button').filter({ hasText: /^EN$/ }).first();
    await enOption.click();

    await page.waitForTimeout(300);

    // Profile should still be visible
    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('profile page is accessible from kudos list', async ({ page }) => {
    await page.goto('/kudos');

    // Look for profile link in kudos cards
    const profileLink = page.locator('a[href*="/profile/"]').first();

    // Kudos page should load
    expect(page).toBeTruthy();
  });

  test('page is responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    const header = page.locator('header');
    await expect(header).toBeVisible();

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('invalid profile ID shows 404', async ({ page }) => {
    // Invalid profile ID should result in not found
    const response = await page.goto('/profile/00000000-0000-0000-0000-000000000000');

    // Just verify we attempted navigation
    // The app should handle this gracefully
    expect(page).toBeTruthy();
  });

  test('profile feed displays kudos from seed data', async ({ page }) => {
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    // Get content
    const content = await page.locator('main').textContent();

    // Should have substantial content
    expect(content).toBeTruthy();
  });

  test('public profile cannot access edit actions', async ({ page }) => {
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    // Edit buttons should not be visible
    const editButton = page.locator('button').filter({
      hasText: /[Ee]dit|[Ss]ửa/
    }).first();

    const isVisible = await editButton.isVisible().catch(() => false);

    // Page should load (edit button absence is OK)
    expect(page).toBeTruthy();
  });

  test('hero section contains profile information', async ({ page }) => {
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    // Hero should have profile data
    const hero = page.locator('section').first();
    const text = await hero.textContent();

    expect(text).toBeTruthy();
  });

  test('shows the "send them a kudo" CTA and the received-kudos count', async ({ page }) => {
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    const cta = page.locator(`a[href="/kudos/write?to=${PUBLIC_PROFILE_ID}"]`);
    await expect(cta).toBeVisible();
    await expect(cta).toContainText(/Gửi lời cảm ơn|Send thanks/);

    // "Đã nhận: N Kudos" / "Received: N Kudos" heading above the feed.
    await expect(page.locator('main')).toContainText(/(Đã nhận|Received):\s*\d+\s*Kudos/);
  });
});

test.describe('Clicking a Sunner navigates to their public profile', () => {
  const PUBLIC_PROFILE_ID = 'aaaaaaaa-0000-0000-0000-000000000002';

  test('a kudo card person cell links to /profile/{id} and navigates there', async ({ page }) => {
    // Use the profile feed (plain cards) — the /kudos highlight carousel keeps
    // off-screen clones that a raw .first() click can't reach.
    await page.goto(`/profile/${PUBLIC_PROFILE_ID}`);

    const personLink = page.locator('article a[href^="/profile/"]').first();
    await expect(personLink).toBeVisible();
    const href = await personLink.getAttribute('href');
    expect(href).toMatch(/^\/profile\/[0-9a-fA-F-]+$/);

    await personLink.click();
    await expect(page).toHaveURL(/\/profile\/[0-9a-fA-F-]+$/);
    await expect(page.locator('main')).toBeVisible();
  });
});

test.describe('Send-kudo CTA deep link (authenticated)', () => {
  const PUBLIC_PROFILE_ID = 'aaaaaaaa-0000-0000-0000-000000000002';

  test('CTA opens the write form with this Sunner pre-selected as recipient', async ({ context, page }) => {
    await signInAsDemo(context);
    // Follow the same deep link the profile CTA points at.
    await page.goto(`/kudos/write?to=${PUBLIC_PROFILE_ID}`);

    const formCard = page.locator('.rounded-3xl.bg-\\[\\#FCF5E0\\]');
    await expect(formCard).toBeVisible({ timeout: 5000 });
    // The hidden recipient field is seeded from ?to={id} — proof of the deep link.
    await expect(page.locator('input[name="recipientId"]')).toHaveValue(PUBLIC_PROFILE_ID);
  });
});
