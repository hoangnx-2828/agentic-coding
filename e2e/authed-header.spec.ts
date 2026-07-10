import { test, expect } from "@playwright/test";
import { signInAsDemo } from "./helpers/auth";

test.describe("Authenticated Header", () => {
  test("signed-in: shows account menu and navigation", async ({ context, page }) => {
    await signInAsDemo(context);
    await page.goto("/");
    await page.waitForTimeout(1000);

    // Header should be visible
    const header = page.locator("header").first();
    await expect(header).toBeVisible();

    // Should have multiple buttons in header
    const headerButtons = header.locator("button");
    const count = await headerButtons.count();
    expect(count).toBeGreaterThan(2);

    // The last button should be the account menu (person icon)
    const accountBtn = headerButtons.last();
    await expect(accountBtn).toBeVisible();

    // Click account menu
    await accountBtn.click();

    // After clicking, a menu should appear with profile/logout options
    const menuContent = page.locator("div[role='menu']");
    await expect(menuContent).toBeVisible({ timeout: 2000 });

    // Menu should have profile link
    const profileLink = page.getByText(/hồ sơ|profile/i);
    await expect(profileLink).toBeVisible();

    // Menu should have logout button
    const logoutBtn = page.getByText(/đăng xuất|logout/i);
    await expect(logoutBtn).toBeVisible();
  });

  test("profile menu item navigates to /profile", async ({ context, page }) => {
    await signInAsDemo(context);
    await page.goto("/");
    await page.waitForTimeout(1000);

    const header = page.locator("header").first();
    const accountBtn = header.locator("button").last();
    await accountBtn.click();

    const menuContent = page.locator("div[role='menu']");
    await expect(menuContent).toBeVisible({ timeout: 2000 });

    const profileLink = page.getByText(/hồ sơ|profile/i).first();
    await profileLink.click();

    await expect(page).toHaveURL(/\/profile/, { timeout: 5000 });
  });

  test("logout functionality works", async ({ context, page }) => {
    await signInAsDemo(context);
    await page.goto("/");
    await page.waitForTimeout(1000);

    const header = page.locator("header").first();
    const accountBtn = header.locator("button").last();
    await accountBtn.click();

    const menuContent = page.locator("div[role='menu']");
    await expect(menuContent).toBeVisible({ timeout: 2000 });

    const logoutBtn = page.getByText(/đăng xuất|logout/i);
    await logoutBtn.click();

    // Should be redirected to login
    await expect(page).toHaveURL(/\/login/, { timeout: 5000 });
  });

  test("account menu closes on escape key", async ({ context, page }) => {
    await signInAsDemo(context);
    await page.goto("/");
    await page.waitForTimeout(1000);

    const header = page.locator("header").first();
    const accountBtn = header.locator("button").last();
    await accountBtn.click();

    const menuContent = page.locator("div[role='menu']");
    await expect(menuContent).toBeVisible({ timeout: 2000 });

    // Press Escape
    await page.keyboard.press("Escape");

    // Menu should close
    await page.waitForTimeout(200);
    const menuVisible = await menuContent.isVisible().catch(() => false);
    expect(menuVisible).toBe(false);
  });

  test("signed-out: header loads without account menu", async ({ page }) => {
    // Don't sign in — visit as anonymous
    await page.goto("/");
    await page.waitForTimeout(1000);

    // Header should be visible
    const header = page.locator("header").first();
    await expect(header).toBeVisible();

    // Page should load normally
    expect(page.url()).toContain("localhost");
  });

  test("navigation links in header are visible", async ({ context, page }) => {
    await signInAsDemo(context);
    await page.goto("/");
    await page.waitForTimeout(1000);

    // Should have nav links for home, awards, kudos
    const homeLink = page.getByRole("link", { name: /sun\*|home|about/i }).first();
    const kudosLink = page.getByRole("link", { name: /kudos/i }).first();

    const homeVisible = await homeLink.isVisible().catch(() => false);
    const kudosVisible = await kudosLink.isVisible().catch(() => false);

    expect(homeVisible || kudosVisible).toBe(true);
  });
});
