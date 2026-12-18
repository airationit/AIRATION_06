import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { EmployersContent } from "@/components/employers/employers-content";

export const metadata: Metadata = {
  title: "Job Posting in Minutes — Hire Fast with Hirance for Employers",
  description:
    "Effortless bulk applicant tracking, AI-powered matching, and deep analytics. Post jobs in minutes and connect with pre-matched candidates directly on Hirance.",
  keywords: [
    "Hirance for employers",
    "job posting in minutes",
    "hire talent fast",
    "AI candidate matching",
    "bulk applicant tracking",
    "employer recruitment dashboard India",
  ],
  alternates: {
    canonical: "https://hirance.com/employers",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://hirance.com/employers",
    title: "Job Posting in Minutes — Hirance for Employers",
    description:
      "Effortless bulk applicant tracking, AI-powered matching, and deep analytics. Hire the right talent in minutes.",
    siteName: "Hirance",
    images: [
      {
        url: `${siteConfig.url}/employers/opengraph-image.png`,
        width: 1731,
        height: 909,
        alt: "Hirance for Employers - Job Posting in Minutes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Job Posting in Minutes | Hirance for Employers",
    description:
      "Effortless bulk applicant tracking, AI-powered matching, and deep analytics.",
    images: [
      {
        url: `${siteConfig.url}/employers/opengraph-image.png`,
        alt: "Hirance for Employers",
      },
    ],
  },
};

const employerSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Hirance for Employers",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, iOS, Android",
  description:
    "Next-generation hiring platform with instant AI match scores, 60-second job posting, and direct candidate outreach.",
  url: "https://hirance.com/employers",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  publisher: {
    "@type": "Organization",
    name: "Hirance",
    url: "https://hirance.com",
    logo: "https://hirance.com/images/icon.png",
  },
};

export default function EmployersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(employerSchema) }}
      />
      <EmployersContent />
    </>
  );
}
