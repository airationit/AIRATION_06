"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Check,
  Zap,
  Users,
  Network,
  Trophy,
  Headphones,
  ChevronDown,
  ShieldCheck,
  RefreshCw,
  Clock,
  Receipt,
  Star,
  Briefcase,
  Coins,
  FileText,
  Sparkles,
  Building2,
  Database,
  User,
  Mail,
  Phone,
  X,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { Footer } from "@/components/shared";
import type { SubscriptionPlan, EmployerPlanFeatures } from "@/lib/api/subscription";

/* ── Icon map by plan_code ── */
const PLAN_ICONS: Record<string, React.ReactNode> = {
  EMP_CONFIDENCE: <Zap className="h-5 w-5" />,
  EMP_LITE: <Users className="h-5 w-5" />,
  EMP_PRO: <Network className="h-5 w-5" />,
  EMP_MAX: <Trophy className="h-5 w-5" />,
};

/* ── Tagline map ── */
const PLAN_TAGLINES: Record<string, string> = {
  EMP_CONFIDENCE: "For 1–2 roles",
  EMP_LITE: "For small teams",
  EMP_PRO: "For regular hiring",
  EMP_MAX: "For bulk & continuous hiring",
};

/* ── Static features list (same for all plans) ── */
const STATIC_PLAN_FEATURES = [
  "Unlimited Free Job Posting",
  "Unlimited Candidate Applications",
  "One-Click AI Job Description",
  "One-Click Shortlist & Reject",
  "One-Click Bulk Interview Scheduling",
  "Bulk Selection & Rejection Messages",
  "AI Match Percentage on Every Candidate Profile",
];

/* ── Helper: format price to ₹XXXX ── */
function formatPrice(displayPrice: number): string {
  return `₹${Math.round(displayPrice)}`;
}

/* ── Helper: build feature strings from API data ── */
function buildFeatureList(plan: SubscriptionPlan): string[] {
  const features: string[] = [];
  const totalTokens = plan.token_amount + plan.bonus_token_amount;

  if (plan.bonus_token_amount > 0) {
    features.push(
      `${totalTokens.toLocaleString("en-IN")} tokens (${plan.bonus_token_amount.toLocaleString("en-IN")} bonus)`
    );
  } else {
    features.push(`${totalTokens.toLocaleString("en-IN")} tokens`);
  }

  // Extract valued_features for shortlists and job posts
  const empFeatures = plan.features as EmployerPlanFeatures;
  if (empFeatures?.valued_features) {
    const jobPosts = empFeatures.valued_features.find((f) => f.key === "job_posts_active");
    if (jobPosts) {
      features.push(`${jobPosts.value} job posts at a time`);
    }
  }

  // Validity
  if (plan.validity_days) {
    if (plan.validity_days >= 30) {
      const months = Math.round(plan.validity_days / 30);
      features.push(`${months} ${months === 1 ? "month" : "months"} validity`);
    } else {
      features.push(`${plan.validity_days} days validity`);
    }
  }

  return features;
}

/* ── Footer disclaimers ── */
const FOOTERS = [
  { icon: <Receipt className="h-4 w-4" />, text: "Prices exclude 18% GST" },
  { icon: <ShieldCheck className="h-4 w-4" />, text: "Free tokens are 1 time per company" },
  { icon: <Clock className="h-4 w-4" />, text: "Unused tokens carry forward" },
  { icon: <RefreshCw className="h-4 w-4" />, text: "Renew within 30 days to carry forward" },
];

