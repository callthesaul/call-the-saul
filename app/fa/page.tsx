import type { Metadata } from "next";
import LandingPage from "../landing-page";
import { fa } from "../copy/fa";

export const metadata: Metadata = { title: fa.meta.landingTitle, description: fa.meta.landingDescription };

// The root layout is English; this wrapper switches the Persian page to right-to-left.
export default function PersianHome() {
  return (
    <div lang="fa" dir="rtl">
      <LandingPage locale="fa" />
    </div>
  );
}
