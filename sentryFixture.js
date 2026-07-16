import { test as base } from '@playwright/test';
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
  debug: true,
});

export const test = base.extend({
  page: async ({ page, browserName }, use, testInfo) => {
    
    console.log(`\n Supervise tests: ${testInfo.title} di browser ${browserName}`);
    
    Sentry.setTag('browser', browserName);
    Sentry.setTag('test_title', testInfo.title);

    await use(page);

    console.log(`[CEK] Status tes: ${testInfo.status}`);

    if (testInfo.status !== testInfo.expectedStatus) {
      console.log('Photographing Error and send to Sentry...');
      
      const screenshot = await page.screenshot({ timeout: 5000 });

      Sentry.withScope((scope) => {
        scope.addAttachment({
          filename: 'error-screenshot.png',
          data: screenshot,
          contentType: 'image/png',
        });
        
        scope.setFingerprint([testInfo.title]);
        
        const errorMessage = testInfo.error?.message || 'Test Failed';
        Sentry.captureException(new Error(`TEST FAILED ${testInfo.title} \n ${errorMessage}`));
      });

      await Sentry.flush(5000);
      console.log('Succeed');
    }
  },
});

export const expect = base.expect;