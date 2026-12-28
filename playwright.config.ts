import { defineConfig } from "@playwright/test";

const endereco = "http://localhost:4173";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: endereco, locale: "pt-BR", contextOptions: { reducedMotion: "reduce" }, trace: "retain-on-failure" },
  // Testa a versão final, então rode "npm run build" antes.
  webServer: { command: "npx vite preview --port 4173 --strictPort", url: endereco },
});
