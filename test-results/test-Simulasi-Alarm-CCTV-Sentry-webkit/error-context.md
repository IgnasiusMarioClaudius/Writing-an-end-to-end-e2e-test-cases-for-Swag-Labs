# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test.spec.js >> Simulasi Alarm CCTV Sentry
- Location: tests\test.spec.js:6:5

# Error details

```
TimeoutError: locator.click: Timeout 3000ms exceeded.
Call log:
  - waiting for locator('#tombol-gaib-yang-tidak-ada')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_user
        - text: locked_out_user
        - text: problem_user
        - text: performance_glitch_user
        - text: error_user
        - text: visual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | // PERHATIKAN BARIS INI: Harus menunjuk ke file sentryFixture, BUKAN @playwright/test
  2  | // Jika sentryFixture.js ada di luar folder tests, gunakan '../sentryFixture'
  3  | // Jika sentryFixture.js ada di dalam folder tests, gunakan './sentryFixture'
  4  | import { test, expect } from '../sentryFixture'; 
  5  | 
  6  | test('Simulasi Alarm CCTV Sentry', async ({ page }) => {
  7  |   await page.goto('https://www.saucedemo.com/');
  8  |   
  9  |   // Meledakkan tes secara sengaja
> 10 |   await page.locator('#tombol-gaib-yang-tidak-ada').click({ timeout: 3000 });
     |                                                     ^ TimeoutError: locator.click: Timeout 3000ms exceeded.
  11 | });
```