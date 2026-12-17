import SitePage from "../site-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photography & Videography Portfolio",
  description: "Explore wedding, engagement, family and portrait photography by Fine Detail Story in Thrissur.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return <SitePage page="gallery" />;
}
