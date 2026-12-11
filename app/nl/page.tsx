import type { Metadata } from "next";
import LandingPage from "../landing-page";
import { nl } from "../copy/nl";

/* Sites build route; the static builds render the same component from pages-site/. */
export const metadata: Metadata = { title: nl.meta.landingTitle, description: nl.meta.landingDescription };

export default function NLLandingRoute() {
  return (
    <div lang="nl">
      <LandingPage locale="nl" />
    </div>
  );
}
