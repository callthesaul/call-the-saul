import type { Metadata } from "next";
import PrivacyPage from "../privacy-page";
import { en } from "../copy/en";

/* Sites build route; the static builds render the same component from pages-site/. */
export const metadata: Metadata = { title: en.meta.privacyTitle, description: en.meta.privacyDescription };

export default function PrivacyRoute() {
  return <PrivacyPage />;
}
