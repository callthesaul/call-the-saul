import type { Metadata } from "next";
import LandingPage from "../landing-page";
import { fr } from "../copy/fr";

/* Sites build route; the static builds render the same component from pages-site/. */
export const metadata: Metadata = { title: fr.meta.landingTitle, description: fr.meta.landingDescription };

export default function FRLandingRoute() {
  return (
    <div lang="fr">
      <LandingPage locale="fr" />
    </div>
  );
}
