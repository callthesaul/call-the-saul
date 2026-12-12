import { Check, X } from "lucide-react";
import { BookingButton } from "./booking-dialog";
import { copyFor } from "./copy";
import type { Cell } from "./copy/types";
import PageFrame, { CallToAction } from "./page-frame";
import { FaqList } from "./pricing-faq";
import { ServiceCards } from "./service-details";
import type { Locale } from "../lib/i18n";
import { siteLogo } from "../lib/site-metadata";

const iconProps = { size: 16, strokeWidth: 1.5, "aria-hidden": true } as const;

function ComparisonCell({ cell, label, us }: { cell: Cell; label: string; us?: boolean }) {
  return (
    <td role="cell" data-label={label} className={us ? "comparison-us" : undefined}>
      <span className="comparison-cell">
        {cell.ok ? <Check {...iconProps} /> : <X {...iconProps} />}
        {cell.text}
      </span>
    </td>
  );
}

/* The home page: proof, what the client gets, the four steps with example panels, a comparison,
   the founders, questions, and the booking call to action. */
export default function LandingPage({ basePath = "", locale = "en" }: { basePath?: string; locale?: Locale }) {
  const t = copyFor(locale);
  const { hero, proof, values, team, process: p, comparison: c, faq, cta } = t.home;
  const logo = { ...siteLogo, src: `${basePath}${siteLogo.src}` };

  return (
    <PageFrame basePath={basePath} locale={locale} kind="landing">
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="hero-eyebrow">{hero.eyebrow}</p>
            <h1 id="hero-title">{hero.title}</h1>
            <p className="hero-sub">{hero.sub}</p>
            <div className="hero-actions">
              <BookingButton className="button button-primary" locale={locale}>{t.header.bookCall}</BookingButton>
              <a className="button button-ghost" href="#process">{hero.seeHow}</a>
            </div>
          </div>
          <figure className="hero-visual" aria-label={p.contract.panel}>
            <div className="sheet">
              <div className="sheet-heading"><p>{p.contract.heading}</p></div>
              <div className="document-clause">
                <p className="clause-title">{p.contract.clauseTitle}</p>
                <p className="clause-text">
                  {p.contract.before}{" "}
                  <span className="redline"><del>{p.contract.deleted}</del>{" "}<ins>{p.contract.inserted}</ins></span>{" "}
                  {p.contract.after}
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
        </div>
      </section>

      <section className="proof-strip" aria-label={proof.label}>
        <ul className="shell proof-list" role="list">
          {proof.items.map((item) => (
            <li key={item.title}><strong>{item.title}</strong><span>{item.text}</span></li>
          ))}
        </ul>
      </section>

      <section className="service-section section-space" id="values" aria-labelledby="values-title">
        <div className="shell">
          <h2 id="values-title">{values.title}</h2>
          <ServiceCards items={values.items} />
        </div>
      </section>

      <section className="process section-space" aria-labelledby="process-title">
        <div className="shell" id="process">
          <h2 id="process-title">{p.title}</h2>
          <p className="section-intro">{p.intro}</p>
          <ol className="workflow" role="list">
            <li className="workflow-stage">
              <StageCopy step={p.steps[0]} />
              <figure className="example-panel" aria-label={p.intake.panel}>
                <div className="sheet intake-thread">
                  <p className="sheet-meta intake-channel">{p.intake.channel}</p>
                  <div className="intake-message">
                    <span className="intake-avatar" aria-hidden="true">{p.intake.from.slice(0, 1)}</span>
                    <div>
                      <p className="note-label">{p.intake.from}</p>
                      <p>{p.intake.request}</p>
                    </div>
                  </div>
                  <div className="intake-message intake-answer">
                    <span className="intake-avatar intake-avatar-saul"><img {...logo} alt="" /></span>
                    <div>
                      <p className="note-label">Call the Saul</p>
                      <p>{p.intake.reply}</p>
                    </div>
                  </div>
                </div>
              </figure>
            </li>
            <li className="workflow-stage">
              <StageCopy step={p.steps[1]} />
              <figure className="example-panel" aria-label={p.playbook.panel}>
                <div className="sheet">
                  <div className="sheet-heading">
                    <p>{p.playbook.heading}</p>
                    <span className="sheet-meta">{p.playbook.meta}</span>
                  </div>
                  <ul className="profile-standards" role="list">
                    <li><Check {...iconProps} /> {p.playbook.items[0]}</li>
                    <li><Check {...iconProps} /> {p.playbook.items[1]}</li>
                    <li className="profile-restriction"><X {...iconProps} /> {p.playbook.items[2]}</li>
                  </ul>
                </div>
              </figure>
            </li>
            <li className="workflow-stage">
              <StageCopy step={p.steps[2]} />
              <figure className="example-panel" aria-label={p.contract.panel}>
                <div className="sheet">
                  <div className="sheet-heading">
                    <p>{p.contract.heading}</p>
                  </div>
                  <div className="document-clause">
                    <p className="clause-title">{p.contract.clauseTitle}</p>
                    <p className="clause-text">
                      {p.contract.before}{" "}
                      <span className="redline">
                        <del>{p.contract.deleted}</del>{" "}
                        <ins>{p.contract.inserted}</ins>
                      </span>{" "}
                      {p.contract.after}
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
            <li className="workflow-stage">
              <StageCopy step={p.steps[3]} />
              <figure className="example-panel" aria-label={p.approval.panel}>
                <div className="sheet">
                  <div className="sheet-heading">
                    <p>{p.approval.heading}</p>
                    <span className="signoff-stamp"><span aria-hidden="true">✓</span> {p.approval.stamp}</span>
                  </div>
                  <dl className="approval-rows">
                    {p.approval.rows.map(([term, value]) => (
                      <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
                    ))}
                  </dl>
                </div>
              </figure>
            </li>
          </ol>
        </div>
      </section>

      <section className="comparison section-space" id="comparison" aria-labelledby="comparison-title">
        <div className="shell">
          <h2 id="comparison-title">{c.title}</h2>
          <p className="section-intro">{c.intro}</p>
          <div className="comparison-card">
            <table className="comparison-table comparison-table-3 comparison-table-4" role="table">
              <caption className="visually-hidden">{c.caption}</caption>
              <thead role="rowgroup">
                <tr role="row">
                  <th scope="col" role="columnheader"><span className="visually-hidden">{c.question}</span></th>
                  <th scope="col" role="columnheader">{c.seats}</th>
                  <th scope="col" role="columnheader">{c.firm}</th>
                  <th scope="col" role="columnheader">{c.outside}</th>
                  <th scope="col" role="columnheader" className="comparison-us">
                    <span className="comparison-brand"><img {...logo} alt={c.us} /></span>
                  </th>
                </tr>
              </thead>
              <tbody role="rowgroup">
                {c.rows.map(({ question, seats, firm, outside, us }) => (
                  <tr key={question} role="row">
                    <th scope="row" role="rowheader">{question}</th>
                    <ComparisonCell cell={seats} label={c.seats} />
                    <ComparisonCell cell={firm} label={c.firm} />
                    <ComparisonCell cell={outside} label={c.outside} />
                    <ComparisonCell cell={us} label={c.us} us />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-space" id="team" aria-labelledby="team-title">
        <div className="shell">
          <h2 id="team-title">{team.title}</h2>
          <p className="section-intro">{team.intro}</p>
          <div className="team-grid">
            {t.investors.team.map(({ name, role, text }) => (
              <article key={name} className="service-card">
                <h3>{name}</h3>
                <p className="team-role">{role}</p>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="team-note">{t.common.notLawFirm}</p>
        </div>
      </section>

      <section className="service-section service-section-muted section-space" id="faq" aria-labelledby="faq-title">
        <div className="shell">
          <h2 id="faq-title">{faq.title}</h2>
          <FaqList items={faq.items} />
        </div>
      </section>

      <CallToAction locale={locale} title={cta.title} text={cta.text} />
    </PageFrame>
  );
}

function StageCopy({ step }: { step: { label: string; title: string; text: string } }) {
  return (
    <div className="stage-copy">
      <span className="step-number">{step.label}</span>
      <h3>{step.title}</h3>
      <p>{step.text}</p>
    </div>
  );
}
