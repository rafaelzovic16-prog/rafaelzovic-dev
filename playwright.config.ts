import { defineConfig, devices } from "@playwright/test";
import { galaxyA15Chrome } from "./tests/e2e/devices";
import { PORT, PREVIEW_PORT } from "./tests/e2e/servers";

const baseURL = `http://localhost:${PORT}`;

/*
 * Os testes E2E rodam contra o build de produção: execute `npm run build` antes.
 * Projetos: Chromium desktop, o Galaxy A15 de Rafa no Chrome, com valores medidos no
 * aparelho (E11; docs/VALIDATION.md §3.3), e, no CI, WebKit para a primeira dobra (Fase 3).
 */

/*
 * Os testes do /specimen e do sistema visual definem as próprias larguras (e o perfil medido do
 * Galaxy A15); não precisam rodar em cada aparelho. As capturas só rodam quando pedidas.
 */
const deviceProject = {
  testIgnore:
    /(specimen|sistema-visual|responsivo|home|projetos|capturas)\.spec\.ts$/,
};
export default defineConfig({
  testDir: "tests/e2e",
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium-desktop",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "galaxy-a15-chrome",
      ...deviceProject,
      use: galaxyA15Chrome.barrasVisiveis,
    },
    {
      name: "galaxy-a15-chrome-barra-recolhida",
      ...deviceProject,
      use: galaxyA15Chrome.barraRecolhida,
    },
    {
      name: "galaxy-a15-chrome-horizontal",
      ...deviceProject,
      use: galaxyA15Chrome.horizontal,
    },
    // WebKit (motor do Safari) só no CI, onde é instalado (VALIDATION §3.2): primeira dobra
    // nos perfis de iPhone e no desktop. Não está instalado no ambiente de desenvolvimento.
    ...(process.env.CI
      ? [
          {
            name: "webkit",
            testMatch: /home\.spec\.ts$/,
            grep: /primeira dobra/,
            use: { browserName: "webkit" as const },
          },
        ]
      : []),
  ],
  // Sem --hostname: com o servidor preso a 127.0.0.1, o `next start` encaminha as reescritas
  // internas do proxy para um endereço em que não escuta, e a resposta 404 nunca chega.
  // Isso é específico do servidor próprio do Next; na Vercel as reescritas são da plataforma.
  webServer: [
    {
      // Como em produção: sem VERCEL_ENV, as ferramentas de preview ficam ocultas.
      command: `npm run start -- --port ${PORT}`,
      url: baseURL,
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
    {
      command: `npm run start -- --port ${PREVIEW_PORT}`,
      url: `http://localhost:${PREVIEW_PORT}`,
      env: { VERCEL_ENV: "preview" },
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
  ],
});
