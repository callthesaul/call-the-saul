import type { Metadata } from "next";
import PricingPage from "../../pricing-page";
import { nl } from "../../copy/nl";

/* Sites build route; the static builds render the same component from pages-site/. */
export const metadata: Metadata = { title: nl.meta.pricingTitle, description: nl.meta.pricingDescription };

export default function NLPricingRoute() {
  return (
    <div lang="nl">
      <PricingPage locale="nl" />
    </div>
  );
}
