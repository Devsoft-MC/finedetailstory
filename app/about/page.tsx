import SitePage from "../site-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About the Photographer",
  description: "Meet Fine Detail Story, a candid photography and videography studio based in Thrissur, Kerala.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <SitePage page="about" />;
}
