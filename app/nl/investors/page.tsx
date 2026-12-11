import type { Metadata } from "next";
import InvestorsPage from "../../investors-page";
import { nl } from "../../copy/nl";

/* Sites build route; the static builds render the same component from pages-site/. */
export const metadata: Metadata = { title: nl.meta.investorsTitle, description: nl.meta.investorsDescription };

export default function NLInvestorsRoute() {
  return (
    <div lang="nl">
      <InvestorsPage locale="nl" />
    </div>
  );
}
