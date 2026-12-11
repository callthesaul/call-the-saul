import type { Faq } from "./copy/types";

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
