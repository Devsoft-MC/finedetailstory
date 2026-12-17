import SitePage from "../site-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wedding Photography Packages",
  description: "Book complete wedding photography and videography coverage in Thrissur for ₹44,999.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  return <SitePage page="packages" />;
}
