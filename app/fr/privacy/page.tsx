import type { Metadata } from "next";
import PrivacyPage from "../../privacy-page";
import { fr } from "../../copy/fr";

/* Sites build route; the static builds render the same component from pages-site/. */
export const metadata: Metadata = { title: fr.meta.privacyTitle, description: fr.meta.privacyDescription };

export default function FRPrivacyRoute() {
  return (
    <div lang="fr">
      <PrivacyPage locale="fr" />
    </div>
  );
}
