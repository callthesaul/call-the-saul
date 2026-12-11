import type { Item } from "./copy/types";

/** Editorial cards with a red top rule, three to a row (or `columns` to a row on wide screens). */
export function ServiceCards({ items, columns = 3 }: { items: Item[]; columns?: 2 | 3 | 4 }) {
  return (
    <div className={`service-grid service-grid-${columns}`}>
      {items.map(({ title, text }) => (
        <article className="service-card" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}
