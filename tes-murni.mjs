import * as Sentry from "@sentry/node";

// 1. Kita nyalakan mesin Sentry langsung dengan DSN Anda
Sentry.init({
  dsn: "https://d307fa96178b9724dabe62d076270566@o4511710095212544.ingest.us.sentry.io/4511737236684800",
});

console.log("Memicu ledakan murni...");

// 2. Kita lempar bom error manual
Sentry.captureException(new Error("BOOM! Ini ledakan tes murni untuk E2E Project!"));

// 3. Kita paksa Sentry menunggu 2 detik agar datanya benar-benar terbang ke server
await Sentry.close(2000);

console.log("Ledakan murni sukses dikirim ke satelit Sentry! 🚀");