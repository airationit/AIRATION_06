import { siteConfig } from "@/config/site";
import { RequestDemoContent } from "@/components/demo/request-demo-content";
import type { Metadata } from "next";

const demoUrl = `${siteConfig.url}/employers/demo`;
const demoTitle = "Request an Employer Demo | Hirance";
const demoDescription =
  "Schedule a personalized walkthrough of the Hirance employer platform and see how it can streamline your hiring process.";

export const metadata: Metadata = {
  title: demoTitle,
  description: demoDescription,
  keywords: [
    "Hirance employer demo",
    "request demo Hirance",
    "employer hiring platform demo",
    "recruitment platform demo",
  ],
  alternates: {
    canonical: demoUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: demoUrl,
    title: demoTitle,
    description: demoDescription,
    siteName: "Hirance",
    images: [
      {
        url: `${siteConfig.url}/employers/opengraph-image.png`,
        width: 1731,
        height: 909,
        alt: "Request an Employer Demo - Hirance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: demoTitle,
    description: demoDescription,
    images: [
      {
        url: `${siteConfig.url}/employers/opengraph-image.png`,
        alt: "Request an employer demo from Hirance",
      },
    ],
  },
};

export default function EmployersDemoPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: demoTitle,
    url: demoUrl,
    description: demoDescription,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: siteConfig.logo,
      slogan: "Swipe. Match. Get Hired.",
    },
    mainEntity: {
      "@type": "ContactPoint",
      telephone: "+91-7309510718",
      email: "hello@hirance.com",
      contactType: "sales and recruitment demo",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RequestDemoContent />
    </>
  );
}
