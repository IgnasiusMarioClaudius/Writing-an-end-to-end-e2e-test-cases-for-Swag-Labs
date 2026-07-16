import { test, expect } from '../sentryFixture.js';
import { SauceDemoApp } from '../pages/SauceDemoApp';

test('E2E - Verify functional bugs for problem_user', async ({ page }) => {
  // Initialize Page Object Model
  const app = new SauceDemoApp(page);

  // 1. Execute login
  await app.login('problem_user', 'secret_sauce');
  await expect(
    page,
    'Navigation Error: Failed to reach the inventory page after login.'
  ).toHaveURL(/.*inventory.html/);

  // 2. Interact with sorting functionality
  // Note: problem_user has a bug where sorting selection is ignored by the system.
  const sortDropdown = page.locator('[data-test="product-sort-container"]');
  await sortDropdown.selectOption('za');
  await sortDropdown.selectOption('lohi');
  await sortDropdown.selectOption('hilo');

  // 3. Add items to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
  await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();

  // 4. Navigate to cart and initiate checkout
  await app.goToCart();
  await page.locator('[data-test="checkout"]').click();

  // 5. Fill customer information form
  await page.locator('[data-test="firstName"]').fill('Alex');
  await page.locator('[data-test="lastName"]').fill('Smith');
  await page.locator('[data-test="postalCode"]').fill('12345');
  
  await page.locator('[data-test="continue"]').click();

  // 6. Assert checkout progression (Bug Trap)
  // Expected behavior: Form submission successfully navigates to checkout step two.
  // Bug trap: problem_user has a bug that clears the Last Name field, preventing navigation.
  await expect(
    page,
    'Form Validation Error: problem_user failed to proceed past the customer information form.'
  ).toHaveURL(/.*checkout-step-two.html/, { timeout: 5000 });
});