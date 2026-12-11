import type { Metadata } from "next";
import SecurityPage from "../security-page";
import { en } from "../copy/en";

/* Sites build route; the static builds render the same component from pages-site/. */
export const metadata: Metadata = { title: en.meta.securityTitle, description: en.meta.securityDescription };

export default function SecurityRoute() {
  return <SecurityPage />;
}
