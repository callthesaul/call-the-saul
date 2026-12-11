import type { Metadata } from "next";
import SecurityPage from "../../security-page";
import { nl } from "../../copy/nl";

/* Sites build route; the static builds render the same component from pages-site/. */
export const metadata: Metadata = { title: nl.meta.securityTitle, description: nl.meta.securityDescription };

export default function NLSecurityRoute() {
  return (
    <div lang="nl">
      <SecurityPage locale="nl" />
    </div>
  );
}
