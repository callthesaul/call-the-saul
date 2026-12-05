import { Fragment, type CSSProperties } from "react";
import { Check, Landmark, X } from "lucide-react";
import CookieBanner from "./cookie-banner";
import { copyFor } from "./copy";
import type { Cell } from "./copy/types";
import { ServiceCards } from "./service-details";
import { FaqList, PricePlans } from "./pricing-faq";
import HeroFilmVideo from "./hero-film-video";
import SiteHeader from "./site-header";
import WaitlistDialog, { WaitlistButton } from "./waitlist-dialog";

import { localePrefix, type Locale } from "../lib/i18n";
import { siteLogo } from "../lib/site-metadata";

function ComparisonCell({ cell, label }: { cell: Cell; label: string }) {
  return (
    <td role="cell" data-label={label}>
      <span className="comparison-cell">
        {cell.ok ? <Check {...iconProps} /> : <X {...iconProps} />}
        {cell.text}
      </span>
    </td>
  );
}

const iconProps = { size: 16, strokeWidth: 1.5, "aria-hidden": true } as const;

/* Lines joined with <br />, as the hero's fixed line breaks. */
function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      {index > 0 && <><br />{" "}</>}
      {line}
    </Fragment>
  ));
}

export default function LandingPage({
  basePath = "",
  showWaitlist = true,
  locale = "en",
}: {
  basePath?: string;
  showWaitlist?: boolean;
  locale?: Locale;
}) {
  const t = copyFor(locale);
  const { process: p, comparison: c, service } = t;
  const logo = { ...siteLogo, src: `${basePath}${siteLogo.src}` };
  return (
    <>
      <a className="skip-link" href="#main">{t.common.skip}</a>
      {/* Direct child of the page root beside header, main and footer: while open it makes those inert and
          takes focus. Shown fixed at the bottom. */}
      <CookieBanner basePath={basePath} locale={locale} />
      <SiteHeader
        logo={logo}
        showWaitlist={showWaitlist}
        basePath={basePath}
        locale={locale}
        languageHrefs={{ en: `${basePath}/`, fa: `${basePath}/fa/` }}
      />

      <main id="main" tabIndex={-1}>
        <section
          className="hero-film"
          aria-labelledby="hero-title"
          style={{ "--hero-poster": `url("${basePath}/images/hero-film-poster.webp")` } as CSSProperties}
        >
          {/* Muted, decorative loop: a founder's request in Slack, the lawyer signing, "Done" in the morning. */}
          <HeroFilmVideo basePath={basePath} />
          <div className="hero-film-scrim" aria-hidden="true" />
          <div className="hero-film-copy">
            <h1 id="hero-title"><Lines lines={t.hero.title} /></h1>
            <div className="hero-film-row">
              {t.hero.sub.length > 0 && <p><Lines lines={t.hero.sub} /></p>}
              {showWaitlist ? (
                <WaitlistButton className="button button-primary" locale={locale}>{t.header.joinWaitlist}</WaitlistButton>
              ) : (
                <a className="button button-primary" href="#process">{t.hero.seeHow}</a>
              )}
            </div>
          </div>
        </section>

        <section className="service-section service-section-muted section-space" id="commitments" aria-labelledby="commitments-title">
          <div className="shell">
            <h2 id="commitments-title"><Lines lines={service.commitmentsTitle} /></h2>
            <ServiceCards items={service.commitments} />
          </div>
        </section>

        <section className="service-section section-space" aria-labelledby="deliverable-title">
          <div className="shell">
            <h2 id="deliverable-title">{service.deliverableTitle}</h2>
            <p className="section-intro">{service.deliverableIntro}</p>
            <ServiceCards items={service.deliverables} />
          </div>
        </section>

        <section className="process section-space" aria-labelledby="process-title">
          <div className="shell" id="process">
            <header className="process-heading">
              <h2 id="process-title" aria-label={p.label}>
                <span className="process-heading-display" aria-hidden="true">
                  {p.lines.map(({ accent, text }) => (
                    <span key={`${accent}${text}`} className="process-line">
                      {accent && <span className="process-accent">{accent}</span>}
                      {accent && text ? " " : null}
                      {text}
                    </span>
                  ))}
                </span>
              </h2>
            </header>
            <ol className="workflow" role="list">
              <li className="workflow-stage">
                <div className="stage-copy">
                  <span className="step-number">{p.steps[0].label}</span>
                  <h3>{p.steps[0].title}</h3>
                  <p>{p.steps[0].text}</p>
                </div>
                <figure className="example-panel" aria-label={p.chat.panel}>
                  <div className="sheet intake-thread">
                    <div className="intake-message card-cycle">
                      <span className="intake-avatar" aria-hidden="true">{p.chat.teamAvatar}</span>
                      <div>
                        <p className="note-label">{p.chat.team}</p>
                        <p>{p.chat.request}</p>
                      </div>
                    </div>
                    <div className="intake-response">
                      <div className="intake-message intake-answer card-cycle">
                        <span className="intake-avatar intake-avatar-saul"><img {...logo} alt="" /></span>
                        <div>
                          <p className="note-label">Saul</p>
                          <p>{p.chat.reply}</p>
                        </div>
                      </div>
                      <div className="intake-typing card-cycle" aria-hidden="true">
                        {p.chat.typing}<span className="typing-dots">...</span>
                      </div>
                    </div>
                  </div>
                </figure>
              </li>
              <li className="workflow-stage">
                <div className="stage-copy">
                  <span className="step-number">{p.steps[1].label}</span>
                  <h3>{p.steps[1].title}</h3>
                  <p>{p.steps[1].text}</p>
                </div>
                <figure className="example-panel" aria-label={p.profile.panel}>
                  <div className="sheet">
                    <div className="sheet-heading">
                      <p>{p.profile.heading}</p>
                      <span className="sheet-meta">{p.profile.meta}</span>
                    </div>
                    <ul className="profile-standards" role="list">
                      <li className="card-cycle"><Check {...iconProps} /> {p.profile.items[0]}</li>
                      <li className="card-cycle"><Check {...iconProps} /> {p.profile.items[1]}</li>
                      <li className="card-cycle profile-restriction"><X {...iconProps} /> {p.profile.items[2]}</li>
                    </ul>
                  </div>
                </figure>
              </li>
              <li className="workflow-stage">
                <div className="stage-copy">
                  <span className="step-number">{p.steps[2].label}</span>
                  <h3>{p.steps[2].title}</h3>
                  {p.steps[2].text && <p>{p.steps[2].text}</p>}
                </div>
                <figure className="example-panel" aria-label={p.contract.panel}>
                  <div className="sheet">
                    <div className="sheet-heading">
                      <p>{p.contract.heading}</p>
                      <span className="signoff-stamp card-cycle"><span aria-hidden="true">✓</span> {p.contract.stamp}</span>
                    </div>
                    <div className="document-clause">
                      <p className="clause-title">{p.contract.clauseTitle}</p>
                      <p className="clause-text">
                        {p.contract.before}{" "}
                        <span className="redline">
                          <del>{p.contract.deleted}</del>{" "}
                          <ins>{p.contract.inserted}</ins>
                        </span>{p.contract.after}{" "}
                        <span className="redline"><del>{p.contract.deletedEnd}</del></span>
                      </p>
                    </div>
                  </div>
                  <div className="review-note review-note-card">
                    <span className="note-marker" aria-hidden="true" />
                    <div>
                      <p className="note-label">{p.contract.noteLabel}</p>
                      <p>{p.contract.note}</p>
                    </div>
                  </div>
                </figure>
              </li>
            </ol>
          </div>
        </section>

        <section className="comparison section-space" id="comparison" aria-labelledby="comparison-title">
          <div className="shell">
            <h2 id="comparison-title">{c.title}</h2>
            <p>{c.intro}</p>
            <div className="comparison-card">
              <table className="comparison-table" role="table">
                <caption className="visually-hidden">{c.caption}</caption>
                <colgroup>
                  <col className="comparison-question" />
                  <col className="comparison-tools" />
                  <col className="comparison-firm" />
                </colgroup>
                <thead role="rowgroup">
                  <tr role="row">
                    <th scope="col" role="columnheader"><span className="visually-hidden">{c.question}</span></th>
                    <th scope="col" role="columnheader" className="comparison-tools-head">
                      <span className="comparison-tools-label">{c.lawFirms}</span>
                      <span className="comparison-ai-logos" aria-hidden="true">
                        <Landmark size={26} strokeWidth={1.5} />
                      </span>
                    </th>
                    <th scope="col" role="columnheader">
                      <span className="comparison-brand"><img {...logo} alt={c.us} /></span>
                    </th>
                  </tr>
                </thead>
                <tbody role="rowgroup">
                  {c.rows.map(({ question, lawFirms, us }) => (
                    <tr key={question} role="row">
                      <th scope="row" role="rowheader">{question}</th>
                      <ComparisonCell cell={lawFirms} label={c.lawFirms} />
                      <ComparisonCell cell={us} label={c.us} />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section-space contracts" id="firm" aria-labelledby="contracts-title">
          <div className="shell">
            <h2 id="contracts-title">{t.journey.title}</h2>
            <ol className="journey" role="list">
              {t.journey.stops.map(({ stage, moment, items, text }) => (
                <li key={stage} className="journey-stop">
                  <p className="journey-moment">{moment}</p>
                  <h3>{stage}</h3>
                  {items && (
                    <ul role="list" className="journey-items">
                      {items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                  {text?.map((line) => <p key={line} className="journey-text">{line}</p>)}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section-space pricing" id="pricing" aria-labelledby="pricing-title">
          <div className="shell">
            <h2 id="pricing-title">{t.pricing.title}</h2>
            <p className="section-intro">{t.pricing.intro}</p>
            <PricePlans
              plans={t.pricing.plans}
              action={showWaitlist && <WaitlistButton className="button button-primary" locale={locale}>{t.pricing.quote}</WaitlistButton>}
            />
            <p className="price-note">{t.pricing.note}</p>
          </div>
        </section>

        <section className="service-section service-section-muted section-space" id="faq" aria-labelledby="faq-title">
          <div className="shell">
            <h2 id="faq-title">{t.faq.title}</h2>
            <FaqList items={t.faq.items} />
          </div>
        </section>

        <section className="service-section service-section-muted section-space" id="trust" aria-labelledby="trust-title">
          <div className="shell">
            <h2 id="trust-title">{service.trustTitle}</h2>
            <p className="section-intro">{service.trustIntro}</p>
            <ServiceCards items={service.trustItems} />
            <a className="text-link" href={`${basePath}${localePrefix(locale)}/privacy/`}>{service.privacyLink}</a>
          </div>
        </section>

        <section className="partnership section-space" id="partnership" aria-labelledby="partnership-title">
          <div className="shell partnership-inner">
            <h2 id="partnership-title">{t.partnership.title}</h2>
            <div className="partnership-grid">
              <section id="lawyers" aria-labelledby="lawyers-title">
                <h3 id="lawyers-title">{t.partnership.lawyers}</h3>
                <p>{service.lawyersText}</p>
                <p>{service.lawyersNote}</p>
                {showWaitlist && <WaitlistButton className="text-link" locale={locale}>{service.interestAction}</WaitlistButton>}
              </section>
              <section id="investors" aria-labelledby="investors-title">
                <h3 id="investors-title">{t.partnership.investors}</h3>
                <p>{t.partnership.investorsText}</p>
                <a className="text-link" href={`${basePath}${localePrefix(locale)}/investors/`}>{t.partnership.investorsLink}</a>
              </section>
            </div>
          </div>
        </section>

      </main>

      {showWaitlist && <WaitlistDialog locale={locale} />}

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="wordmark" href="#top">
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
