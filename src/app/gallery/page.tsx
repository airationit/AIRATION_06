import { siteConfig } from "@/config/site";
﻿import type { Metadata } from "next";
import { GalleryContent } from "@/components/gallery/gallery-content";

export const metadata: Metadata = {
  title: "Team & Culture Gallery | Hirance",
  description: "Explore life at Hirance — the passionate team of builders, engineers, and talent specialists creating India's next-generation hiring platform.",
  keywords: ["Hirance team", "Hirance gallery", "Hirance culture", "life at Hirance", "tech team India", "Hirance team photos"],
  alternates: { canonical: "https://hirance.com/gallery" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://hirance.com/gallery",
    title: "Team & Culture Gallery | Hirance",
    description: "Meet the passionate team behind Hirance — the builders shaping modern hiring in India.",
    siteName: "Hirance",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Hirance - Swipe. Match. Get Hired." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery | Hirance Launch Event",
    description: "Behind every swipe is a story. Explore the Hirance launch event gallery.",
    images: [{ url: siteConfig.ogImage, alt: "Hirance - Swipe. Match. Get Hired." }],
  },
};

export default function GalleryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Hirance Team & Culture Gallery",
    url: "https://hirance.com/gallery",
    description: "Photos and moments showcasing the passionate team and culture behind Hirance.",
    publisher: {
      "@type": "Organization",
      name: "Hirance",
      url: "https://hirance.com",
      logo: "https://hirance.com/images/logo.svg",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GalleryContent />
    </>
  );
}
