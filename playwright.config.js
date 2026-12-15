// Configurează dosarul de teste, URL-ul de bază și serverul web pentru Playwright.

const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  // Găsește testele de browser în dosarul tests/.
  testDir: "./tests",
  // Rezolvă URL-urile relative ale paginilor față de adresa locală Vite.
  use: {
    baseURL: "http://127.0.0.1:4174",
    // În container, CHROMIUM_EXECUTABLE_PATH indică chromium-ul de sistem
    // al Alpine (Chromium-ul descărcat de Playwright vizează glibc, pe care
    // musl Alpine nu îl poate rula). Nedefinit pe gazdă: se folosește
    // chromium-ul descărcat.
    ...(process.env.CHROMIUM_EXECUTABLE_PATH
      ? { launchOptions: { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } }
      : {}),
  },
  // Pornește Vite pentru rularea testelor și îl refolosește local când este
  // posibil.
  webServer: {
    command: "corepack yarn dev --host 127.0.0.1 --port 4174 --strictPort",
    url: "http://127.0.0.1:4174/",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
