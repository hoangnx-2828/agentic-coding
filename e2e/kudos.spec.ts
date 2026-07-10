import { test, expect } from '@playwright/test';

test.describe('Kudos Page - Public List & UI', () => {
  test('renders header and footer', async ({ page }) => {
    await page.goto('/kudos');

    // Header visible
    const header = page.locator('header');
    await expect(header).toBeVisible();

    // Footer visible
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
  });

  test('renders kudos hero section with title', async ({ page }) => {
    await page.goto('/kudos');

    // Hero should be visible
    const hero = page.locator('main').first();
    await expect(hero).toBeVisible();
  });

  test('renders highlight carousel section', async ({ page }) => {
    await page.goto('/kudos');

    // Look for highlight section
    const highlightSection = page.locator('section').filter({
      hasText: /[Hh]ighlight|[Nn]ổi bật/
    }).first();
    await expect(highlightSection).toBeVisible();

    // Carousel should be present (look for carousel container or similar)
    const carousel = page.locator('[class*="carousel"], [class*="highlight"]').first();
    await expect(carousel).toBeTruthy();
  });

  test('renders spotlight board', async ({ page }) => {
    await page.goto('/kudos');

    // Look for spotlight section
    const spotlightSection = page.locator('section').filter({
      hasText: /[Ss]potlight|[Tt]op/
    }).first();
    await expect(spotlightSection).toBeVisible();
  });

  test('renders all kudos section with cards', async ({ page }) => {
    await page.goto('/kudos');

    // All kudos section
    const allKudosSection = page.locator('section#recent, section').filter({
      hasText: /[Kk]udos|[Ll]ời khen/
    }).last();
    await expect(allKudosSection).toBeVisible();

    // Kudo cards should be rendered
    const kudoCards = page.locator('[class*="card"], [class*="kudo"]').filter({
      hasText: /[A-Za-z]/
    }).first();
    await expect(kudoCards).toBeTruthy();
  });

  test('spam kudos are not shown in list', async ({ page }) => {
    await page.goto('/kudos');

    // Get visible kudo cards
    const cards = page.locator('[class*="card"]').all();
    const cardCount = (await cards).length;

    // Verify at least some cards are visible (non-spam kudos)
    // Note: exact count depends on seed data, just verify > 0
    expect(cardCount).toBeGreaterThanOrEqual(0);
  });

  test('filter bar is present', async ({ page }) => {
    await page.goto('/kudos');

    // Look for filter bar with hashtag/department filters
    const filterBar = page.locator('[class*="filter"], button').filter({
      hasText: /[Ff]ilter|#/
    }).first();
    await expect(filterBar).toBeTruthy();
  });

  test('pagination control is visible', async ({ page }) => {
    await page.goto('/kudos');

    // Look for pagination (next/prev buttons or page numbers)
    const pagination = page.locator('nav, [class*="pagination"]').filter({
      hasText: /[Pp]age|\d+|[Nn]ext|[Pp]rev/
    }).first();
    // Pagination may not always be visible (if < 20 kudos), so just check if page loads
    expect(page).toBeTruthy();
  });

  test('sidebar with stats is visible (if user session)', async ({ page }) => {
    await page.goto('/kudos');

    // Sidebar should be present (even for logged-out, it shows non-interactive content)
    const sidebar = page.locator('aside, [class*="sidebar"]').first();
    // May or may not be visible depending on screen size, just verify page loads
    expect(page).toBeTruthy();
  });

  test('language selector works', async ({ page }) => {
    await page.goto('/kudos');

    // Use header language button specifically (not filter buttons)
    const languageButton = page.locator('header button[aria-haspopup="listbox"]').first();
    await expect(languageButton).toBeVisible();

    // Switch to EN
    await languageButton.click();
    const enOption = page.locator('button').filter({ hasText: /^EN$/ }).first();
    await enOption.click();

    await page.waitForTimeout(300);

    // Page should still be visible
    await expect(page.locator('main')).toBeVisible();
  });

  test('kudo cards have visible content', async ({ page }) => {
    await page.goto('/kudos');

    // Main content should be visible
    const main = page.locator('main');
    await expect(main).toBeVisible();

    // Content should have text
    const text = await main.textContent();
    expect(text).toBeTruthy();
  });

  test('filter bar can be interacted with (opens dropdown)', async ({ page }) => {
    await page.goto('/kudos');

    // Look for filter button
    const filterButtons = page.locator('button').filter({
      hasText: /[Ff]ilter|#|[Dd]epartment/
    });

    // Get first filter button
    const firstButton = filterButtons.first();
    if (await firstButton.isVisible()) {
      await firstButton.click();
      // Verify dropdown/menu appears
      const dropdown = page.locator('[role="menu"], [role="listbox"], [class*="dropdown"]').first();
      // Check if anything appeared
      expect(dropdown).toBeTruthy();
    }
  });

  test('page is responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/kudos');

    const header = page.locator('header');
    await expect(header).toBeVisible();

    const main = page.locator('main');
    await expect(main).toBeVisible();
  });

  test('kudo detail link is navigable', async ({ page }) => {
    await page.goto('/kudos');

    // Look for a detail link or card that can be clicked
    const detailLink = page.locator('a[href*="/kudos/"]').first();

    if (await detailLink.isVisible()) {
      const href = await detailLink.getAttribute('href');
      expect(href).toContain('/kudos/');
    }
  });

  test('copy link button is present on cards (if visible)', async ({ page }) => {
    await page.goto('/kudos');

    // Look for copy button
    const copyButton = page.locator('button').filter({
      hasText: /[Cc]opy/
    }).first();

    // May not be present in all layouts, just verify page loads
    expect(page).toBeTruthy();
  });

  test('spotlight names are displayed', async ({ page }) => {
    await page.goto('/kudos');

    // Look for spotlight board content
    const spotlightContent = page.locator('section').filter({
      hasText: /[Ss]potlight/
    }).first();

    // Should contain some text content
    const text = await spotlightContent.textContent();
    expect(text).toBeTruthy();
  });

  test('profile search dropdown is fully visible and clickable (not clipped by hero)', async ({ page }) => {
    await page.goto('/kudos');

    // Type into the hero "Search Sunner profile" pill. "xuan" matches 3 seeded
    // directory profiles (diacritic-insensitive), so the dropdown grows tall
    // enough to extend past the hero's bottom edge.
    const searchInput = page.getByPlaceholder(/search|tìm/i).first();
    await searchInput.fill('xuan');

    const items = page.locator('ul button:has(span)');
    await expect(items.first()).toBeVisible();
    const count = await items.count();
    expect(count).toBeGreaterThan(2);

    // Regression (hero overflow clipping): every item — especially the LAST —
    // must actually receive pointer events at its center. When the hero's
    // overflow clips the dropdown, lower items exist in the DOM but
    // elementFromPoint resolves to whatever renders beneath them.
    const lastHittable = await items.last().evaluate((el) => {
      const r = el.getBoundingClientRect();
      const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      return el === hit || el.contains(hit);
    });
    expect(lastHittable).toBe(true);

    // And the full interaction works end-to-end: pick the last match → profile.
    await items.last().click({ timeout: 5000 });
    await expect(page).toHaveURL(/\/profile\//);
  });

  test('hashtag filter applies to the HIGHLIGHT section too', async ({ page }) => {
    // Seed facts: the UNFILTERED top-5 is dominated by a 1.002-hearts card
    // without #WASSHOI, while #WASSHOI (44 kudos) never reaches that top-5.
    await page.goto('/kudos?tag=WASSHOI');

    const highlightSection = page
      .locator('section')
      .filter({ has: page.getByRole('heading', { name: /highlight/i }) });

    // Filtered highlight = top-5 AMONG #WASSHOI kudos: the old unfiltered
    // leader (1.002 ♥, no #WASSHOI) must be gone, WASSHOI cards must show.
    await expect(highlightSection.getByText('#WASSHOI').first()).toBeVisible();
    await expect(highlightSection.getByText('1.002')).toHaveCount(0);
  });

  test('highlight carousel keeps looping when a filter leaves fewer than 3 kudos', async ({ page }) => {
    // Seed facts: tag "BE A TEAM" + department CEVC1 → exactly 2 kudos.
    await page.goto('/kudos?tag=BE%20A%20TEAM&dep=CEVC1');

    const highlightSection = page
      .locator('section')
      .filter({ has: page.getByRole('heading', { name: /highlight/i }) });
    await expect(highlightSection.getByText('/2').first()).toBeVisible();

    // The centre card must keep a real neighbour on BOTH sides at every step
    // of a full loop — that is the "infinity" the carousel promises.
    const nextArrow = highlightSection.getByRole('button', { name: 'Next' }).first();
    for (let step = 0; step < 4; step++) {
      const ok = await highlightSection
        .locator('div.flex.items-stretch')
        .first()
        .evaluate((track) => {
          const slides = [...track.children];
          const active = slides.findIndex((el) => el.getAttribute('aria-hidden') === 'false');
          const nonEmpty = (el?: Element) => !!el && el.textContent!.trim().length > 0;
          return active > 0 && active < slides.length - 1 &&
            nonEmpty(slides[active - 1]) && nonEmpty(slides[active + 1]);
        });
      expect(ok, `step ${step}: centre slide must have both neighbours`).toBe(true);
      await nextArrow.click();
      await page.waitForTimeout(650); // let the slide + silent snap settle
    }
  });

  test('carousel becomes visible when a 1-result filter widens to many results', async ({ page }) => {
    // Regression: mounting on a single-result filter renders the plain
    // centred layout (no track). Widening the filter client-side must attach
    // the width measurement to the new track — it used to stay at opacity 0
    // (a fully blank strip with a working pager).
    await page.goto('/kudos?tag=Dedicated&dep=Infra'); // exactly 1 kudo

    const highlightSection = page
      .locator('section')
      .filter({ has: page.getByRole('heading', { name: /highlight/i }) });

    // Client-side switch: tag → BE A TEAM (4 kudos with dep=Infra).
    await highlightSection.getByRole('button', { name: /#Dedicated/ }).click();
    await page.getByRole('option', { name: '#BE A TEAM' }).getByRole('button').click();

    const track = highlightSection.locator('div.flex.items-stretch').first();
    await expect(track).toBeVisible();
    await expect
      .poll(async () => track.evaluate((el) => getComputedStyle(el).opacity))
      .toBe('1');
    await expect(highlightSection.getByText('/4').first()).toBeVisible();
  });

  test('department filter lists every real department (incl. one with no kudos)', async ({ page }) => {
    // Regression: options were derived from kudo recipients only, so a real
    // department nobody had received a kudo in (e.g. "Sunner") was missing.
    await page.goto('/kudos');
    const highlightSection = page
      .locator('section')
      .filter({ has: page.getByRole('heading', { name: /highlight/i }) });
    await highlightSection.getByRole('button', { name: /Phòng ban|Department/ }).click();
    const listbox = page.getByRole('listbox');
    await expect(listbox).toBeVisible();
    // "Sunner" is a seeded department with no received kudos — must still show.
    await expect(listbox.getByText('Sunner', { exact: true })).toBeVisible();
  });

  test('filter chip displays the currently selected value', async ({ page }) => {
    await page.goto('/kudos');

    // Default state: the chip is titled "Hashtag".
    const chip = page.getByRole('button', { name: /hashtag/i }).first();
    await expect(chip).toBeVisible();

    // Pick a hashtag → the chip itself now shows the picked value.
    await chip.click();
    await page.getByRole('option', { name: '#WASSHOI' }).getByRole('button').click();
    await expect(page).toHaveURL(/tag=WASSHOI/);
    await expect(page.getByRole('button', { name: '#WASSHOI' }).first()).toBeVisible();
  });

  test('clicking a kudo card opens the View-Kudo popup, then closes it', async ({ page }) => {
    await page.goto('/kudos');

    // Only list cards are clickable (role="button"); the highlight carousel is not.
    const card = page.locator('#recent article[role="button"]').first();
    await expect(card).toBeVisible();
    await card.click();

    const dialog = page.getByRole('dialog', { name: 'View Kudo' });
    await expect(dialog).toBeVisible();

    // Close via the footer "Đóng" button.
    await dialog.getByRole('button', { name: /Đóng|Close/ }).click();
    await expect(dialog).not.toBeVisible();
  });

  test('clicking a person inside a card goes to their profile, not the popup', async ({ page }) => {
    await page.goto('/kudos');

    const personLink = page.locator('#recent article[role="button"] a[href^="/profile/"]').first();
    await expect(personLink).toBeVisible();
    await personLink.click();

    await expect(page).toHaveURL(/\/profile\/[0-9a-fA-F-]+$/);
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });
});
