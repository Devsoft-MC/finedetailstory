import SitePage from "./site-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wedding Photographer in Thrissur",
  description: "Fine Detail Story creates candid wedding photography and films in Thrissur and across Kerala.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return <SitePage page="home" />;
}
