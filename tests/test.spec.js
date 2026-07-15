// PERHATIKAN BARIS INI: Harus menunjuk ke file sentryFixture, BUKAN @playwright/test
// Jika sentryFixture.js ada di luar folder tests, gunakan '../sentryFixture'
// Jika sentryFixture.js ada di dalam folder tests, gunakan './sentryFixture'
import { test, expect } from '../sentryFixture'; 

test('Simulasi Alarm CCTV Sentry', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  
  // Meledakkan tes secara sengaja
  await page.locator('#tombol-gaib-yang-tidak-ada').click({ timeout: 3000 });
});