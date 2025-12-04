import { test, expect } from "@playwright/test";

test.describe("Product Detail Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/product/1/details");
  });

  test("should display product details", async ({ page }) => {
    // Wait for product to load
    await page.waitForSelector("h1", { timeout: 10000 });
    
    // Check product title exists
    const title = await page.locator("h1").textContent();
    expect(title).toBeTruthy();
  });

  test("should display Add to Cart button", async ({ page }) => {
    await page.waitForSelector("button", { timeout: 10000 });
    await expect(page.getByText("Add to My Cart")).toBeVisible();
  });

  test("should add item to cart when clicking Add to Cart", async ({ page }) => {
    await page.waitForSelector("button", { timeout: 10000 });
    
    // Click Add to Cart
    await page.getByText("Add to My Cart").click();
    
    // Check success state
    await expect(page.getByText("Added to Cart!")).toBeVisible();
    
    // Check cart footer appears
    await expect(page.locator(".cart-footer")).toBeVisible();
  });

  test("should have back navigation link", async ({ page }) => {
    await expect(page.getByText("Back to Products")).toBeVisible();
  });

  test("should navigate back to home when clicking back link", async ({ page }) => {
    await page.getByText("Back to Products").click();
    await expect(page).toHaveURL("/");
  });
});
