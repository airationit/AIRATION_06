import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { siteConfig } from "@/config/site";
import { AtsCheckerContent } from "@/components/resume-builder/ats-checker-content";
import { Footer } from "@/components/shared/footer";

export const metadata: Metadata = pageMetadata(
  "Free ATS Score Checker | Hirance",
  "Check your resume's ATS score for free. Upload a PDF, Word (.docx), or text resume — analyzed privately in your browser with clear fixes and keyword matching.",
  "/ats-checker"
);

export default function AtsCheckerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Hirance ATS Score Checker",
    url: `${siteConfig.url}/ats-checker`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "en-IN",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AtsCheckerContent />
      <Footer />
    </>
  );
}
