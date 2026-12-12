import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { copyFor } from "../app/copy";
import { locales } from "../lib/i18n";
import { pageHref, type PageKind } from "../lib/routes";
import { siteOrigin } from "../lib/site-metadata";
import { localeRedirectScript } from "./locale-redirect";
import { basePath, PublicPage } from "./main";
import { pageEntries } from "./pages";

export const pageNames = pageEntries.map(({ name }) => name);

/* Pre-renders each static page: its <head> tags and its HTML, hydrated later by main.tsx. */
export function renderPage(name: string) {
  const entry = pageEntries.find((page) => page.name === name);
  if (!entry) throw new Error(`Unknown page "${name}".`);
  const { locale, kind } = entry;
  const { meta } = copyFor(locale);
  const titles = {
    landing: [meta.landingTitle, meta.landingDescription],
    pricing: [meta.pricingTitle, meta.pricingDescription],
    security: [meta.securityTitle, meta.securityDescription],
    investors: [meta.investorsTitle, meta.investorsDescription],
    privacy: [meta.privacyTitle, meta.privacyDescription],
  } as const satisfies Record<PageKind, readonly [string, string]>;
  const [title, description] = titles[kind];
  const url = (lang: typeof locale) => `${siteOrigin}${pageHref(basePath, lang, kind)}`;
  const head = renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url(locale)} />
      <link rel="icon" href={`${basePath}/favicon.ico`} sizes="any" />
      <link rel="apple-touch-icon" href={`${basePath}/apple-touch-icon.png`} />
      <meta property="og:image" content={`${siteOrigin}${basePath}/og-image.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url(locale)} />
      <meta property="og:type" content="website" />
      {/* The same page in each language, for search engines (which need full URLs); English is the default */}
      {locales.map((lang) => <link key={lang} rel="alternate" hrefLang={lang} href={url(lang)} />)}
      <link rel="alternate" hrefLang="x-default" href={url("en")} />
      {/* English pages only: a first visit from a Dutch or French browser goes to that language */}
      {locale === "en" && <script dangerouslySetInnerHTML={{ __html: localeRedirectScript }} />}
    </>,
  );
  const content = renderToString(<PublicPage kind={kind} locale={locale} />);
  return { head, content };
}
