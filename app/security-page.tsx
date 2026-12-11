import { copyFor } from "./copy";
import PageFrame, { CallToAction } from "./page-frame";
import { ServiceCards } from "./service-details";
import type { Locale } from "../lib/i18n";

/* Hosting, AI processing, approval and ownership, the continuity clause, and what IT, the DPO
   and procurement receive. */
export default function SecurityPage({ basePath = "", locale = "en" }: { basePath?: string; locale?: Locale }) {
  const t = copyFor(locale).security;
  return (
    <PageFrame basePath={basePath} locale={locale} kind="security" mainClassName="subpage">
      <div className="shell">
        <header className="subpage-intro">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </header>

        <section className="page-section page-section-first" aria-label={t.title}>
          <ServiceCards items={t.items} />
        </section>

        <section className="page-section" aria-labelledby="continuity-title">
          <h2 id="continuity-title">{t.continuityTitle}</h2>
          <ul className="evidence-list" role="list">
            {t.continuity.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </section>

        <section className="page-section" aria-labelledby="procurement-title">
          <h2 id="procurement-title">{t.procurementTitle}</h2>
          <p className="section-intro">{t.procurement}</p>
        </section>
      </div>
      <CallToAction locale={locale} title={t.cta.title} text={t.cta.text} />
    </PageFrame>
  );
}