/* ── FAQ data ── */
const EMPLOYER_FAQS = [
  {
    question: "How do I apply for jobs on Hirance?",
    answer:
      "Simply swipe right on any job card to apply instantly. Your profile and resume are sent directly to the employer—no forms, no re-uploads.",
  },
  {
    question: "Are the job listings on Hirance verified?",
    answer:
      "Yes. Every employer and job listing goes through our verification process to ensure legitimacy and quality.",
  },
  {
    question: "Can I find work from home and part time jobs on Hirance?",
    answer:
      "Absolutely. Use filters to search specifically for remote, work-from-home, and part-time opportunities across all categories.",
  },
  {
    question: "Is Hirance good for freshers looking for their first job?",
    answer:
      "Yes. Hirance has a large pool of entry-level and fresher-friendly roles. Our AI matching also helps freshers find the best-fit opportunities.",
  },
  {
    question: "What is the AI fit score on job listings?",
    answer:
      "The AI fit score (0–100%) evaluates how well a candidate's profile matches the job requirements based on skills, experience, and preferences.",
  },
  {
    question: "Is it free to search and apply for jobs on Hirance?",
    answer:
      "Yes. Job seekers can search, apply, and manage their applications completely free of charge.",
  },
  {
    question: "How can employers post jobs on Hirance?",
    answer:
      "Employers can sign up, create a company profile, and post jobs in under 60 seconds using our AI-assisted job description builder.",
  },
];

/* ── Plan Card ── */
function PlanCard({ plan }: { plan: SubscriptionPlan }) {
  const isPopular = plan.is_recommended;
  const icon = PLAN_ICONS[plan.plan_code] ?? <Zap className="h-5 w-5" />;
  const tagline = PLAN_TAGLINES[plan.plan_code] ?? plan.description;

  const totalTokens = plan.token_amount + plan.bonus_token_amount;
  const unlockCost = plan.profile_unlock_token_cost || 40;
  const shortlists = Math.floor(totalTokens / unlockCost);

  const empFeatures = plan.features as EmployerPlanFeatures;
  const activeJobs =
    empFeatures?.valued_features?.find((f) => f.key === "job_posts_active")?.value ?? 0;

  const validityLabel = plan.duration_label
    ? `${plan.duration_label} Validity`
    : plan.validity_days
      ? `${plan.validity_days} Days Validity`
      : "1 Month Validity";

  return (
    <div
      style={
        !isPopular
          ? {
            background:
              "linear-gradient(180deg, #FFFFFF 0%, #FCFFFD 52%, #FDFFFE 100%)",
          }
          : undefined
      }
      className={cn(
        "relative flex flex-col rounded-2xl border bg-white px-5 py-6 shadow-sm transition-shadow hover:shadow-md",
        isPopular ? "border-[#15803D] shadow-md" : "border-[#77A387]"
      )}
    >
      {isPopular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="rounded-full bg-[#15803D] px-4 py-1 text-xs font-semibold text-white whitespace-nowrap">
            Most Popular
          </span>
        </div>
      )}

      {/* Header: Icon + Name & Tagline */}
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
            isPopular ? "bg-[#15803D]/10 text-[#15803D]" : "bg-slate-100 text-slate-600"
          )}
        >
          {icon}
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-slate-900 leading-tight">{plan.name}</h3>
          <p className="mt-0.5 text-xs text-slate-500 truncate">{tagline}</p>
        </div>
      </div>

      {/* Price + Validity on same line */}
      <div className="mt-4 flex items-baseline gap-1.5">
        <span className="text-2xl font-semibold text-slate-900 leading-none">
          {formatPrice(plan.display_price)}
        </span>
        <span className="text-xs text-slate-500">/ {validityLabel}</span>
      </div>

      {/* 3-Column Metrics Strip */}
      <div className="mt-4 grid grid-cols-3 divide-x divide-slate-200 border-b border-slate-100 pb-4">
        <div className="pr-2">
          <div className="text-xs font-bold text-slate-900">
            {totalTokens.toLocaleString("en-IN")}
          </div>
          <div className="text-[11px] text-slate-500">Tokens</div>
        </div>
        <div className="px-2.5">
          <div className="text-xs font-bold text-slate-900">{shortlists}</div>
          <div className="text-[11px] text-slate-500">Shortlists</div>
        </div>
        <div className="pl-2.5">
          <div className="text-xs font-bold text-slate-900">{activeJobs}</div>
          <div className="text-[11px] text-slate-500">Active Jobs</div>
        </div>
      </div>

      {/* Static Features List */}
      <ul className="mt-4 flex flex-col gap-2.5">
        {STATIC_PLAN_FEATURES.map((f) => (
          <li key={f} className="flex items-start gap-2 text-xs text-slate-700 leading-snug">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D] stroke-[2.5]" />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <a
          href={siteConfig.links.employer}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "flex w-full items-center justify-center rounded-xl py-3 text-xs font-semibold transition-all",
            isPopular
              ? "bg-[#15803D] text-white hover:bg-[#166534]"
              : "border border-slate-300 text-slate-800 hover:bg-slate-50"
          )}
        >
          Get Started
        </a>
      </div>
    </div>
  );
}

