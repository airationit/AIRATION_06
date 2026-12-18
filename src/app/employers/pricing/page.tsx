import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getEmployerPlans, type SubscriptionPlan } from "@/lib/api/subscription";
import { EmployerPricingPage } from "@/components/employers/employer-pricing-page";

export const metadata: Metadata = {
  title: "Employer Pricing | Hire Efficiently – Hirance",
  description:
    "Simple, flexible hiring plans for every team size. From occasional to bulk hiring — Confidence, Lite, Pro, and Max plans. Start hiring on Hirance today.",
  alternates: {
    canonical: `${siteConfig.url}/employers/pricing`,
  },
  openGraph: {
    locale: "en_IN",
    title: "Hirance Employer Pricing | Begin Hiring Efficiently",
    description:
      "Simple, flexible plans for your hiring needs. Post jobs free and pay only for the candidates you shortlist.",
    url: `${siteConfig.url}/employers/pricing`,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/employers/opengraph-image.png`,
        width: 1731,
        height: 909,
        alt: "Flexible hiring plans for employers on Hirance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hirance Employer Pricing | Begin Hiring Efficiently",
    description:
      "Confidence, Lite, Pro, and Max plans — simple pricing for every hiring need.",
    images: [
      {
        url: `${siteConfig.url}/employers/opengraph-image.png`,
        alt: "Flexible hiring plans for employers on Hirance",
      },
    ],
  },
};

export default async function EmployersPricing() {
  let plans: SubscriptionPlan[] = [];
  try {
    plans = await getEmployerPlans();
  } catch {
    // fallback to empty
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Hirance Employer Pricing Plans",
    description:
      "Simple, flexible hiring plans for every team size on Hirance.",
    url: `${siteConfig.url}/employers/pricing`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EmployerPricingPage plans={plans} />
    </>
  );
}
