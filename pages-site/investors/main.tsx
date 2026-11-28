import { hydrateRoot } from "react-dom/client";
import InvestorsPage from "../../app/investors-page";
import { documentLocale, type Locale } from "../../lib/i18n";
import "../../app/globals.css";

export const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

export function PublicInvestorsPage({ locale }: { locale: Locale }) {
  return <InvestorsPage basePath={basePath} locale={locale} />;
}

// One entry serves both languages: the page's <html lang> says which one it was rendered in.
if (!import.meta.env.SSR) {
  const root = document.getElementById("app");
  if (root) hydrateRoot(root, <PublicInvestorsPage locale={documentLocale()} />);
}
