import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://www.finedetailstory.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Fine Detail Story",
  authors: [{ name: "Fine Detail Story", url: siteUrl }],
  creator: "Fine Detail Story",
  publisher: "Fine Detail Story",
  category: "Photography and Videography",
  title: {
    default: "Fine Detail Story | Wedding Photographer in Thrissur",
    template: "%s | Fine Detail Story",
  },
  description: "Photography and videography for weddings, engagements, naming ceremonies, birthdays and baptisms in Thrissur, Kerala.",
  keywords: [
    "best photography in Thrissur",
    "budget friendly photography in Thrissur",
    "wedding photographer Thrissur",
    "wedding videographer Thrissur",
    "Kerala wedding photography",
    "engagement photographer Kerala",
    "naming ceremony photography",
    "baby photography Thrissur",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Fine Detail Story",
    title: "Fine Detail Story | Photography & Videography in Thrissur",
    description: "Candid wedding, engagement and family photography and videography across Kerala.",
    images: [
      {
        url: "/images/hero-wedding-portrait.webp",
        width: 768,
        height: 1152,
        alt: "Fine Detail Story wedding photography",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fine Detail Story | Photography & Videography in Thrissur",
    description: "Candid wedding, engagement and family photography and videography across Kerala.",
    images: ["/images/hero-wedding-portrait.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "geo.region": "IN-KL",
    "geo.placename": "Thrissur, Kerala, India",
    "geo.position": "10.15652595;76.3179919",
    ICBM: "10.15652595, 76.3179919",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Fine Detail Story",
        description: "Photography and videography for weddings, engagements, naming ceremonies, birthdays, baptisms and family shoots in Thrissur and Kerala.",
        inLanguage: "en-IN",
        publisher: { "@id": `${siteUrl}/#business` },
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: siteUrl,
        name: "Fine Detail Story | Photography & Videography in Thrissur",
        description: "Candid wedding, engagement and family photography and videography across Kerala.",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#business` },
        inLanguage: "en-IN",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".lead", "#faq"],
        },
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService", "PhotographyBusiness"],
        "@id": `${siteUrl}/#business`,
        name: "Fine Detail Story",
        description: "Photography and videography studio for weddings, engagements, naming ceremonies, birthdays, baptisms and family shoots.",
        url: siteUrl,
        telephone: "+919745844184",
        image: `${siteUrl}/images/hero-wedding-portrait.webp`,
        logo: `${siteUrl}/images/fine-detail-logo.png`,
        priceRange: "₹₹",
        slogan: "Weddings, told softly.",
        founder: {
          "@type": "Person",
          name: "Vinu",
          jobTitle: "Photographer",
          sameAs: "https://www.instagram.com/vinu_finedetailstory",
        },
        availableLanguage: ["English", "Malayalam"],
        knowsAbout: [
          "Wedding photography",
          "Wedding videography",
          "Engagement photography",
          "Naming ceremony photography",
          "Baby photography",
          "Candid photography",
          "Best photography in Thrissur",
          "Budget-friendly photography in Thrissur",
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Menachery building, Palakkal Angadi Road, Pallikkulam",
          addressLocality: "Thrissur",
          addressRegion: "Kerala",
          postalCode: "680005",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 10.15652595,
          longitude: 76.3179919,
        },
        areaServed: ["Thrissur", "Kerala"],
        hasMap: "https://maps.app.goo.gl/cwSW9rCs83DyexFr6",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+919745844184",
          contactType: "customer service",
          areaServed: "IN",
        },
        hasOfferCatalog: {
          "@id": `${siteUrl}/#offer-catalog`,
        },
        sameAs: [
          "https://www.instagram.com/finedetail_story",
          "https://www.threads.com/@finedetail_story",
          "https://www.facebook.com/707206169144385",
        ],
      },
      {
        "@type": "OfferCatalog",
        "@id": `${siteUrl}/#offer-catalog`,
        name: "Fine Detail Story photography and videography packages",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Wedding Story",
            description: "Complete wedding photography and videography package with a wedding album and highlights video.",
            url: `${siteUrl}/packages`,
            price: "44999",
            priceCurrency: "INR",
            seller: { "@id": `${siteUrl}/#business` },
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${siteUrl}/#photography-services`,
        name: "Photography and videography services",
        description: "Candid photography and videography for weddings, engagements, naming ceremonies, birthdays, baptisms, baby shoots and model shoots.",
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: ["Thrissur", "Kerala"],
        serviceType: ["Wedding photography", "Wedding videography", "Event photography", "Candid photography"],
        url: siteUrl,
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
