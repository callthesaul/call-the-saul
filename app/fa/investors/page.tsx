import type { Metadata } from "next";
import InvestorsPage from "../../investors-page";
import { fa } from "../../copy/fa";

export const metadata: Metadata = { title: fa.meta.investorsTitle, description: fa.meta.investorsDescription };

// The root layout is English; this wrapper switches the Persian page to right-to-left.
export default function PersianInvestors() {
  return (
    <div lang="fa" dir="rtl">
      <InvestorsPage locale="fa" />
    </div>
  );
}
