import type { Metadata } from "next";
import SecurityPage from "../../security-page";
import { fr } from "../../copy/fr";

/* Sites build route; the static builds render the same component from pages-site/. */
export const metadata: Metadata = { title: fr.meta.securityTitle, description: fr.meta.securityDescription };

export default function FRSecurityRoute() {
  return (
    <div lang="fr">
      <SecurityPage locale="fr" />
    </div>
  );
}
