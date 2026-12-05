import type { ReactNode } from "react";
import type { Faq, PricePlan } from "./copy/types";

/** Price plans: fixed-price work and monthly legal-team plans, side by side. `action` is the
    contact button, passed in so this file stays free of the waitlist dialog's client code. */
export function PricePlans({ plans, action }: { plans: PricePlan[]; action?: ReactNode }) {
  return (
    <div className="price-grid">
      {plans.map(({ name, tagline, bestFor, items, featured }) => (
        <article className="price-plan" key={name}>
          {featured && <p className="price-flag">{featured}</p>}
          <h3>{name}</h3>
          <p className="price-tagline">{tagline}</p>
          <p className="price-best">{bestFor}</p>
          <ul role="list" className="price-items">
            {items.map(({ title, detail, price }) => (
              <li key={title}>
                <span className="price-item-name">
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </span>
                <span className="price-amount">{price}</span>
              </li>
            ))}
          </ul>
          {action}
        </article>
      ))}
    </div>
  );
}

/** Frequently asked questions as native disclosure widgets: keyboard and screen-reader
    support come with <details>, and the answers stay in the page for search engines. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq-list">
      {items.map(({ question, answer }) => (
        <details className="faq-item" key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
