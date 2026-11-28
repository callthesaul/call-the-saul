import BusinessModelCanvas from "./business-model-canvas";
import CookieBanner from "./cookie-banner";
import { copyFor } from "./copy";
import SiteHeader from "./site-header";
import WaitlistDialog from "./waitlist-dialog";
import { localePrefix, type Locale } from "../lib/i18n";
import { siteLogo } from "../lib/site-metadata";

/* The investors page: the business model canvas on its own screen, linked from the
   Investors card in the landing page's Partnership section. */
export default function InvestorsPage({ basePath = "", locale = "en" }: { basePath?: string; locale?: Locale }) {
  const t = copyFor(locale);
  const logo = { ...siteLogo, src: `${basePath}${siteLogo.src}` };
  const home = `${basePath}${localePrefix(locale)}/`;
  return (
    <>
      <a className="skip-link" href="#main">{t.common.skip}</a>
      <CookieBanner basePath={basePath} locale={locale} />
      <SiteHeader
        logo={logo}
        showWaitlist
        basePath={basePath}
        home={home}
        locale={locale}
        languageHrefs={{ en: `${basePath}/investors/`, fa: `${basePath}/fa/investors/` }}
      />

      <main id="main" tabIndex={-1} className="investors-page">
        <div className="shell">
          <header className="investors-intro">
            <p className="investors-eyebrow">{t.investors.eyebrow}</p>
            <h1>{t.investors.title}</h1>
            <p>{t.investors.intro}</p>
          </header>
          <BusinessModelCanvas locale={locale} />
        </div>
      </main>

      <WaitlistDialog locale={locale} />

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="wordmark" href={home}>
            <img {...logo} alt="Call the Saul" />
          </a>
          <nav className="footer-links" aria-label={t.common.footerLabel}>
            <a href={`${basePath}/privacy/#cookies`}>{t.common.cookiesStatement}</a>
            <a href={`${basePath}/privacy/#cookies`} data-cookie-settings>{t.common.cookieSettings}</a>
            <a href="#top">{t.common.backToTop}</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
