import { locales, type Locale } from "../lib/i18n";
import { pagePaths, type PageKind } from "../lib/routes";

/* Every static page: one per language and page kind. The name is the page's folder in the
   output ("index" for the English home page), e.g. "nl/pricing". */
export type PageEntry = { name: string; locale: Locale; kind: PageKind };

export const pageEntries: PageEntry[] = locales.flatMap((locale) =>
  (Object.keys(pagePaths) as PageKind[]).map((kind) => {
    const folder = [locale === "en" ? "" : locale, pagePaths[kind].replace(/\/$/, "")].filter(Boolean).join("/");
    return { name: folder || "index", locale, kind };
  }),
);
