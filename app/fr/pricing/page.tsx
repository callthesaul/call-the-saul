import type { Metadata } from "next";
import PricingPage from "../../pricing-page";
import { fr } from "../../copy/fr";

/* Sites build route; the static builds render the same component from pages-site/. */
export const metadata: Metadata = { title: fr.meta.pricingTitle, description: fr.meta.pricingDescription };

export default function FRPricingRoute() {
  return (
    <div lang="fr">
      <PricingPage locale="fr" />
    </div>
  );
}
