import type { ProjectStatus } from "@/components/primitives/StatusMarker";
import type { Locale } from "@/i18n/config";

type Localized = Record<Locale, string>;

/** Captura real do projeto (arquivos em public/capturas/<slug>/<name>-<largura>.avif|webp). */
export type Capture = {
  name: string;
  alt: Localized;
  caption: Localized;
};

export type Project = {
  slug: string;
  name: string;
  category: Localized;
  summary: Localized;
  /** Status sempre datado (DESIGN-SPEC §10), em formato ISO. */
  status: { value: ProjectStatus; date: string };
  stack: readonly string[];
  /** Endereço público do projeto, só se existir (C2). */
  url?: string;
  /** Capturas reais; a primeira é a capa na home. */
  captures: readonly Capture[];
  /** De onde vieram as capturas e quando (evidência, C2). */
  capturedFrom: {
    kind: "public-site" | "local-run";
    date: string;
    ref: string;
  };
};

/**
 * Projetos na ordem aprovada (D5). Nenhum campo é inventado (C2); fonte de cada um:
 * - categoria e resumo: texto do próprio Rafa no BRIEFING §6.3. O inglês é tradução,
 *   revisada na Fase 5;
 * - status: Qualyt Trend, registro de Rafa na `main` (commit b869a2c, 2026-11-05);
 *   SaldoZen, README e histórico verificados em 2026-11-05 (CONTENT-INVENTORY §3.2);
 * - stack: Qualyt Trend, BRIEFING §6.3 (a conferir no repositório na Fase 4);
 *   SaldoZen, package.json verificado em 2026-11-05;
 * - endereço: Qualyt Trend, informado por Rafa e confirmado como domínio de produção do
 *   projeto na Vercel (2026-11-27). SaldoZen não tem endereço público (README: implantação
 *   planejada para a fase 9 dele; nenhum projeto na Vercel);
 * - capturas (E18): telas reais, por scripts/capture-projects.mjs. Legendas descrevem só o
 *   que aparece na imagem.
 * Funcionalidades, evidências e anos entram na Fase 4, com revisão de Rafa.
 */
export const projects: readonly Project[] = [
  {
    slug: "qualyt-trend",
    name: "Qualyt Trend",
    category: {
      pt: "E-commerce / Desenvolvimento de produto digital",
      en: "E-commerce / Digital product development",
    },
    summary: {
      pt: "Projeto de comércio eletrônico com Next.js e Supabase, trabalhando com catálogo real, estrutura de dados e experiência de compra.",
      en: "E-commerce project built with Next.js and Supabase, working with a real catalog, data structure and the shopping experience.",
    },
    status: { value: "in-progress", date: "2026-11-05" },
    stack: ["Next.js", "Supabase"],
    url: "https://qualyt-trend-mu.vercel.app",
    captures: [
      {
        name: "inicio",
        alt: {
          pt: 'Página inicial da loja Quality Trend: chamada "Sabores que chegam até você" e vitrine de produtos.',
          en: 'Quality Trend store home page: the headline "Sabores que chegam até você" and a product showcase.',
        },
        caption: {
          pt: "Página inicial: chamada principal e vitrine de produtos.",
          en: "Home page: main headline and product showcase.",
        },
      },
      {
        name: "catalogo",
        alt: {
          pt: "Catálogo da loja com todos os produtos, campo de busca, filtro por categoria e ordenação.",
          en: "Store catalog with all products, a search field, a category filter and sorting.",
        },
        caption: {
          pt: "Catálogo: todos os produtos, com busca, filtro por categoria e ordenação.",
          en: "Catalog: all products, with search, category filter and sorting.",
        },
      },
      {
        name: "produto",
        alt: {
          pt: "Página de um queijo, com preço por quilo, variação, quantidade e botão de adicionar ao carrinho.",
          en: "A cheese product page, with price per kilo, variation, quantity and an add-to-cart button.",
        },
        caption: {
          pt: "Página de produto: preço, variação, quantidade e carrinho.",
          en: "Product page: price, variation, quantity and cart.",
        },
      },
      {
        name: "inicio-celular",
        alt: {
          pt: "Página inicial da loja no celular.",
          en: "Store home page on a phone.",
        },
        caption: {
          pt: "Página inicial no celular.",
          en: "Home page on a phone.",
        },
      },
    ],
    capturedFrom: {
      kind: "public-site",
      date: "2026-11-27",
      ref: "https://qualyt-trend-mu.vercel.app",
    },
  },
  {
    slug: "saldozen",
    name: "SaldoZen",
    category: {
      pt: "Finanças pessoais / Aplicação web",
      en: "Personal finance / Web application",
    },
    summary: {
      pt: "Plataforma pessoal de organização financeira, com foco em estruturação de dados, segurança e experiência de uso.",
      en: "Personal financial organization platform, focused on data structure, security and user experience.",
    },
    status: { value: "in-progress", date: "2026-11-05" },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    captures: [
      {
        name: "inicio",
        alt: {
          pt: 'Página inicial do SaldoZen: apresentação do projeto e o painel "Situação atual", com a fundação técnica concluída e login e banco de dados planejados.',
          en: 'SaldoZen home page: project introduction and the "Situação atual" (current status) panel, with the technical foundation done and login and database planned.',
        },
        caption: {
          pt: "Página inicial: apresentação e situação atual do projeto.",
          en: "Home page: introduction and current project status.",
        },
      },
      {
        name: "previa-do-painel",
        alt: {
          pt: "Prévia do painel com os indicadores ainda sem dados e os módulos planejados.",
          en: "Dashboard preview with indicators still without data, and the planned modules.",
        },
        caption: {
          pt: "Prévia do painel: estrutura demonstrativa, ainda sem dados, e os módulos planejados.",
          en: "Dashboard preview: a demonstration structure, still without data, and the planned modules.",
        },
      },
      {
        name: "inicio-celular",
        alt: {
          pt: "Página inicial do SaldoZen no celular.",
          en: "SaldoZen home page on a phone.",
        },
        caption: {
          pt: "Página inicial no celular.",
          en: "Home page on a phone.",
        },
      },
    ],
    capturedFrom: {
      kind: "local-run",
      date: "2026-11-27",
      ref: "0736a23",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
