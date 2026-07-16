import { test, expect } from '../sentryFixture.js';
import { SauceDemoApp } from '../pages/SauceDemoApp';

test('E2E - Verify UI rendering and functional bugs for error_user', async ({ page }) => {
  // Initialize Page Object Model
  const app = new SauceDemoApp(page);

  // 1. Execute login
  await app.login('error_user', 'secret_sauce');
  await expect(page).toHaveURL(/.*inventory.html/);

  // 2. Verify sorting functionality
  // Expected behavior: Sorting applies without triggering JavaScript dialogs.
  // Bug trap: If the system throws an alert dialog, force the test to fail.
  page.once('dialog', dialog => {
    throw new Error(`[UI BUG] Unexpected dialog intercepted during sorting: ${dialog.message()}`);
  });
  
  await page.locator('[data-test="product-sort-container"]').selectOption('za');

  // 3. Verify product description rendering on item detail page
  await page.locator('[data-test="item-4-title-link"]').click();
  await expect(page).toHaveURL(/.*inventory-item.html/);

  // Expected behavior: Product description must be visible and not empty.
  // Bug trap: Will fail here because error_user sees a blank/missing description.
  const itemDescription = page.locator('[data-test="inventory-item-desc"]');
  await expect(
    itemDescription,
    'UI Rendering Error: Product description is missing or empty'
  ).not.toBeEmpty();

  // 4. Verify checkout navigation
  // Note: Playwright follows a "fail-fast" protocol. If the test fails at step 2 or 3, 
  // it will stop and report to Sentry immediately without running this step.
  await app.goToCart();
  await page.locator('[data-test="checkout"]').click();
  
  // Expected behavior: Clicking checkout successfully navigates to step one.
  // Bug trap: Will timeout/fail if the page jumps and prevents navigation.
  await expect(
    page,
    'Navigation Error: Unable to proceed to checkout page'
  ).toHaveURL(/.*checkout-step-one.html/, { timeout: 3000 });
});