/* ── Main Page Component ── */
interface EmployerPricingPageProps {
  plans: SubscriptionPlan[];
}

const FAQ_CATEGORIES = [
  {
    id: "job-posting",
    label: "Job Posting & Applications",
    icon: <Briefcase className="h-4 w-4" />,
    items: [
      {
        question: "Is job posting free on Hirance?",
        answer:
          "Yes! Hirance offers 100% free and unlimited job posting across all plans. You only pay when you shortlist candidates.",
      },
      {
        question: "Are candidate applications unlimited?",
        answer:
          "Yes. You can receive unlimited applications for your job postings without any additional charges.",
      },
      {
        question: "Do I need to pay for every job posting?",
        answer:
          "No. Job posting is completely free. You only use tokens when shortlisting candidates.",
      },
      {
        question: "How many active jobs can I post at a time?",
        answer:
          "Each plan has a limit on the number of active jobs you can keep at one time:\n• Confidence: 10 active jobs\n• Lite: 10 active jobs\n• Pro: 25 active jobs\n• Max: 50 active jobs",
      },
      {
        question: "Why is there a limit on active jobs?",
        answer:
          "The active job limit helps prevent spam and maintain genuine job listings on Hirance.",
      },
      {
        question: "Can I post new jobs after reaching my active job limit?",
        answer:
          "Yes. Simply close or deactivate an existing active job to make space for a new job posting.",
      },
    ],
  },
  {
    id: "tokens-shortlisting",
    label: "Tokens & Shortlisting",
    icon: <Coins className="h-4 w-4" />,
    items: [
      {
        question: "What are tokens on Hirance?",
        answer:
          "Tokens are used to unlock and shortlist candidates. You can use tokens to access candidate shortlisting features.",
      },
      {
        question: "How many tokens are required to shortlist one candidate?",
        answer: "Each candidate shortlist costs 40 tokens.",
      },
      {
        question: "How many candidates can I shortlist with each plan?",
        answer:
          "• Confidence: 1,000 tokens — Approx. 25 shortlists\n• Lite: 2,400 tokens — Approx. 60 shortlists\n• Pro: 6,400 tokens — Approx. 160 shortlists\n• Max: 13,000 tokens — Approx. 325 shortlists",
      },
      {
        question: "What happens when my tokens run out?",
        answer:
          "You can purchase an additional token plan to continue shortlisting candidates.",
      },
      {
        question: "Do unused tokens carry forward after plan expiry?",
        answer:
          "Yes. Unused tokens can be redeemed as an add-on with a new plan purchased within 3 months (90 days) of your previous plan's expiry.",
      },
      {
        question: "Can I redeem unused tokens without purchasing a new plan?",
        answer:
          "No. You need to purchase a new plan to redeem your unused tokens as an add-on.",
      },
      {
        question: "What happens if I don't purchase a new plan within 3 months of expiry?",
        answer:
          "Any remaining unused tokens will expire after the 3-month redemption window.",
      },
    ],
  },
  {
    id: "plans-validity",
    label: "Plan Validity & Benefits",
    icon: <FileText className="h-4 w-4" />,
    items: [
      {
        question: "How long are the plan benefits valid?",
        answer:
          "• Confidence: 15 Days\n• Lite: 1 month\n• Pro: 3 months\n• Max: 6 months",
      },
      {
        question: "Can I upgrade my current plan?",
        answer:
          "You can choose a higher plan based on your hiring requirements. The applicable upgrade terms will be shown during the purchase process.",
      },
    ],
  },
  {
    id: "ai-hiring",
    label: "AI & Hiring Features",
    icon: <Sparkles className="h-4 w-4" />,
    items: [
      {
        question: "What is the AI Candidate Match % Score?",
        answer:
          "Hirance AI evaluates candidate profiles against your job requirements and displays a match percentage to help you identify relevant candidates.",
      },
      {
        question: "What hiring tools are included in the plans?",
        answer:
          "All plans include:\n• Unlimited Free Job Posting\n• Unlimited Candidate Applications\n• AI Job Description Generator\n• One-Click Shortlist & Reject\n• Bulk Interview Scheduling\n• Bulk Selection & Rejection Messaging\n• AI Match Percentage on Every Candidate Profile",
      },
    ],
  },
  {
    id: "pricing-gst",
    label: "Pricing & GST",
    icon: <Receipt className="h-4 w-4" />,
    items: [
      {
        question: "Are the plan prices inclusive of GST?",
        answer:
          "No. All plan prices are exclusive of 18% GST. GST will be added separately at checkout.",
      },
    ],
  },
  {
    id: "enterprise",
    label: "Enterprise Solutions",
    icon: <Building2 className="h-4 w-4" />,
    items: [
      {
        question: "Do you offer customized plans for enterprises?",
        answer:
          "Yes. Enterprises with specific hiring requirements can request customized solutions.",
      },
      {
        question: "How can I get an enterprise plan?",
        answer:
          "Leave your contact details using the Request a Call Back option. Our team will contact you to discuss your requirements.",
      },
    ],
  },
  {
    id: "job-validity-data",
    label: "Job Validity & Candidate Data",
    icon: <Database className="h-4 w-4" />,
    items: [
      {
        question: "How long will a job posting remain live on Hirance?",
        answer:
          "Every job posting will remain live for 15 days from the date of posting.",
      },
      {
        question: "What happens to my job postings after 15 days?",
        answer:
          "After 15 days, the job posting will expire and will no longer be live on Hirance. You can post a new job as per your plan's active job limit.",
      },
      {
        question: "How long can I access candidate data after my plan expires?",
        answer:
          "You can access candidate data and applications received during your plan validity for up to 1 month after your plan expires.",
      },
      {
        question: "What happens to candidate data after 1 month of plan expiry?",
        answer:
          "After the 1-month post-expiry access period, your access to the candidate data will end.",
      },
      {
        question: "What happens if I purchase the same plan again?",
        answer:
          "If you purchase the same plan again, your remaining unused tokens will be added to the new plan's tokens. Your new plan validity will start from the date of the new purchase.\n\nExample:\n• Existing unused tokens: 300\n• New plan tokens: 1,000\n• Total available tokens: 1,300\n• New validity: Starts from the new purchase date.",
      },
    ],
  },
];

