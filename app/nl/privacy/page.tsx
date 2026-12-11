import type { Metadata } from "next";
import PrivacyPage from "../../privacy-page";
import { nl } from "../../copy/nl";

/* Sites build route; the static builds render the same component from pages-site/. */
export const metadata: Metadata = { title: nl.meta.privacyTitle, description: nl.meta.privacyDescription };

export default function NLPrivacyRoute() {
  return (
    <div lang="nl">
      <PrivacyPage locale="nl" />
    </div>
  );
}
