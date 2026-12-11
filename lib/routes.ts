import { localePrefix, type Locale } from "./i18n";

/* The site's pages. Each exists once per language: English at the root, Dutch under /nl/,
   French under /fr/. `path` is the page within its language. */
export const pagePaths = {
  landing: "",
  pricing: "pricing/",
  security: "security/",
  investors: "investors/",
  privacy: "privacy/",
} as const;

export type PageKind = keyof typeof pagePaths;

/** The URL path of a page in a language, under the deployment's base path. */
export const pageHref = (basePath: string, locale: Locale, kind: PageKind) =>
  `${basePath}${localePrefix(locale)}/${pagePaths[kind]}`;
