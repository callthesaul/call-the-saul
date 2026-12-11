import type { Metadata } from "next";
import PricingPage from "../pricing-page";
import { en } from "../copy/en";

/* Sites build route; the static builds render the same component from pages-site/. */
export const metadata: Metadata = { title: en.meta.pricingTitle, description: en.meta.pricingDescription };

export default function PricingRoute() {
  return <PricingPage />;
}
