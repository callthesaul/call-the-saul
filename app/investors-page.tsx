import { BookingButton } from "./booking-dialog";
import { copyFor } from "./copy";
import PageFrame from "./page-frame";
import { ServiceCards } from "./service-details";
import type { Locale } from "../lib/i18n";

/* The investor page: mission, vision, problem, model, where we are, founders and the round. */
export default function InvestorsPage({ basePath = "", locale = "en" }: { basePath?: string; locale?: Locale }) {
  const t = copyFor(locale);
  const v = t.investors;
  return (
    <PageFrame basePath={basePath} locale={locale} kind="investors" mainClassName="investors-page">
      <div className="shell">
        <header className="investors-intro">
          <p className="investors-eyebrow">{v.eyebrow}</p>
          <h1>{v.title}</h1>
          <p>{v.intro}</p>
        </header>
        <section className="investor-section" aria-labelledby="vision-title">
          <h2 id="vision-title">{v.visionTitle}</h2>
          <p className="investor-vision">{v.vision}</p>
        </section>
        <section className="investor-section" aria-labelledby="problem-title">
          <h2 id="problem-title">{v.problemTitle}</h2>
          <ServiceCards items={v.problem} />
        </section>
        <section className="investor-section" aria-labelledby="model-title">
          <h2 id="model-title">{v.modelTitle}</h2>
          <ServiceCards items={v.model} />
        </section>
        <section className="investor-section" aria-labelledby="traction-title">
          <h2 id="traction-title">{v.tractionTitle}</h2>
          <ul className="evidence-list" role="list">{v.traction.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section className="investor-section" aria-labelledby="team-title">
          <h2 id="team-title">{v.teamTitle}</h2>
          <div className="team-grid">
            {v.team.map(({ name, role, text }) => (
              <article key={name} className="service-card">
                <h3>{name}</h3>
                <p className="team-role">{role}</p>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="investor-section" aria-labelledby="round-title">
          <h2 id="round-title">{v.roundTitle}</h2>
          <p className="section-intro">{v.round}</p>
          <BookingButton className="button button-primary" locale={locale}>{t.header.bookCall}</BookingButton>
        </section>
      </div>
    </PageFrame>
  );
}
