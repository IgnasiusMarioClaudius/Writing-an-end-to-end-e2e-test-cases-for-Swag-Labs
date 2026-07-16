import { test, expect } from '../sentryFixture.js';
import { SauceDemoApp } from '../pages/SauceDemoApp';

test('E2E - Verify performance SLA for login process', async ({ page }) => {
  // Initialize Page Object Model
  const app = new SauceDemoApp(page);

  // 1. Measure login response time
  const startTime = Date.now();

  // Execute login via POM
  await app.login('performance_glitch_user', 'secret_sauce');
  
  // Wait for the next page to fully load to ensure accurate measurement
  await page.waitForURL(/.*inventory.html/);

  const endTime = Date.now();
  const loginDuration = endTime - startTime;

  console.log(`[PERFORMANCE] Login duration: ${loginDuration} ms`);

  // 2. Assert performance SLA (Max limit: 2000ms)
  expect(
    loginDuration, 
    `SLA Violation: Login took ${loginDuration}ms, exceeding the 2000ms limit.`
  ).toBeLessThan(2000);

  // 3. Verify post-login functionalities
  await page.locator('[data-test="product-sort-container"]').selectOption('za');
  
  await page.locator('[data-test="item-4-title-link"]').click();
  await expect(page).toHaveURL(/.*inventory-item.html/);
  
  await page.locator('[data-test="add-to-cart"]').click();
  
  // Navigate to cart via POM
  await app.goToCart();
  await expect(page).toHaveURL(/.*cart.html/);
});