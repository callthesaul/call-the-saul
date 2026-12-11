import { hydrateRoot } from "react-dom/client";
import InvestorsPage from "../app/investors-page";
import LandingPage from "../app/landing-page";
import PricingPage from "../app/pricing-page";
import PrivacyPage from "../app/privacy-page";
import SecurityPage from "../app/security-page";
import { documentLocale, type Locale } from "../lib/i18n";
import type { PageKind } from "../lib/routes";
import "../app/globals.css";

export const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

const components = {
  landing: LandingPage,
  pricing: PricingPage,
  security: SecurityPage,
  investors: InvestorsPage,
  privacy: PrivacyPage,
} as const satisfies Record<PageKind, unknown>;

/** One page of the static site, in one language. */
export function PublicPage({ kind, locale }: { kind: PageKind; locale: Locale }) {
  const Page = components[kind];
  return <Page basePath={basePath} locale={locale} />;
}

// One entry serves every page: <html lang> says the language, <body data-page> the page.
if (!import.meta.env.SSR) {
  const root = document.getElementById("app");
  const kind = document.body.dataset.page as PageKind | undefined;
  if (root && kind && kind in components) hydrateRoot(root, <PublicPage kind={kind} locale={documentLocale()} />);
}
