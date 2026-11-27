import { describe, expect, it } from "vitest";
import { capabilityAreas } from "@/content/capabilities";
import { projects } from "@/content/projects";
import { dictionaries } from "@/i18n/dictionaries";

/*
 * Linguagem honesta (Briefing §6.4, §15.4; ARCHITECTURE §5; VALIDATION §1.1): os textos do
 * site, em PT e EN, não usam termos de senioridade nem de exagero. O posicionamento é
 * "em formação", com o objetivo de se tornar Software Engineer: "Engineer" é permitido.
 * A comparação ignora maiúsculas e acentos, e casa palavras ou expressões inteiras.
 */
const forbidden = [
  // Senioridade e títulos que o posicionamento não sustenta.
  "sênior",
  "senior",
  "pleno",
  "especialista",
  "expert",
  "experiente",
  "experienced",
  "seasoned",
  "veterano",
  "veteran",
  "líder técnico",
  "tech lead",
  "lead developer",
  "arquiteto de software",
  "software architect",
  "anos de experiência",
  "years of experience",
  // Exagero e clichês (o briefing cita "sou apaixonado por tecnologia").
  "apaixonado",
  "apaixonada",
  "passionate",
  "ninja",
  "rockstar",
  "guru",
  "gênio",
  "genius",
  "o melhor",
  "the best",
  "world-class",
  "de classe mundial",
  "líder de mercado",
  "referência no mercado",
  "revolucionário",
  "revolutionary",
  "inovador",
  "innovative",
  "disruptivo",
  "disruptive",
  "cutting-edge",
  "de ponta",
  "excelência",
  "excellence",
];

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object")
    return Object.values(value).flatMap(strings);
  return [];
}

const texts = [
  ...strings(dictionaries),
  ...strings(
    projects.map(({ name, category, summary }) => ({
      name,
      category,
      summary,
    })),
  ),
  ...capabilityAreas,
];

describe("linguagem dos textos do site", () => {
  it("há textos para verificar nos dois idiomas", () => {
    expect(texts.length).toBeGreaterThan(50);
  });

  for (const term of forbidden) {
    it(`não usa "${term}"`, () => {
      const pattern = new RegExp(
        `(^|[^\\p{L}])${normalize(term)}($|[^\\p{L}])`,
        "u",
      );
      const found = texts.filter((text) => pattern.test(normalize(text)));
      expect(found).toEqual([]);
    });
  }

  it("a lista recusa de fato um texto com exagero", () => {
    const pattern = new RegExp(
      `(^|[^\\p{L}])${normalize("sênior")}($|[^\\p{L}])`,
      "u",
    );
    expect(pattern.test(normalize("Desenvolvedor Sênior"))).toBe(true);
    expect(pattern.test(normalize("Software Engineer"))).toBe(false);
  });
});
