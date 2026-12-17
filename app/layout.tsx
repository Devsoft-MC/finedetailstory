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
  icons: {
    icon: "/images/fine-detail-favicon.png",
    apple: "/images/fine-detail-favicon.png",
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
        "@type": ["LocalBusiness", "ProfessionalService", "PhotographyBusiness"],
        "@id": `${siteUrl}/#business`,
        name: "Fine Detail Story",
        description: "Photography and videography studio for weddings, engagements, naming ceremonies, birthdays, baptisms and family shoots.",
        url: siteUrl,
        telephone: "+919745844184",
        image: `${siteUrl}/images/hero-wedding-portrait.webp`,
        logo: `${siteUrl}/images/fine-detail-logo.png`,
        priceRange: "₹₹",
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
        sameAs: [
          "https://www.instagram.com/finedetail_story",
          "https://www.threads.com/@finedetail_story",
          "https://www.facebook.com/707206169144385",
        ],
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
