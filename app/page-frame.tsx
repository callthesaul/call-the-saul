import type { ReactNode } from "react";
import BookingDialog, { BookingButton } from "./booking-dialog";
import CookieBanner from "./cookie-banner";
import { copyFor } from "./copy";
import SiteHeader from "./site-header";
import { locales, type Locale } from "../lib/i18n";
import { pageHref, type PageKind } from "../lib/routes";
import { siteLogo } from "../lib/site-metadata";

/* What every page shares: skip link, cookie banner, header, the booking dialog and the footer.
   `kind` is the page itself, so the language menu can link to the same page in each language. */
export default function PageFrame({
  basePath = "",
  locale = "en",
  kind,
  mainClassName,
  children,
}: {
  basePath?: string;
  locale?: Locale;
  kind: PageKind;
  mainClassName?: string;
  children: ReactNode;
}) {
  const t = copyFor(locale);
  const logo = { ...siteLogo, src: `${basePath}${siteLogo.src}` };
  const home = pageHref(basePath, locale, "landing");
  const languageHrefs = Object.fromEntries(locales.map((lang) => [lang, pageHref(basePath, lang, kind)])) as Record<Locale, string>;
  const footerLinks: { href: string; label: string }[] = [
    { href: `${home}#process`, label: t.header.howItWorks },
    { href: pageHref(basePath, locale, "security"), label: t.header.security },
    { href: pageHref(basePath, locale, "pricing"), label: t.header.pricing },
    { href: pageHref(basePath, locale, "investors"), label: t.header.investors },
    { href: pageHref(basePath, locale, "privacy"), label: t.common.privacy },
  ];

  return (
    <>
      <a className="skip-link" href="#main">{t.common.skip}</a>
      {/* Direct child of the page root beside header, main and footer: while open it makes those inert and
          takes focus. Shown fixed at the bottom. */}
      <CookieBanner basePath={basePath} locale={locale} />
      <SiteHeader
        logo={logo}
        basePath={basePath}
        home={kind === "landing" ? "" : home}
        locale={locale}
        languageHrefs={languageHrefs}
      />

      <main id="main" tabIndex={-1} className={mainClassName}>{children}</main>

      <BookingDialog locale={locale} />

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="wordmark" href={kind === "landing" ? "#top" : home}>
            <img {...logo} alt="Call the Saul" />
          </a>
          <nav className="footer-links" aria-label={t.common.footerLabel}>
            {footerLinks.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
            <a href={pageHref(basePath, locale, "privacy") + "#cookies"} data-cookie-settings>{t.common.cookieSettings}</a>
          </nav>
        </div>
        <div className="shell footer-note">
          <p>{t.common.notLawFirm}</p>
          <p>© 2026 Call the Saul</p>
        </div>
      </footer>
    </>
  );
}

/** The closing band of a page: a title, one line and the booking button. */
export function CallToAction({ locale, title, text }: { locale: Locale; title: string; text: string }) {
  return (
    <section className="cta-band section-space" aria-labelledby="cta-title">
      <div className="shell cta-inner">
        <div>
          <h2 id="cta-title">{title}</h2>
          <p>{text}</p>
        </div>
        <BookingButton className="button button-light" locale={locale}>{copyFor(locale).header.bookCall}</BookingButton>
      </div>
    </section>
  );
}