export function EmployerPricingPage({ plans }: EmployerPricingPageProps) {
  const [activeFaqCat, setActiveFaqCat] = useState("tokens-shortlisting");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [enterpriseOpen, setEnterpriseOpen] = useState(false);
  const [companySize, setCompanySize] = useState("1 – 50");
  const [rolesToHire, setRolesToHire] = useState("10 – 25");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (enterpriseOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [enterpriseOpen]);

  const currentCategory =
    FAQ_CATEGORIES.find((c) => c.id === activeFaqCat) ?? FAQ_CATEGORIES[1];

  return (
    <main className="min-h-screen bg-white text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-[40px] sm:pt-8 sm:pb-[40px]">
        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="font-montserrat text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
            Post Jobs for Free. Pay Only to Shortlist.
          </h1>
          <p className="mt-2.5 text-sm font-medium font-montserrat text-slate-500">
            Unlimited posts & applicants on every plan · 40 tokens/candidate
          </p>
        </div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        {/* 4-item Info Bar */}
        <div className="mt-8 rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 shadow-2xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-0 lg:divide-x lg:divide-slate-200">
            {[
              { icon: <Receipt className="h-3.5 w-3.5" />, text: "Excl. 18% GST" },
              { icon: <ShieldCheck className="h-3.5 w-3.5" />, text: "All Jobs Live For 15 days" },
              { icon: <RefreshCw className="h-3.5 w-3.5" />, text: "Renew Within 30 Days" },
              { icon: <Clock className="h-3.5 w-3.5" />, text: "Unused Tokens Carry Forward" },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center justify-start lg:justify-center gap-2.5 lg:px-4 text-xs font-medium text-slate-700"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-600">
                  {item.icon}
                </span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dark Custom Plan Banner */}
        <div
          className="mt-[80px] rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:px-10 lg:py-9 text-white shadow-lg"
          style={{
            background:
              "linear-gradient(115deg, #071316 0%, #0A1E1E 55%, #07291E 100%)",
          }}
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/60 px-3 py-1 text-[10px] font-semibold tracking-wider text-emerald-400 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>TAILORED TO YOU</span>
              </div>

              <h2 className="font-montserrat mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Build your{" "}
                <span className="italic font-normal text-emerald-400">
                  custom plan
                </span>
              </h2>

              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Hiring beyond our standard plans? Share your scale and we&apos;ll design
                token limits, pricing, and support around the way you hire.
              </p>

              <div className="mt-5 flex flex-wrap lg:flex-nowrap items-center gap-2">
                {[
                  "Custom token limits",
                  "Volume pricing",
                  "Dedicated support",
                  "Flexible billing",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-white/10 bg-[#1D2831] px-3 py-1 text-[11px] font-medium text-slate-200"
                  >
                    <Check className="h-3 w-3 text-emerald-400" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0 flex flex-col items-start lg:items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setEnterpriseOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] hover:bg-[#166534] px-6 py-3 text-xs sm:text-sm font-semibold text-white transition-colors shadow-sm cursor-pointer"
              >
                <span>Request a call back</span>
                <span aria-hidden="true">→</span>
              </button>
              <span className="text-[11px] text-slate-400">
                Personal reply from our team
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Earn Free Tokens Section */}
      <section className="pt-[40px] pb-[45px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[10px] font-bold tracking-wider text-amber-700 uppercase">
              <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
              <span>BONUS TOKENS</span>
            </div>
            <h2 className="font-montserrat mt-3 text-[1.875rem] font-semibold tracking-tight text-slate-900">
              Earn{" "}
              <span className="font-lora font-normal text-[#15803D]">
                free tokens
              </span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-500">
              Help us grow and unlock bonus tokens for candidate shortlisting.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Card 1: Follow us */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50 text-xs font-bold text-[#15803D]">
                      1
                    </span>
                    <h3 className="text-base font-bold text-slate-900">Follow us</h3>
                  </div>
                  <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                    Up to +200
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Get <span className="font-semibold text-slate-800">50 tokens</span> for every
                  platform you follow. Follow all four to unlock the full 200.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { name: "Instagram", icon: "/icons/instagram.png" },
                  { name: "LinkedIn", icon: "/icons/linkedin.png" },
                  { name: "Facebook", icon: "/icons/facebook.png" },
                  { name: "YouTube", icon: "/icons/youtube.png" },
                ].map((platform) => (
                  <a
                    key={platform.name}
                    href={siteConfig.links.employer}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-[50px] items-center justify-between rounded-xl border border-slate-200 px-3.5 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Image
                        src={platform.icon}
                        alt={platform.name}
                        width={18}
                        height={18}
                        className="h-[18px] w-[18px] shrink-0 object-contain"
                      />
                      <span>{platform.name}</span>
                    </span>
                    <span className="font-bold text-[#15803D]">+50</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Card 2: Refer a company */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50 text-xs font-bold text-[#15803D]">
                      2
                    </span>
                    <h3 className="text-base font-bold text-slate-900">Refer a company</h3>
                  </div>
                  <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                    +400
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Know a company that&apos;s hiring? Refer them to Hirance and earn{" "}
                  <span className="font-semibold text-slate-800">400 tokens</span> when they
                  post their first job.
                </p>

                <div className="mt-5 flex flex-col gap-3">
                  <div className="flex h-[50px] items-center gap-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white border border-emerald-200 text-[#15803D]">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-semibold text-[#15803D] leading-tight">
                        400 tokens credited instantly
                      </p>
                      <p className="text-[11px] text-slate-600 leading-tight truncate">
                        When they sign up and post their first job
                      </p>
                    </div>
                  </div>

                  <a
                    href={siteConfig.links.employer}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-[50px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-xs font-semibold text-white transition-colors"
                  >
                    <span>Refer now</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section with Left Category Sidebar */}
      <section className="pt-[45px] pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-500">
              Everything you need to know about hiring on Hirance
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 lg:gap-10 items-start">
            {/* Left Categories */}
            <div className="flex flex-col gap-1">
              {FAQ_CATEGORIES.map((cat) => {
                const isActive = cat.id === activeFaqCat;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveFaqCat(cat.id);
                      setOpenFaq(0);
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium transition-colors text-left",
                      isActive
                        ? "bg-[#1D63ED] text-white font-semibold shadow-xs"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      {cat.icon}
                      <span>{cat.label}</span>
                    </span>
                    <span
                      className={cn(
                        "text-[11px]",
                        isActive ? "text-blue-100" : "text-slate-400"
                      )}
                    >
                      {cat.items.length}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Accordion Cards */}
            <div className="flex flex-col gap-2.5">
              {currentCategory.items.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className={cn(
                      "rounded-xl border bg-white transition-colors",
                      isOpen
                        ? "border-[#8A8A8A] shadow-2xs"
                        : "border-slate-200/80"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between px-4 py-3.5 text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="text-[16px] font-semibold text-slate-900 pr-4">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200",
                          isOpen && "rotate-180 text-blue-600"
                        )}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3.5 pr-8">
                        <p className="whitespace-pre-line text-[14px] font-medium text-[#4c4c4c] leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Plan Request Modal */}
      {enterpriseOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4"
          onClick={() => setEnterpriseOpen(false)}
        >
          <div
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setEnterpriseOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-lg font-bold text-slate-900">
              Contact us for an Enterprise Plan
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Tell us about your hiring needs and we&apos;ll get in touch shortly.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-5 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 focus-within:border-blue-500">
                    <User className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      className="w-full text-xs text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Work Email <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 focus-within:border-blue-500">
                    <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your work email"
                      className="w-full text-xs text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Phone (WhatsApp) <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 focus-within:border-blue-500">
                    <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <input
                      type="tel"
                      required
                      placeholder="Enter your phone number"
                      className="w-full text-xs text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Company Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 focus-within:border-blue-500">
                    <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      required
                      placeholder="Enter your company name"
                      className="w-full text-xs text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Company Size <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["1 – 50", "51 – 200", "201 – 1000", "1000+"].map((size) => {
                    const active = companySize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setCompanySize(size)}
                        className={cn(
                          "flex items-center gap-2 rounded-lg border px-3 py-2 text-xs transition-colors",
                          active
                            ? "border-blue-500 bg-blue-50/50 text-blue-700 font-semibold"
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                        )}
                      >
                        <span
                          className={cn(
                            "h-3.5 w-3.5 rounded-full border flex items-center justify-center shrink-0",
                            active ? "border-blue-600" : "border-slate-300"
                          )}
                        >
                          {active && <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />}
                        </span>
                        <span>{size}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Roles to Hire (next 3 months) <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["10 – 25", "25 – 50", "50 – 100", "100+"].map((roles) => {
                    const active = rolesToHire === roles;
                    return (
                      <button
                        key={roles}
                        type="button"
                        onClick={() => setRolesToHire(roles)}
                        className={cn(
                          "flex items-center gap-2 rounded-lg border px-3 py-2 text-xs transition-colors",
                          active
                            ? "border-blue-500 bg-blue-50/50 text-blue-700 font-semibold"
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                        )}
                      >
                        <span
                          className={cn(
                            "h-3.5 w-3.5 rounded-full border flex items-center justify-center shrink-0",
                            active ? "border-blue-600" : "border-slate-300"
                          )}
                        >
                          {active && <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />}
                        </span>
                        <span>{roles}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Message (optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us more about your hiring needs..."
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D63ED] hover:bg-[#1E4FD6] py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                <span>{submitted ? "Request Submitted" : "Submit Request"}</span>
                <span aria-hidden="true">→</span>
              </button>

              <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 text-xs text-slate-600">
                <CheckCircle2 className="h-4 w-4 text-[#15803D] shrink-0" />
                <span>Thanks! Our team will contact you within 24 hours.</span>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </main>
  );
}
