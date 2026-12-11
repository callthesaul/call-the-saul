import { Check } from "lucide-react";
import { copyFor } from "./copy";
import PageFrame, { CallToAction } from "./page-frame";
import { FaqList } from "./pricing-faq";
import { ServiceCards } from "./service-details";
import type { Locale } from "../lib/i18n";

/* How the yearly fee works: how it is set, what it includes, the terms, the pilot for smaller
   teams and pricing questions. No amounts: each fee is set per client from its own legal spend. */
export default function PricingPage({ basePath = "", locale = "en" }: { basePath?: string; locale?: Locale }) {
  const t = copyFor(locale).pricing;
  return (
    <PageFrame basePath={basePath} locale={locale} kind="pricing" mainClassName="subpage">
      <div className="shell">
        <header className="subpage-intro">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </header>

        <section className="page-section" aria-labelledby="how-title">
          <h2 id="how-title">{t.howTitle}</h2>
          <ol className="steps" role="list">
            {t.how.map(({ label, title, text }) => (
              <li key={label} className="step">
                <span className="step-number">{label}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="page-section" aria-labelledby="included-title">
          <h2 id="included-title">{t.includedTitle}</h2>
          <ul className="check-list" role="list">
            {t.included.map((item) => (
              <li key={item}><Check aria-hidden="true" size={18} strokeWidth={2.25} /><span>{item}</span></li>
            ))}
          </ul>
        </section>

        <section className="page-section" aria-labelledby="terms-title">
          <h2 id="terms-title">{t.termsTitle}</h2>
          <ServiceCards items={t.terms} columns={2} />
        </section>

        <section className="page-section" aria-labelledby="small-title">
          <h2 id="small-title">{t.smallTitle}</h2>
          <p className="section-intro">{t.smallText}</p>
        </section>

        <section className="page-section" aria-labelledby="pricing-faq-title">
          <h2 id="pricing-faq-title">{t.faqTitle}</h2>
          <FaqList items={t.faq} />
        </section>
      </div>
      <CallToAction locale={locale} title={t.cta.title} text={t.cta.text} />
    </PageFrame>
  );
}
