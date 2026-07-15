import * as Sentry from '@sentry/node';

// Nyalakan Sentry dengan DSN hardcode & mode cerewet (debug: true)
Sentry.init({
  dsn: 'https://6b0bf71f9fc3e2ea50816b174803ea5b@o4511710095212544.ingest.us.sentry.io/4511726124400640',
  debug: true,
});

console.log("🚀 Mencoba mengirim error ke Sentry...");

// Buat error palsu murni
Sentry.captureException(new Error("Ini ledakan tes MURNI tanpa Playwright"));

// Memaksa sistem menunggu 3 detik agar data benar-benar terbang
await Sentry.flush(3000);

console.log("✅ Skrip selesai dijalankan!");