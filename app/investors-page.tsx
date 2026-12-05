import BusinessModelCanvas from "./business-model-canvas";
import CookieBanner from "./cookie-banner";
import { copyFor } from "./copy";
import SiteHeader from "./site-header";
import { ServiceCards } from "./service-details";
import WaitlistDialog, { WaitlistButton } from "./waitlist-dialog";
import { localePrefix, type Locale } from "../lib/i18n";
import { siteLogo } from "../lib/site-metadata";

/* Iran-first investor narrative and business model hypotheses. */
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
          <section className="investor-section" aria-labelledby="vision-title">
            <h2 id="vision-title">{t.service.visionTitle}</h2>
            <p className="investor-vision">{t.service.vision}</p>
          </section>
          <section className="investor-section" aria-labelledby="stage-title">
            <h2 id="stage-title">{t.service.stageTitle}</h2>
            <p className="section-intro">{t.service.stage}</p>
          </section>
          <section className="investor-section" aria-labelledby="mayia-title">
            <h2 id="mayia-title">{t.service.mayiaTitle}</h2>
            <ServiceCards items={t.service.layers} />
          </section>
          <BusinessModelCanvas locale={locale} />
          <section className="investor-section" aria-labelledby="roadmap-title">
            <h2 id="roadmap-title">{t.service.roadmapTitle}</h2>
            <ServiceCards items={t.service.roadmap} />
          </section>
          <section className="investor-section" aria-labelledby="evidence-title">
            <h2 id="evidence-title">{t.service.evidenceTitle}</h2>
            <ul className="evidence-list">{t.service.evidence.map(item => <li key={item}>{item}</li>)}</ul>
            <p className="service-note">{t.service.evidenceNote}</p>
            <p>{t.service.investorContact}</p>
            <WaitlistButton className="button button-primary" locale={locale}>{t.service.interestAction}</WaitlistButton>
          </section>
        </div>
      </main>

      <WaitlistDialog locale={locale} />

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="wordmark" href={home}>
            <img {...logo} alt="Call the Saul" />
          </a>
          <nav className="footer-links" aria-label={t.common.footerLabel}>
            <a href={`${basePath}${localePrefix(locale)}/privacy/#cookies`}>{t.common.cookiesStatement}</a>
            <a href={`${basePath}${localePrefix(locale)}/privacy/#cookies`} data-cookie-settings>{t.common.cookieSettings}</a>
            <a href="#top">{t.common.backToTop}</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
