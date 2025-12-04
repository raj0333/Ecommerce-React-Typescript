import { test, expect } from "@playwright/test";

test.describe("Home Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should display the page title", async ({ page }) => {
    await expect(page.locator("h1")).toContainText("Discover Products");
  });

  test("should display product grid", async ({ page }) => {
    // Wait for products to load
    await page.waitForSelector(".product-card", { timeout: 10000 });
    
    // Check that products are displayed
    const products = await page.locator(".product-card").count();
    expect(products).toBeGreaterThan(0);
  });

  test("should navigate to product detail page when clicking a product", async ({ page }) => {
    // Wait for products to load
    await page.waitForSelector(".product-card", { timeout: 10000 });
    
    // Click the first product
    await page.locator(".product-card").first().click();
    
    // Check URL changed to product detail
    await expect(page).toHaveURL(/\/product\/\d+\/details/);
  });

  test("should display header with logo", async ({ page }) => {
    await expect(page.locator("header")).toBeVisible();
    await expect(page.getByText("ShopHub")).toBeVisible();
  });
});
