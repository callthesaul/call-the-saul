import type { Metadata } from "next";
import PricingPage from "../pricing-page";
import { en } from "../copy/en";

export const metadata: Metadata = { title: en.meta.pricingTitle, description: en.meta.pricingDescription };

export default function Pricing() {
  return <PricingPage />;
}
