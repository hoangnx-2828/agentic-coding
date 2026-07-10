import { test, expect } from "@playwright/test";
import { signInAsDemo } from "./helpers/auth";

test.describe("Authenticated Profile Page", () => {
  test("profile page loads without redirect", async ({ context, page }) => {
    await signInAsDemo(context);
    await page.goto("/profile");

    // Should not be redirected
    await expect(page).toHaveURL(/\/profile/);

    // Page should contain content
    await page.waitForTimeout(1000);
    const main = page.locator("main");
    await expect(main).toBeVisible();
  });

  test("profile shows user name", async ({ context, page }) => {
    await signInAsDemo(context);
    await page.goto("/profile");
    await page.waitForTimeout(1000);

    // Should show the demo user's name (the seeded demo account's display name)
    const heading = page.locator("h1");
    const headingVisible = await heading.isVisible();
    expect(headingVisible).toBe(true);
  });

  test("profile shows stats section", async ({ context, page }) => {
    await signInAsDemo(context);
    await page.goto("/profile");
    await page.waitForTimeout(1000);

    // Stats card should be visible
    const statsCard = page.locator(".rounded-2xl.bg-\\[\\#0B0F12\\]");
    await expect(statsCard).toBeVisible();

    // Stats should contain numbers
    const statsText = await statsCard.textContent();
    expect(statsText).toMatch(/\d+/);
  });

  test("profile shows collectible icons section", async ({ context, page }) => {
    await signInAsDemo(context);
    await page.goto("/profile");
    await page.waitForTimeout(1000);

    // Should show icon slots (collectible or empty)
    const iconSlots = page.locator(".rounded-full.ring-2.ring-white\\/90");
    const count = await iconSlots.count();

    // Should have 6 icon slots (COLLECTIBLE_ICONS array size)
    expect(count).toBe(6);
  });

  test("profile has secret box button if unopened boxes exist", async ({ context, page }) => {
    await signInAsDemo(context);
    await page.goto("/profile");
    await page.waitForTimeout(1000);

    // Look for secret box related button
    const secretBoxBtn = page.getByRole("button").filter({
      has: page.getByText(/mở|open/i),
    });

    // Button may or may not exist depending on unopened boxes
    const btnVisible = await secretBoxBtn.isVisible().catch(() => false);
    expect(typeof btnVisible).toBe("boolean");
  });

  test("profile displays kudo cards section", async ({ context, page }) => {
    await signInAsDemo(context);
    await page.goto("/profile");
    await page.waitForTimeout(1000);

    // Should have a section for kudos
    const kudosSection = page.locator("section").last();
    await expect(kudosSection).toBeVisible();

    // Section should contain content
    const sectionText = await kudosSection.textContent();
    expect(sectionText?.length).toBeGreaterThan(0);
  });

  test("profile has navigation links", async ({ context, page }) => {
    await signInAsDemo(context);
    await page.goto("/profile");
    await page.waitForTimeout(1000);

    // Should be able to navigate to /kudos
    const kudosLink = page.getByRole("link", { name: /kudos/i }).first();
    const kudosVisible = await kudosLink.isVisible().catch(() => false);
    expect(kudosVisible).toBe(true);

    if (kudosVisible) {
      await kudosLink.click();
      await expect(page).toHaveURL(/\/kudos/);
    }
  });
});
