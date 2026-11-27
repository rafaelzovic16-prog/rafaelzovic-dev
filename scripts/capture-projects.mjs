/*
 * Capturas reais dos projetos (Fase 3, correção obrigatória E18). Nada é simulado: cada
 * imagem é a tela do próprio projeto, aberta num navegador.
 *
 * - Qualyt Trend: site público (QUALYT_URL, padrão https://qualyt-trend-mu.vercel.app).
 * - SaldoZen: sem endereço público. A aplicação é executada localmente a partir do próprio
 *   repositório (somente leitura) e o endereço local vai em SALDOZEN_URL.
 *
 * Uso, na raiz do repositório:
 *   SALDOZEN_URL=http://localhost:3200 node scripts/capture-projects.mjs
 * Saída: originais PNG em assets/capturas/<projeto>/ (fora do Git). Depois,
 * `python3 scripts/build-images.py` gera as versões otimizadas em public/capturas/.
 */
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const QUALYT_URL =
  process.env.QUALYT_URL ?? "https://qualyt-trend-mu.vercel.app";
const SALDOZEN_URL = process.env.SALDOZEN_URL;
if (!SALDOZEN_URL) {
  console.error("Defina SALDOZEN_URL com o endereço local do SaldoZen.");
  process.exit(1);
}

const desktop = {
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
};
const mobile = {
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
};

/** Primeira tela de cada página; `section` captura só um trecho identificado da página. */
const shots = [
  {
    project: "qualyt-trend",
    name: "inicio",
    url: `${QUALYT_URL}/`,
    ...desktop,
  },
  {
    project: "qualyt-trend",
    name: "catalogo",
    url: `${QUALYT_URL}/produtos`,
    ...desktop,
  },
  {
    project: "qualyt-trend",
    name: "produto",
    url: `${QUALYT_URL}/produtos`,
    // Primeiro produto do catálogo, seguindo o link real da página.
    follow: 'a[href^="/produto/"]',
    ...desktop,
  },
  {
    project: "qualyt-trend",
    name: "inicio-celular",
    url: `${QUALYT_URL}/`,
    ...mobile,
  },
  { project: "saldozen", name: "inicio", url: `${SALDOZEN_URL}/`, ...desktop },
  {
    project: "saldozen",
    name: "previa-do-painel",
    url: `${SALDOZEN_URL}/`,
    section: "#titulo-previa",
    ...desktop,
  },
  {
    project: "saldozen",
    name: "inicio-celular",
    url: `${SALDOZEN_URL}/`,
    ...mobile,
  },
];

/*
 * O site da Qualyt Trend abre um aviso de boas-vindas com o nome completo e um WhatsApp de
 * contato. Ele é fechado como um visitante faria ("Entendi, continuar") antes de cada captura:
 * nome público e WhatsApp ainda são decisões pendentes de Rafa (CONTENT-INVENTORY).
 */
async function dismissNotice(page) {
  const button = page.getByRole("button", { name: /Entendi, continuar/i });
  if (await button.isVisible().catch(() => false)) {
    await button.click();
    await page
      .locator("dialog[open]")
      .waitFor({ state: "detached" })
      .catch(() => {});
    await page.waitForTimeout(400);
  }
}

const browser = await chromium.launch();
for (const { project, name, url, follow, section, ...options } of shots) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await dismissNotice(page);
  if (follow) {
    // Abre o endereço real do primeiro link correspondente (o clique pode ser interceptado).
    const href = await page.locator(follow).first().getAttribute("href");
    await page.goto(new URL(href, page.url()).href, {
      waitUntil: "networkidle",
    });
    await dismissNotice(page);
  }
  await page.evaluate(() => document.fonts.ready);
  mkdirSync(`assets/capturas/${project}`, { recursive: true });
  const path = `assets/capturas/${project}/${name}.png`;
  if (section) {
    // O trecho começa no título da seção e vai até o fim da primeira tela a partir dele.
    const heading = page.locator(section);
    await heading.scrollIntoViewIfNeeded();
    const box = await heading.boundingBox();
    await page.evaluate((y) => window.scrollBy(0, y - 32), box.y);
    await page.screenshot({ path });
  } else {
    await page.screenshot({ path });
  }
  console.log(`${path} ← ${page.url()}`);
  await context.close();
}
await browser.close();
