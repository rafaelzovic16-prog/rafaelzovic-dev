import capturas from "@/content/capturas.json";
import type { Capture } from "@/content/projects";
import type { Locale } from "@/i18n/config";

type Meta = { width: number; height: number; widths: number[] };
const metadata = capturas as Record<string, Record<string, Meta>>;

/** Dimensões e caminhos de uma captura (gerados por scripts/build-images.py). */
export function captureFiles(project: string, name: string) {
  const meta = metadata[project]?.[name];
  if (!meta) throw new Error(`Captura sem arquivos: ${project}/${name}`);
  const base = `/capturas/${project}/${name}`;
  const largest = meta.widths[meta.widths.length - 1];
  return {
    ...meta,
    portrait: meta.height > meta.width,
    srcSet: (format: "avif" | "webp") =>
      meta.widths
        .map((width) => `${base}-${width}.${format} ${width}w`)
        .join(", "),
    full: `${base}-${largest}.webp`,
  };
}

/**
 * Captura real de um projeto (E18), em AVIF e WebP nas larguras geradas no build (E17), sem o
 * otimizador de imagens da Vercel. Largura e altura reservam o espaço (sem deslocamento).
 */
export function CaptureImage({
  project,
  capture,
  locale,
  sizes,
  className,
}: {
  project: string;
  capture: Capture;
  locale: Locale;
  sizes: string;
  className?: string;
}) {
  const files = captureFiles(project, capture.name);
  return (
    <picture>
      <source type="image/avif" srcSet={files.srcSet("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={files.srcSet("webp")} sizes={sizes} />
      {/* <picture> com AVIF e WebP gerados no build (E17), em vez de next/image. */}
      <img
        src={files.full}
        alt={capture.alt[locale]}
        width={files.width}
        height={files.height}
        loading="lazy"
        decoding="async"
        className={className}
      />
    </picture>
  );
}
