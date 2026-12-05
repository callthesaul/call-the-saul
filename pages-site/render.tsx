import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { copyFor } from "../app/copy";
import { localePrefix, type Locale } from "../lib/i18n";
import { siteLogo, siteOrigin } from "../lib/site-metadata";
import { PublicInvestorsPage } from "./investors/main";
import { PublicPricingPage } from "./pricing/main";
import { localeRedirectScript } from "./locale-redirect";
import { basePath, PublicLandingPage } from "./main";

/* Pre-renders each static page: its <head> tags and its HTML, hydrated later by its own entry.
   Each page exists in English (at the root) and Persian (under fa/); `path` is the page within
   its language. */
const pages = {
  index: { locale: "en", path: "", kind: "landing" },
  investors: { locale: "en", path: "investors/", kind: "investors" },
  pricing: { locale: "en", path: "pricing/", kind: "pricing" },
  fa: { locale: "fa", path: "", kind: "landing" },
  "fa/investors": { locale: "fa", path: "investors/", kind: "investors" },
  "fa/pricing": { locale: "fa", path: "pricing/", kind: "pricing" },
} as const satisfies Record<string, { locale: Locale; path: string; kind: PageKind }>;

type PageKind = "landing" | "investors" | "pricing";

export type PageName = keyof typeof pages;
export const pageNames = Object.keys(pages) as PageName[];

export function renderPage(name: PageName = "index") {
  const { locale, path, kind } = pages[name];
  const { meta } = copyFor(locale);
  const titles = {
    landing: [meta.landingTitle, meta.landingDescription],
    investors: [meta.investorsTitle, meta.investorsDescription],
    pricing: [meta.pricingTitle, meta.pricingDescription],
  } as const satisfies Record<PageKind, readonly [string, string]>;
  const [title, description] = titles[kind];
  const head = renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="icon" href={`${basePath}${siteLogo.src}`} type="image/webp" />
      {/* The same page in each language, for search engines (which need full URLs); English is the default */}
      {(["en", "fa", "x-default"] as const).map((lang) => (
        <link
          key={lang}
          rel="alternate"
          hrefLang={lang}
          href={`${siteOrigin}${basePath}${localePrefix(lang === "x-default" ? "en" : lang)}/${path}`}
        />
      ))}
      {/* English pages only: send visitors in Iran, or with a Persian browser, to the Persian page */}
      {locale === "en" && <script dangerouslySetInnerHTML={{ __html: localeRedirectScript }} />}
    </>,
  );

  const page = {
    landing: <PublicLandingPage locale={locale} />,
    investors: <PublicInvestorsPage locale={locale} />,
    pricing: <PublicPricingPage locale={locale} />,
  }[kind];
  const content = renderToString(page);
  return { head, content };
}
