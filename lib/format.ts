import { htmlLang, type Locale } from "@/i18n/config";

/** Data ISO (AAAA-MM-DD) no formato de cada idioma: 05/11/2026 · Nov 5, 2026. */
export function formatDate(locale: Locale, iso: string): string {
  return new Intl.DateTimeFormat(
    htmlLang[locale],
    locale === "pt"
      ? { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" }
      : { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" },
  ).format(new Date(iso));
}
