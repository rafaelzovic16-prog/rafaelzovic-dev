import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { projects } from "@/content/projects";
import { projectPath } from "@/i18n/routes";
import { auditLayout, walkFocus } from "./auditoria";
import { matrix } from "./matriz";

/*
 * Projetos (correção obrigatória E18): cada projeto tem "Ver detalhes" e, quando existe
 * endereço público, "Visitar site ↗"; a página do projeto mostra a galeria de capturas reais.
 * Testa links, abertura das prévias, teclado, mobile e acessibilidade, em PT e EN.
 */
const locales = [
  {
    locale: "pt",
    home: "/",
    details: "Ver detalhes",
    visit: "Visitar site",
    demo: "Demo não publicada",
    repo: "Repositório privado",
    back: "Projetos",
  },
  {
    locale: "en",
    home: "/en",
    details: "View details",
    visit: "Visit site",
    demo: "Demo not published",
    repo: "Private repository",
    back: "Projects",
  },
] as const;

async function open(page: Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
}

for (const l of locales) {
  for (const project of projects) {
    const path = projectPath(l.locale, project.slug);

    test(`"Ver detalhes" e capa levam à página do projeto · ${project.name} · ${l.locale}`, async ({
      page,
    }) => {
      for (const width of [400, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await open(page, l.home);
        const article = page.locator("main article", { hasText: project.name });
        await article
          .getByRole("link", {
            name: new RegExp(`${l.details}.*${project.name}`),
          })
          .click();
        await expect(page).toHaveURL(path);
        await expect(page.locator("h1")).toHaveText(project.name);
        // A capa (imagem) leva ao mesmo lugar.
        await open(page, l.home);
        await page
          .locator(`main article a[href="${path}"][tabindex="-1"]`)
          .click();
        await expect(page).toHaveURL(path);
      }
    });

    test(`página do projeto · ${project.name} · ${l.locale}`, async ({
      page,
      request,
    }) => {
      await open(page, path);
      await expect(page.locator("h1")).toHaveText(project.name);
      await expect(page.locator("main")).toContainText(
        project.category[l.locale],
      );
      await expect(page.locator("main")).toContainText(l.repo);

      // Ação principal: site real quando existe; sem endereço, o texto aprovado (§10).
      if (project.url) {
        const visit = page.getByRole("link", { name: new RegExp(l.visit) });
        await expect(visit).toHaveAttribute("href", project.url);
        await expect(visit).toHaveAttribute("target", "_blank");
        await expect(visit).toHaveAttribute("rel", /noopener/);
      } else {
        await expect(page.locator("main")).toContainText(l.demo);
        await expect(
          page.getByRole("link", { name: new RegExp(l.visit) }),
        ).toHaveCount(0);
      }
      // C1: nenhum link para os repositórios privados.
      await expect(
        page.locator('a[href*="github.com/rafaelzovic16-prog/"]'),
      ).toHaveCount(0);

      // Galeria: uma figura por captura, com legenda numerada, imagem carregada e texto
      // alternativo; cada imagem abre em tamanho original.
      const figures = page.locator("main figure");
      await expect(figures).toHaveCount(project.captures.length);
      for (const [i, capture] of project.captures.entries()) {
        const figure = figures.nth(i);
        await figure.scrollIntoViewIfNeeded();
        await expect(figure.locator("figcaption")).toContainText(
          `Fig. ${i + 1} — ${capture.caption[l.locale]}`,
        );
        const image = figure.locator("img");
        await expect(image).toHaveAttribute("alt", capture.alt[l.locale]);
        await expect
          .poll(() =>
            image.evaluate((img: HTMLImageElement) => img.naturalWidth),
          )
          .toBeGreaterThan(0);
        const href = await figure.locator("a").getAttribute("href");
        const response = await request.get(href!);
        expect(response.status()).toBe(200);
        expect(response.headers()["content-type"]).toBe("image/webp");
      }

      // "← Projetos" volta para a seção de projetos da home.
      await page
        .getByRole("link", { name: l.back, exact: true })
        .first()
        .click();
      await expect(page).toHaveURL(
        new RegExp(`${l.home === "/" ? "/" : "/en"}#`),
      );
    });
  }
}

test("o endereço do Qualyt Trend responde", async ({ playwright }) => {
  const qualyt = projects.find((project) => project.slug === "qualyt-trend")!;
  // O cliente HTTP do Playwright não lê HTTPS_PROXY: usa o proxy só onde ele existe (ambiente
  // de desenvolvimento com rede restrita). No CI, a requisição é direta.
  const proxy = process.env.HTTPS_PROXY;
  const request = await playwright.request.newContext(
    proxy ? { proxy: { server: proxy } } : {},
  );
  const response = await request.get(qualyt.url!, { timeout: 30_000 });
  expect(response.status()).toBe(200);
  // A página real da loja (a marca exibida no site é "Quality Trend").
  expect(await response.text()).toContain("Quality Trend");
  await request.dispose();
});

/* Layout em toda a matriz (as mesmas verificações da home e do /specimen). */
for (const project of projects) {
  for (const viewport of matrix) {
    test(`layout ${project.slug} · ${viewport.width} × ${viewport.height}`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await open(page, projectPath("pt", project.slug));
      const report = await page.evaluate(auditLayout, "");
      expect(report.pageWidth).toBeLessThanOrEqual(viewport.width);
      expect(report.outside).toEqual([]);
      expect(report.textOverflow).toEqual([]);
      expect(report.overlaps).toEqual([]);
      expect(report.smallTargets).toEqual([]);
    });
  }
}

for (const viewport of [
  { width: 400, height: 766 },
  { width: 1440, height: 900 },
]) {
  for (const project of projects) {
    test(`teclado na página ${project.slug} · ${viewport.width}`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await open(page, projectPath("pt", project.slug));
      const total = await page
        .locator('a[href]:visible:not([tabindex="-1"]), button:visible')
        .count();
      for (const focus of await walkFocus(page, total)) {
        expect.soft(focus.outline, `foco em "${focus.name}"`).toBe("solid 2px");
        expect.soft(focus.visible, `"${focus.name}" visível`).toBe(true);
      }
    });

    for (const l of locales) {
      test(`axe na página ${project.slug} · ${l.locale} · ${viewport.width}`, async ({
        page,
      }) => {
        await page.setViewportSize(viewport);
        await open(page, projectPath(l.locale, project.slug));
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        expect(
          results.violations.map(
            (violation) =>
              `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(", ")}`,
          ),
        ).toEqual([]);
      });
    }
  }
}
