import { test, expect } from "@playwright/test";

test.describe("Cart Functionality", () => {
  test("should persist cart across page refresh", async ({ page }) => {
    // Go to product detail
    await page.goto("/product/1/details");
    await page.waitForSelector("button", { timeout: 10000 });
    
    // Add to cart
    await page.getByText("Add to My Cart").click();
    await page.waitForSelector(".cart-footer", { timeout: 5000 });
    
    // Refresh page
    await page.reload();
    
    // Cart should still show
    await expect(page.locator(".cart-footer")).toBeVisible();
  });

  test("should display correct item count in cart", async ({ page }) => {
    // Clear localStorage first
    await page.goto("/");
    await page.evaluate(() => localStorage.clear());
    
    // Go to product detail and add item
    await page.goto("/product/1/details");
    await page.waitForSelector("button", { timeout: 10000 });
    
    await page.getByText("Add to My Cart").click();
    await page.waitForSelector(".cart-footer", { timeout: 5000 });
    
    // Check item count
    await expect(page.getByText("1 item in cart")).toBeVisible();
    
    // Add same item again
    await page.waitForTimeout(2100); // Wait for button to reset
    await page.getByText("Add to My Cart").click();
    
    // Check updated count
    await expect(page.getByText("2 items in cart")).toBeVisible();
  });

  test("should display total price in cart", async ({ page }) => {
    await page.goto("/product/1/details");
    await page.waitForSelector("button", { timeout: 10000 });
    
    await page.getByText("Add to My Cart").click();
    await page.waitForSelector(".cart-footer", { timeout: 5000 });
    
    // Check that total amount is displayed
    await expect(page.getByText("Total Amount")).toBeVisible();
  });
});
