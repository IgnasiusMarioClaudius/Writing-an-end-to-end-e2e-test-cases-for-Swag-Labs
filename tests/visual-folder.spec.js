import { test, expect } from '../sentryFixture.js';
import { SauceDemoApp } from '../pages/SauceDemoApp';

test('E2E - Verify UI rendering and data consistency for visual_user', async ({ page }) => {
  // Initialize Page Object Model
  const app = new SauceDemoApp(page);

  // 1. Execute login
  await app.login('visual_user', 'secret_sauce');
  await expect(page).toHaveURL(/.*inventory.html/);

  // 2. Verify product image correctness (Sauce Labs Backpack)
  // Expected behavior: Image source should contain the actual backpack image name.
  // Bug trap: visual_user renders a dog/broken image (sl-404.jpg) instead.
  const backpackImage = page.locator('#item_4_img_link img');
  await expect(
    backpackImage,
    'UI Rendering Bug: Product image is incorrect or broken'
  ).toHaveAttribute('src', /sauce-backpack-1200x1500/);

  // 3. Verify price consistency (Catalog vs Product Detail)
  // Step 3a: Extract the expected price from the catalog page
  const catalogPriceLocator = page.locator('.inventory_item:has-text("Sauce Labs Backpack") .inventory_item_price');
  const expectedPrice = await catalogPriceLocator.textContent();

  // Step 3b: Navigate to product detail
  await page.locator('[data-test="item-4-title-link"]').click();
  await expect(page).toHaveURL(/.*inventory-item.html/);

  // Step 3c: Assert price on detail page matches catalog
  // Bug trap: visual_user often sees randomized/mismatched prices here.
  const detailPriceLocator = page.locator('.inventory_details_price');
  await expect(
    detailPriceLocator,
    `Data Inconsistency: Detail price does not match catalog price (${expectedPrice})`
  ).toHaveText(expectedPrice);

  // 4. Verify checkout functionality availability
  await app.goToCart();
  await expect(page).toHaveURL(/.*cart.html/);

  // Expected behavior: Checkout button must be present in the DOM and visible.
  // Bug trap: visual_user has the checkout button completely hidden or removed.
  const checkoutButton = page.locator('[data-test="checkout"]');
  await expect(
    checkoutButton,
    'Critical UI Bug: Checkout button is missing from the cart page'
  ).toBeVisible();
});