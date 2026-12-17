import SitePage from "../site-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Check Your Photography Date",
  description: "Check availability and contact Fine Detail Story for wedding, engagement and family photo or video coverage in Thrissur.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <SitePage page="contact" />;
}
