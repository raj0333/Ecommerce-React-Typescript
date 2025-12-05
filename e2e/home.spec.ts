import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display the store header', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('StyleStore');
  });

  test('should display the hero section', async ({ page }) => {
    await expect(page.locator('h2')).toContainText('Discover Our Collection');
  });

  test('should load and display products', async ({ page }) => {
    // Wait for products to load
    await page.waitForSelector('.product-card', { timeout: 10000 });
    
    // Check that products are displayed
    const products = page.locator('.product-card');
    await expect(products).toHaveCount(20); // fakestoreapi returns 20 products
  });

  test('should navigate to product detail page when clicking a product', async ({ page }) => {
    await page.waitForSelector('.product-card', { timeout: 10000 });
    
    // Click the first product
    await page.locator('.product-card').first().click();
    
    // Verify URL changed to product detail page
    await expect(page).toHaveURL(/\/product\/\d+\/details/);
  });
});

test.describe('Product Detail Page', () => {
  test('should display product details', async ({ page }) => {
    await page.goto('/product/1/details');
    
    // Wait for content to load
    await page.waitForSelector('h1', { timeout: 10000 });
    
    // Check that add to cart button exists
    await expect(page.getByRole('button', { name: /Add to My Cart/i })).toBeVisible();
  });

  test('should have back navigation link', async ({ page }) => {
    await page.goto('/product/1/details');
    
    const backLink = page.getByRole('link', { name: /Back to Products/i });
    await expect(backLink).toBeVisible();
    
    await backLink.click();
    await expect(page).toHaveURL('/');
  });

  test('should add product to cart', async ({ page }) => {
    await page.goto('/product/1/details');
    
    // Wait for product to load
    await page.waitForSelector('button', { timeout: 10000 });
    
    // Click add to cart
    await page.getByRole('button', { name: /Add to My Cart/i }).click();
    
    // Verify button changes to "Added to Cart"
    await expect(page.getByRole('button', { name: /Added to Cart/i })).toBeVisible();
    
    // Verify cart footer appears
    await expect(page.locator('.cart-footer')).toBeVisible();
  });
});

test.describe('Cart Functionality', () => {
  test('should persist cart across page navigation', async ({ page }) => {
    // Add item to cart
    await page.goto('/product/1/details');
    await page.waitForSelector('button', { timeout: 10000 });
    await page.getByRole('button', { name: /Add to My Cart/i }).click();
    
    // Navigate to home
    await page.getByRole('link', { name: /Back to Products/i }).click();
    
    // Verify cart still shows item
    await expect(page.locator('.cart-footer')).toBeVisible();
  });

  test('should show correct total when multiple items added', async ({ page }) => {
    // Add first item
    await page.goto('/product/1/details');
    await page.waitForSelector('button', { timeout: 10000 });
    await page.getByRole('button', { name: /Add to My Cart/i }).click();
    
    // Go back and add another item
    await page.goto('/product/2/details');
    await page.waitForSelector('button', { timeout: 10000 });
    await page.getByRole('button', { name: /Add to My Cart/i }).click();
    
    // Verify cart shows 2 items
    await expect(page.locator('.cart-footer')).toContainText('2 items');
  });
});
