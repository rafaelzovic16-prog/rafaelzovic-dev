import Link from "next/link";
import { CaptureImage } from "@/components/primitives/CaptureImage";
import { IndexLink } from "@/components/primitives/IndexLink";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { StatusMarker } from "@/components/primitives/StatusMarker";
import { projects, type Project } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { projectPath, sections } from "@/i18n/routes";
import { formatDate } from "@/lib/format";

/*
 * 01 — Trabalhos selecionados (DESIGN-SPEC §9.5). Os projetos alternam as variantes A e B:
 * - A: captura 16:10 nas colunas 1–8 e texto nas 9–12, alinhado à base;
 * - B: texto nas colunas 1–4, no topo, e captura 4:3 nas 6–12, 96 px mais abaixo.
 * No mobile: captura em largura total e depois o texto. As capas são capturas reais (E18).
 * Cada projeto tem duas ações claras (E18): "Ver detalhes" (página do projeto, com a galeria
 * de capturas) e "Visitar site ↗" quando existe endereço público; sem endereço, o texto
 * "Demo não publicada" (DESIGN-SPEC §10: nunca um botão desativado).
 * O índice de arquivo só existe a partir do terceiro projeto: não se aplica com dois.
 */
export function SelectedWork({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const id = sections.projects[locale];

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="container-editorial pt-24 pb-28 md:pt-40 md:pb-48"
    >
      <SectionLabel index="01" id={`${id}-titulo`}>
        {t.sections.projects}
      </SectionLabel>
      <div className="mt-10 space-y-24 md:mt-16 md:space-y-40">
        {projects.map((project, i) => (
          <ProjectFeature
            key={project.slug}
            locale={locale}
            project={project}
            number={String(i + 1).padStart(2, "0")}
            variant={i % 2 === 0 ? "A" : "B"}
          />
        ))}
      </div>
    </section>
  );
}

const layouts = {
  A: {
    capture:
      "aspect-16/10 md:col-span-5 lg:col-span-8 md:row-start-1 md:col-start-1",
    text: "md:col-span-3 md:col-start-6 lg:col-span-4 lg:col-start-9 md:row-start-1 md:self-end",
  },
  B: {
    capture:
      "aspect-4/3 md:col-span-5 md:col-start-4 lg:col-span-7 lg:col-start-6 md:row-start-1 md:mt-24",
    text: "md:col-span-3 md:col-start-1 lg:col-span-4 md:row-start-1 md:self-start",
  },
} as const;

function ProjectFeature({
  locale,
  project,
  number,
  variant,
}: {
  locale: Locale;
  project: Project;
  number: string;
  variant: keyof typeof layouts;
}) {
  const t = getDictionary(locale);
  const layout = layouts[variant];
  const details = projectPath(locale, project.slug);
  const cover = project.captures[0]!;

  return (
    <article
      aria-labelledby={`projeto-${project.slug}`}
      className="grid-editorial gap-y-8"
    >
      {/* A capa também leva aos detalhes; o link principal, para teclado e leitor de tela, é "Ver detalhes". */}
      <Link
        href={details}
        tabIndex={-1}
        aria-hidden="true"
        className={`bg-placeholder col-span-4 block overflow-hidden ${layout.capture}`}
      >
        <CaptureImage
          project={project.slug}
          capture={cover}
          locale={locale}
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="size-full object-cover object-top"
        />
      </Link>
      <div className={`col-span-4 ${layout.text}`}>
        <p className="type-index">{number}</p>
        <h3 id={`projeto-${project.slug}`} className="type-h3 mt-4">
          {project.name}
        </h3>
        <p className="type-meta text-text-muted mt-2">
          {project.category[locale]}
        </p>
        <p className="type-body max-w-measure mt-4">
          {project.summary[locale]}
        </p>
        <p className="mt-6">
          <StatusMarker status={project.status.value}>
            {t.work.status[project.status.value]} · {t.work.statusDate}{" "}
            <time dateTime={project.status.date}>
              {formatDate(locale, project.status.date)}
            </time>
          </StatusMarker>
        </p>
        <p className="type-meta mt-2">{project.stack.join(" · ")}</p>
        <ul className="type-body-sm mt-6 flex flex-wrap gap-x-8">
          <li>
            <IndexLink href={details} arrow="right" className="min-h-12">
              {t.work.details}
              <span className="sr-only">
                {" "}
                {t.work.detailsOf} {project.name}
              </span>
            </IndexLink>
          </li>
          <li>
            {project.url ? (
              <IndexLink
                href={project.url}
                arrow="up-right"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12"
              >
                {t.work.visit}
                <span className="sr-only">
                  {" "}
                  {project.name} {t.work.newTab}
                </span>
              </IndexLink>
            ) : (
              <span className="text-text-muted flex min-h-12 items-center">
                {t.work.notPublished}
              </span>
            )}
          </li>
        </ul>
      </div>
    </article>
  );
}
