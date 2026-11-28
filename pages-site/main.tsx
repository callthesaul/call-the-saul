import { hydrateRoot } from "react-dom/client";
import LandingPage from "../app/landing-page";
import { documentLocale, type Locale } from "../lib/i18n";
import "../app/globals.css";

export const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

export function PublicLandingPage({ locale }: { locale: Locale }) {
  return <LandingPage basePath={basePath} locale={locale} />;
}

// One entry serves both languages: the page's <html lang> says which one it was rendered in.
if (!import.meta.env.SSR) {
  const root = document.getElementById("app");
  if (root) hydrateRoot(root, <PublicLandingPage locale={documentLocale()} />);
}
