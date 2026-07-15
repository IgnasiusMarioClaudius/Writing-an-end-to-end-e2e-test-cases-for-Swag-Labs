import { test as base } from '@playwright/test';
import * as Sentry from '@sentry/node';

// 1. INISIALISASI SENTRY
Sentry.init({
  dsn: 'https://6b0bf71f9fc3e2ea50816b174803ea5b@o4511710095212544.ingest.us.sentry.io/4511726124400640',
  tracesSampleRate: 1.0,
  debug: true, // NYALAKAN LAGI AGAR SENTRY BISA LAPOR DI TERMINAL
});

// 2. FIXTURE PLAYWRIGHT
export const test = base.extend({
  page: async ({ page, browserName }, use, testInfo) => {
    
    // PELACAK 1: Akan muncul di terminal jika file ini benar-benar dijalankan
    console.log(`\n[AKTIF] Mengawasi tes: ${testInfo.title} di browser ${browserName}`);
    
    Sentry.setTag('browser', browserName);
    Sentry.setTag('test_title', testInfo.title);

    await use(page);

    // PELACAK 2: Akan muncul setelah tes selesai/gagal
    console.log(`[CEK] Status tes: ${testInfo.status}`);

    if (testInfo.status !== testInfo.expectedStatus) {
      console.log('[ACTION] Memotret Error dan Mengirim ke Sentry...');
      
      const screenshot = await page.screenshot({ timeout: 5000 });

      Sentry.withScope((scope) => {
        scope.addAttachment({
          filename: 'error-screenshot.png',
          data: screenshot,
          contentType: 'image/png',
        });
        
        const errorMessage = testInfo.error?.message || 'Tes gagal';
        Sentry.captureException(new Error(`[TEST FAILED] ${testInfo.title} \n ${errorMessage}`));
      });

      await Sentry.flush(5000);
      console.log('[BERHASIL] Data telah dikirim!');
    }
  },
});

export const expect = base.expect;