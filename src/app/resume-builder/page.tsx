import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { fetchRoleCategories, fetchSkills } from "@/lib/api/masterdata";
import { siteConfig } from "@/config/site";
import { ResumeBuilderContent } from "@/components/resume-builder/resume-builder-content";
import { Footer } from "@/components/shared/footer";

export const metadata: Metadata = pageMetadata(
  "Free Resume Builder | Hirance",
  "Build an ATS-friendly resume step by step for free. No sign-up. For freshers, experienced professionals, and 10th, 12th, ITI and diploma job seekers. Download as PDF.",
  "/resume-builder"
);

export default async function ResumeBuilderPage() {
  const [roleCategories, apiSkills] = await Promise.all([
    fetchRoleCategories(),
    fetchSkills(),
  ]);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Hirance Resume Builder",
    url: `${siteConfig.url}/resume-builder`,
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
      <ResumeBuilderContent
        roleCategories={roleCategories}
        apiSkills={apiSkills}
      />
      <Footer />
    </>
  );
}
