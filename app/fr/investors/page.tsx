import type { Metadata } from "next";
import InvestorsPage from "../../investors-page";
import { fr } from "../../copy/fr";

/* Sites build route; the static builds render the same component from pages-site/. */
export const metadata: Metadata = { title: fr.meta.investorsTitle, description: fr.meta.investorsDescription };

export default function FRInvestorsRoute() {
  return (
    <div lang="fr">
      <InvestorsPage locale="fr" />
    </div>
  );
}
