import { SiteFooter } from "@/components/layout/SiteFooter";
import { contentId, SiteHeader } from "@/components/layout/SiteHeader";
import {
  CaptureImage,
  captureFiles,
} from "@/components/primitives/CaptureImage";
import { IndexLink } from "@/components/primitives/IndexLink";
import { Pending } from "@/components/primitives/Pending";
import { StatusMarker } from "@/components/primitives/StatusMarker";
import { projects, type Project } from "@/content/projects";
import { otherLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { projectPath, sectionHref } from "@/i18n/routes";
import { formatDate } from "@/lib/format";

/**
 * Página do projeto (correção obrigatória E18): identificação, ações ("Visitar site ↗" quando
 * há endereço público; senão, "Demo não publicada"), galeria de capturas reais com legendas
 * numeradas e a origem das capturas. O estudo de caso completo da DESIGN-SPEC §10 (as dez
 * seções, sumário, notas de margem) entra na Fase 4, com revisão de Rafa.
 */
export function CaseStudyView({
  locale,
  project,
}: {
  locale: Locale;
  project: Project;
}) {
  const t = getDictionary(locale);
  const number = String(
    projects.findIndex((item) => item.slug === project.slug) + 1,
  ).padStart(2, "0");
  const source = (
    project.capturedFrom.kind === "public-site"
      ? t.caseStudy.fromPublicSite
      : t.caseStudy.fromLocalRun
  )
    .replace("{date}", formatDate(locale, project.capturedFrom.date))
    .replace("{ref}", project.capturedFrom.ref);

  return (
    <>
      <SiteHeader
        locale={locale}
        alternateHref={projectPath(otherLocale(locale), project.slug)}
      />
      <main
        id={contentId[locale]}
        className="container-editorial pt-10 pb-32 md:pt-16 md:pb-48"
      >
        <p className="type-body-sm">
          <IndexLink
            href={sectionHref(locale, "projects")}
            arrow="left"
            className="min-h-12"
          >
            {t.caseStudy.back}
          </IndexLink>
        </p>

        <p className="type-label mt-10">
          {t.caseStudy.project} {number}
        </p>
        <h1 className="type-display mt-4">{project.name}</h1>
        <p className="type-meta text-text-muted mt-4">
          {project.category[locale]}
        </p>
        <p className="type-lead max-w-measure mt-6">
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

        <ul className="type-body mt-8 flex flex-wrap gap-x-8">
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
                <span className="sr-only"> {t.work.newTab}</span>
              </IndexLink>
            ) : (
              <span className="text-text-muted flex min-h-12 items-center">
                {t.work.notPublished}
              </span>
            )}
          </li>
          {/* C1: os repositórios dos dois projetos são privados; nenhum link para eles. */}
          <li className="text-text-muted flex min-h-12 items-center">
            {t.caseStudy.privateRepo}
          </li>
        </ul>

        <section
          aria-labelledby="capturas"
          className="border-rule mt-16 border-t pt-6 md:mt-24"
        >
          <h2 id="capturas" className="type-label">
            {t.caseStudy.captures}
          </h2>
          <div className="grid-editorial mt-10 gap-y-12">
            {project.captures.map((capture, i) => {
              const files = captureFiles(project.slug, capture.name);
              return (
                <figure
                  key={capture.name}
                  className={
                    files.portrait
                      ? "col-span-4 md:col-span-4 lg:col-span-4"
                      : "col-span-full"
                  }
                >
                  {/* A imagem abre em tamanho original: a prévia funciona igual no celular e no desktop. */}
                  <a
                    href={files.full}
                    className="border-rule block overflow-hidden border"
                  >
                    <CaptureImage
                      project={project.slug}
                      capture={capture}
                      locale={locale}
                      sizes={
                        files.portrait
                          ? "(min-width: 768px) 33vw, 100vw"
                          : "(min-width: 1440px) 1240px, 100vw"
                      }
                      className="block h-auto w-full"
                    />
                  </a>
                  <figcaption className="type-meta mt-3">
                    <span className="text-text-muted">
                      {t.caseStudy.figure} {i + 1} —
                    </span>{" "}
                    {capture.caption[locale]}
                  </figcaption>
                </figure>
              );
            })}
          </div>
          <p className="type-meta text-text-muted max-w-measure mt-10">
            {source}
          </p>
        </section>

        <Pending
          item={t.caseStudy.fullCase}
          label={t.pending}
          className="type-meta text-text-muted mt-16"
        />
      </main>
      <SiteFooter
        locale={locale}
        alternateHref={projectPath(otherLocale(locale), project.slug)}
      />
    </>
  );
}
