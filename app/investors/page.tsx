import type { Metadata } from "next";
import InvestorsPage from "../investors-page";
import { en } from "../copy/en";

/* Sites build route; the static builds render the same component from pages-site/. */
export const metadata: Metadata = { title: en.meta.investorsTitle, description: en.meta.investorsDescription };

export default function InvestorsRoute() {
  return <InvestorsPage />;
}
