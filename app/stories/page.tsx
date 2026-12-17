import SitePage from "../site-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wedding, Engagement & Family Stories",
  description: "View wedding, engagement, naming ceremony and baby photography stories from Fine Detail Story in Kerala.",
  alternates: { canonical: "/stories" },
};

export default function StoriesPage() {
  return <SitePage page="stories" />;
}
