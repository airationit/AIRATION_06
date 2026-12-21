import type { Metadata } from "next";
import { getJobs } from "@/lib/jobs-data";
import { generateJobSeoData, generateJobsJsonLd } from "@/lib/seo-engine";
import { JobsContent } from "@/components/jobs/jobs-content";
import { faqs } from "@/components/jobs/jobs-faq-data";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { fetchRoleCategories } from "@/lib/api/masterdata";
import type { RoleCategory } from "@/types/masterdata";

const CATEGORY_MATCHES: Record<string, string[]> = {
  softwaredevelopment: ["Software Development", "Software Engineering", "IT & Software"],
  qatesting: ["QA Testing", "Quality Assurance"],
  aiml: ["AI/ML", "AI & Machine Learning", "Data / AI"],
  productmanagement: ["Product Management"],
  operations: ["Operations"],
  hr: ["HR", "Human Resources", "HR & Admin"],
  sales: ["Sales", "Sales & BD", "Sales & Business Development"],
  customersupport: ["Customer Support"],
  marketing: ["Marketing", "Marketing / Brand / Digital Marketing"],
  uiux: ["UI/UX", "Design & Creative"],
  graphicdesign: ["Graphic Design", "Design & Creative"],
  finance: ["Finance", "Finance & Accounting", "Finance & Accounts"],
};

function normalizeCategoryName(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function resolveCategoryId(categoryName: string, categories: RoleCategory[]) {
  const candidates = CATEGORY_MATCHES[normalizeCategoryName(categoryName)] ?? [categoryName];
  const candidateNames = new Set(candidates.map(normalizeCategoryName));
  return categories.find((category) => candidateNames.has(normalizeCategoryName(category.name)))?.id;
}

export const metadata: Metadata = {
  ...pageMetadata(
    "Search Jobs & Career Opportunities | Hirance",
    "Explore verified job vacancies across top tech companies & startups in India. Swipe to apply directly on Hirance.",
    "/jobs",
  ),
  title: "Search Jobs & Career Opportunities in India (2026) | Hirance",
  description:
    "Explore verified job openings in tech, sales, design, and operations on Hirance. Swipe right to apply, get instant AI fit scores, and chat directly with employers.",
  keywords: [
    "jobs in india",
    "hirance jobs",
    "swipe to apply jobs",
    "software engineer jobs",
    "remote jobs india",
    "fresher jobs 2026",
    "sales jobs",
    "work from home jobs",
    "part time jobs",
    "top hiring companies india",
    "apply jobs online",
    "verified employer jobs",
    "full stack developer jobs",
    "react developer jobs",
    "python developer jobs",
    "telecaller jobs",
    "hr jobs in india",
    "data analyst jobs",
    "ui ux designer jobs",
    "digital marketing jobs",
    "finance and accounting jobs",
    "startup hiring india",
  ],
  alternates: {
    canonical: `${siteConfig.url}/jobs`,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${siteConfig.url}/jobs`,
    title: "Search Jobs & Career Opportunities | Hirance",
    description:
      "Explore verified job vacancies across top tech companies & startups in India. Swipe to apply directly on Hirance.",
    siteName: "Hirance",
    images: [{ url: `${siteConfig.url}/images/hirance-social.png`, width: 1200, height: 630, alt: "Find your next job on Hirance" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Search Jobs & Career Opportunities | Hirance",
    description:
      "Explore verified job openings in tech, sales, design, and operations on Hirance. Swipe right to apply and connect with employers.",
    images: [
      {
        url: `${siteConfig.url}/images/hirance-social.png`,
        alt: "Find your next job on Hirance",
      },
    ],
  },
};

interface JobsPageProps {
  searchParams?: Promise<{
    keyword?: string;
    search?: string;
    workMode?: string;
    jobType?: string;
    shift?: string;
    city?: string;
    role?: string;
    category?: string;
    filter?: string;
  }>;
}

export default async function JobsPage({ searchParams }: JobsPageProps) {
  const resolvedParams = searchParams ? await searchParams : {};
  const requestedCategory = resolvedParams.category || "";
  const roleCategories = requestedCategory ? await fetchRoleCategories() : [];
  const initialCategoryId = requestedCategory
    ? resolveCategoryId(requestedCategory, roleCategories)
    : undefined;
  const keyword =
    resolvedParams.keyword ||
    resolvedParams.search ||
    (requestedCategory && !initialCategoryId ? requestedCategory : "");
  const workModeSlug = resolvedParams.workMode;
  const jobTypeSlug = resolvedParams.jobType;
  const workShiftSlug = resolvedParams.shift;
  const citySlug = resolvedParams.city || "all";
  const roleSlug = resolvedParams.role;

  const data = await getJobs({
    limit: 10,
    page: 1,
    search: keyword || undefined,
    categoryId: initialCategoryId,
    workMode: workModeSlug,
    jobType: jobTypeSlug,
    workShift: workShiftSlug,
    citySlug: citySlug !== "all" ? citySlug : undefined,
    roleSlug,
  });

  const seo = generateJobSeoData(
    {
      pattern: "default",
      rawSlug: "",
    },
    data.totalJobs
  );

  const jsonLd = generateJobsJsonLd(seo, data.jobs);

  // Generated from the same `faqs` array rendered in the UI accordion — single source of truth
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <JobsContent
        initialJobs={data.jobs}
        totalJobs={data.totalJobs}
        heading={keyword ? `Jobs matching "${keyword}"` : requestedCategory ? `${requestedCategory} Jobs` : "Find Your Next Career Move"}
        subheading={keyword ? "Explore verified openings matching your search criteria." : requestedCategory ? `Explore verified ${requestedCategory} openings.` : "Search verified job openings across leading startups and enterprises. Apply with one swipe."}
        breadcrumbLabel={requestedCategory || keyword || "All Jobs"}
        initialSearch={keyword}
        initialCategoryId={initialCategoryId}
        workModeSlug={workModeSlug}
        jobTypeSlug={jobTypeSlug}
        workShiftSlug={workShiftSlug}
        citySlug={citySlug}
        roleSlug={roleSlug}
      />
    </>
  );
}
