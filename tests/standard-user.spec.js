import { test, expect } from '../sentryFixture.js';
import { SauceDemoApp } from '../pages/SauceDemoApp';

test('E2E - Verify complete checkout process for standard_user (Happy Path)', async ({ page }) => {
  // Initialize Page Object Model
  const app = new SauceDemoApp(page);

  // 1. Execute login and verify navigation
  await app.login('standard_user', 'secret_sauce');
  await expect(
    page,
    'Navigation Error: Failed to reach the inventory page after login.'
  ).toHaveURL(/.*inventory.html/); 

  // 2. Add items to cart and verify cart contents
  await app.addItemsToCart();
  await app.goToCart();
  
  await expect(
    page.locator('.cart_item'),
    'Cart Error: Number of items in cart does not match the expected count (2).'
  ).toHaveCount(2); 

  // 3. Process checkout step one (Customer Information)
  await app.proceedToCheckout('Alex', 'Tamvan', '145321');
  await expect(
    page,
    'Navigation Error: Failed to reach checkout overview page.'
  ).toHaveURL(/.*checkout-step-two.html/); 

  // 4. Finish order and verify completion status
  await app.finishOrder();
  
  const completeHeader = page.locator('[data-test="complete-header"]');
  await expect(
    completeHeader,
    'Order Completion Error: Success message is missing or incorrect.'
  ).toHaveText('Thank you for your order!');
});