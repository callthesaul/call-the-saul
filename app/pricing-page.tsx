import CookieBanner from "./cookie-banner";
import { copyFor } from "./copy";
import { PricePlans, SubscriptionPlans } from "./pricing-faq";
import SiteHeader from "./site-header";
import WaitlistDialog, { WaitlistButton } from "./waitlist-dialog";
import { localePrefix, type Locale } from "../lib/i18n";
import { siteLogo } from "../lib/site-metadata";

/* The fee schedule: first the monthly subscription levels, then every contract and service with
   its own fixed fee, grouped by service area. */
export default function PricingPage({ basePath = "", locale = "en" }: { basePath?: string; locale?: Locale }) {
  const t = copyFor(locale);
  const logo = { ...siteLogo, src: `${basePath}${siteLogo.src}` };
  const home = `${basePath}${localePrefix(locale)}/`;
  const { subscription } = t.pricing;
  const quote = <WaitlistButton className="button button-primary" locale={locale}>{t.pricing.quote}</WaitlistButton>;
  const subscribe = <WaitlistButton className="button button-primary" locale={locale}>{subscription.action}</WaitlistButton>;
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
        languageHrefs={{ en: `${basePath}/pricing/`, fa: `${basePath}/fa/pricing/` }}
      />

      <main id="main" tabIndex={-1} className="subpage pricing-page">
        <div className="shell">
          <header className="subpage-intro">
            <h1>{t.pricing.title}</h1>
            <p>{t.pricing.intro}</p>
          </header>
          <section className="price-section" aria-labelledby="subscription-title">
            <h2 id="subscription-title">{subscription.title}</h2>
            <p className="section-intro">{subscription.intro}</p>
            <SubscriptionPlans plans={subscription.plans} action={subscribe} />
            <p className="price-note">{subscription.footnote}</p>
          </section>
          <section className="price-section" aria-labelledby="fixed-title">
            <h2 id="fixed-title">{t.pricing.fixedTitle}</h2>
            <p className="section-intro">{t.pricing.fixedIntro}</p>
            <PricePlans plans={t.pricing.categories} />
            <div className="price-cta">{quote}</div>
            <p className="price-note">{t.pricing.reviewNote}</p>
            <p className="price-note">{t.pricing.note}</p>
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
