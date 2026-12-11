import type { Metadata } from "next";
import LandingPage from "./landing-page";
import { en } from "./copy/en";

/* Sites build route; the static builds render the same component from pages-site/. */
export const metadata: Metadata = { title: en.meta.landingTitle, description: en.meta.landingDescription };

export default function LandingRoute() {
  return <LandingPage />;
}
