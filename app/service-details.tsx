import type { ServiceItem } from "./copy/types";

/** Shared editorial cards for service details and the investor narrative. */
export function ServiceCards({ items }: { items: ServiceItem[] }) {
  return (
    <div className="service-grid">
      {items.map(({ title, text }) => (
        <article className="service-card" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}
