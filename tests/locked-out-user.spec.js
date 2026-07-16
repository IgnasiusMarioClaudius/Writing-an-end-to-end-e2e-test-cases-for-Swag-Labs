import { test, expect } from '../sentryFixture.js'; 
import { SauceDemoApp } from '../pages/SauceDemoApp';

test('E2E - Verify login prevention and error handling for locked_out_user', async ({ page }) => {
  // Initialize Page Object Model
  const app = new SauceDemoApp(page);

  // 1. Execute login attempt with locked-out credentials
  await app.login('locked_out_user', 'secret_sauce');

  // 2. Assert navigation block (Sentry Trigger)
  // Expected behavior: System should block navigation and show an error message.
  // Bug trap: We expect it to reach the inventory page. Since it won't, 
  // it will timeout after 5000ms and trigger a report to our Sentry dashboard.
  await expect(
    page,
    'Security Error: Locked out user bypassed the login gateway or caused an unexpected timeout.'
  ).toHaveURL(/.*inventory.html/, { timeout: 5000 });
});