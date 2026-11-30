"use client";

import React, { useState } from "react";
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
  EMP_MAX: "For bulk / continuous hiring",
};

/* ── Helper: format price to ₹X,XXX ── */
function formatPrice(displayPrice: number): string {
  return `₹${Math.round(displayPrice).toLocaleString("en-IN")}`;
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
  const featureList = buildFeatureList(plan);
  const months = plan.validity_days ? Math.round(plan.validity_days / 30) : 1;
  const periodLabel = months <= 1 ? "per month" : `per ${months} months`;

  return (
    <div
      className={cn(
        "relative flex flex-col min-h-[390px] rounded-2xl border bg-white px-6 py-7 shadow-sm transition-shadow hover:shadow-md",
        isPopular ? "border-[#15803D] shadow-md" : "border-slate-200"
      )}
    >
      {isPopular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="rounded-full bg-[#15803D] px-4 py-1 text-xs font-semibold text-white whitespace-nowrap">
            Most Popular
          </span>
        </div>
      )}

      <div
        className={cn(
          "mb-4 flex h-10 w-10 items-center justify-center rounded-xl",
          isPopular ? "bg-[#15803D]/10 text-[#15803D]" : "bg-slate-100 text-slate-600"
        )}
      >
        {icon}
      </div>

      <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
      <p className="mt-0.5 text-xs text-slate-500">{tagline}</p>

      <div className="mt-3.5">
        <div className="text-2xl font-extrabold text-slate-900 leading-tight">
          {formatPrice(plan.display_price)}*
        </div>
        <div className="mt-0.5 text-xs text-slate-500">{periodLabel}</div>
      </div>

      <div className="my-5 border-t border-slate-100" />

      <ul className="flex flex-col gap-3">
        {featureList.map((f) => (
          <li key={f} className="flex items-start gap-2 text-xs text-slate-700">
            <span
              className={cn(
                "mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full",
                isPopular
                  ? "bg-[#15803D]/10 text-[#15803D]"
                  : "bg-slate-100 text-slate-500"
              )}
            >
              <Check className="h-2 w-2 stroke-[3]" />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        <a
          href={siteConfig.links.employer}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "flex w-full items-center justify-center rounded-full py-2 text-xs font-semibold transition-all",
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

export function EmployerPricingPage({ plans }: EmployerPricingPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-white text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-14">
        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
            Begin Hiring{" "}
            <span className="font-serif  font-normal">Efficiently</span>
          </h1>
          <p className="mt-2.5 text-sm text-slate-500">
            Simple, flexible plans for your hiring needs
          </p>
        </div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        {/* Enterprise banner */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100">
              <Headphones className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">For Large Enterprises</p>
              <p className="text-xs text-slate-500">
                Leave your contact details for customized solutions.
              </p>
            </div>
          </div>
          <a
            href={siteConfig.links.employer}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-black transition-colors"
          >
            Request a call back
          </a>
        </div>

        {/* Footer notes */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {FOOTERS.map((f) => (
            <div key={f.text} className="flex items-center gap-2 text-xs text-slate-500">
              <span className="shrink-0 text-slate-400">{f.icon}</span>
              {f.text}
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <section className="border-t border-slate-100 py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
              Frequently Asked Questions

            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-500">
              Everything you need to know about finding jobs on Hirance.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {EMPLOYER_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[16px] font-semibold text-slate-900 pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-4 pr-8">
                      <p className="text-[14px] text-slate-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
