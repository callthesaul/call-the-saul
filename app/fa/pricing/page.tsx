import type { Metadata } from "next";
import PricingPage from "../../pricing-page";
import { fa } from "../../copy/fa";

export const metadata: Metadata = { title: fa.meta.pricingTitle, description: fa.meta.pricingDescription };

// The root layout is English; this wrapper switches the Persian page to right-to-left.
export default function PersianPricing() {
  return (
    <div lang="fa" dir="rtl">
      <PricingPage locale="fa" />
    </div>
  );
}
