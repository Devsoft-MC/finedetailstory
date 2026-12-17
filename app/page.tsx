import SitePage from "./site-page";
import type { Metadata } from "next";
import { faqData } from "./faq-data";

export const metadata: Metadata = {
  title: "Wedding Photographer in Thrissur",
  description: "Fine Detail Story creates candid wedding photography and films in Thrissur and across Kerala.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.finedetailstory.com/#faq",
    mainEntity: faqData.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SitePage page="home" />
    </>
  );
}
