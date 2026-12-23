import type { Metadata, Viewport } from "next";
import "./globals.css";
import { RESTAURANT_CONFIG } from "@/data/restaurant";

export const viewport: Viewport = {
  themeColor: "#10100F",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: `${RESTAURANT_CONFIG.brandName} — Authentic Taste. Unforgettable Experience.`,
  description:
    "Discover the rich aroma, slow-crafted South Indian biriyanis, smoky charcoal grills, and crisp starters of Salem VS Biriyani.",
  keywords: [
    "Salem VS Biriyani",
    "South Indian Biriyani",
    "Salem restaurant",
    "Chicken Biriyani",
    "Mutton Dum Biriyani",
    "Pepper Charcoal Grill",
    "Coimbatore restaurant",
  ],
  openGraph: {
    title: `${RESTAURANT_CONFIG.brandName} — The Art of Perfect Biriyani`,
    description:
      "Rich aroma, authentic flavours, and warm South Indian hospitality. Explore the menu, gallery, and direct ordering options.",
    type: "website",
    locale: "en_IN",
    siteName: RESTAURANT_CONFIG.brandName,
    images: [
      {
        url: "/images/hero-biriyani.jpg",
        width: 1200,
        height: 675,
        alt: "Salem VS Biriyani signature saffron dum biriyani platter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${RESTAURANT_CONFIG.brandName} — The Art of Perfect Biriyani`,
    description:
      "Discover the rich aroma, authentic flavours, and unforgettable taste of Salem VS Biriyani.",
    images: ["/images/hero-biriyani.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Only emit structured data fields strictly backed by supplied/public info
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: RESTAURANT_CONFIG.brandName,
    servesCuisine: ["South Indian", "Biriyani", "Grill"],
    sameAs: [RESTAURANT_CONFIG.instagramUrl],
    image: "/images/hero-biriyani.jpg",
    email: RESTAURANT_CONFIG.email,
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#10100F] text-[#F8F2E9] antialiased selection:bg-[#D97724]/30">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
