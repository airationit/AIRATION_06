"use client";

import React, { useState } from "react";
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
} from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { Footer } from "@/components/shared";
import {
  type SubscriptionPlan,
  type EmployerPlanFeatures,
} from "@/lib/api/subscription";
import { EmployerCustomPlanModal } from "@/components/employers/employer-custom-plan-modal";
import {
  DEFAULT_EMPLOYER_PRICING_FAQ_CATEGORY,
  EMPLOYER_PRICING_FAQ_CATEGORIES,
} from "@/components/employers/employer-pricing-faqs";

const FAQ_CATEGORY_ICONS = {
  briefcase: <Briefcase className="h-4 w-4" />,
  coins: <Coins className="h-4 w-4" />,
  "file-text": <FileText className="h-4 w-4" />,
  sparkles: <Sparkles className="h-4 w-4" />,
  receipt: <Receipt className="h-4 w-4" />,
  building: <Building2 className="h-4 w-4" />,
  database: <Database className="h-4 w-4" />,
};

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
        "relative flex flex-col rounded-2xl border bg-card px-5 py-6 shadow-sm transition-shadow hover:shadow-md",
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
        <span className="text-lg sm:text-2xl font-semibold text-slate-900 leading-none">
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
          <div className="text-xs text-slate-500">Tokens</div>
        </div>
        <div className="px-2.5">
          <div className="text-xs font-bold text-slate-900">{shortlists}</div>
          <div className="text-xs text-slate-500">Shortlists</div>
        </div>
        <div className="pl-2.5">
          <div className="text-xs font-bold text-slate-900">{activeJobs}</div>
          <div className="text-xs text-slate-500">Active Jobs</div>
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

export function EmployerPricingPage({ plans }: EmployerPricingPageProps) {
  const [activeFaqCat, setActiveFaqCat] = useState(
    DEFAULT_EMPLOYER_PRICING_FAQ_CATEGORY
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentCategory =
    EMPLOYER_PRICING_FAQ_CATEGORIES.find((c) => c.id === activeFaqCat) ??
    EMPLOYER_PRICING_FAQ_CATEGORIES[0];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-8 sm:pb-10">
        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="font-montserrat text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
            Post Jobs for  {" "}
           <span className="text-gradient-n">Free{" "}</span>.
            Pay Only to Shortlist
          </h1>
          <p className="mt-2.5 text-sm sm:text-lg font-medium font-montserrat text-muted-foreground">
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
        <div className="mt-8 rounded-2xl border border-slate-200/90 bg-card px-4 py-3.5 shadow-2xs">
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
          className="mt-28 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:px-10 lg:py-9 text-white shadow-lg"
          style={{
            background:
              "linear-gradient(115deg, #071316 0%, #0A1E1E 55%, #07291E 100%)",
          }}
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/60 px-3 py-1 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>TAILORED TO YOU</span>
              </div>

              <h2 className="font-montserrat mt-4 text-lg sm:text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Build your{" "}
                <span className="italic font-normal text-gradient-nd">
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
                    className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-white/10 bg-[#1D2831] px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    <Check className="h-3 w-3 text-emerald-400" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>

            <EmployerCustomPlanModal />
          </div>
        </div>
      </div>

      {/* Earn Free Tokens Section */}
      <section className="pt-10 pb-11.5 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold tracking-wider text-amber-700 uppercase">
              <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
              <span>BONUS TOKENS</span>
            </div>
            <h2 className="font-montserrat mt-3 text-[1.875rem] font-semibold tracking-tight text-slate-900">
              Earn{" "}
              <span className="font-lora font-normal text-gradient-n">
                free tokens
              </span>
            </h2>
            <p className="mt-2 text-base font-medium text-muted-foreground">
              Help us grow and unlock bonus tokens for candidate shortlisting.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Card 1: Follow us */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-card p-6 shadow-2xs">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50 text-xs font-bold text-[#15803D]">
                      1
                    </span>
                    <h3 className="text-base font-bold text-slate-900">Follow us</h3>
                  </div>
                  <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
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
                    href="https://employer.hirance.com/rewards"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12.5 items-center justify-between rounded-xl border border-slate-200 bg-[#FAFCFF] px-3.5 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Image
                        src={platform.icon}
                        alt={platform.name}
                        width={18}
                        height={18}
                        className="h-4.5 w-4.5 shrink-0 object-contain"
                      />
                      <span>{platform.name}</span>
                    </span>
                    <span className="font-bold text-[#15803D]">+50</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Card 2: Refer a company */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-card p-6 shadow-2xs">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50 text-xs font-bold text-[#15803D]">
                      2
                    </span>
                    <h3 className="text-base font-bold text-slate-900">Refer a company</h3>
                  </div>
                  <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                    +400
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Know a company that&apos;s hiring? Refer them to Hirance and earn{" "}
                  <span className="font-semibold text-slate-800">400 tokens</span> when they
                  post their first job.
                </p>

                <div className="mt-5 flex flex-col gap-3">
                  <div className="flex h-12.5 items-center gap-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-card border border-emerald-200 text-[#15803D]">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#15803D] leading-tight">
                        400 tokens credited instantly
                      </p>
                      <p className="text-xs text-slate-600 leading-tight truncate">
                        When they sign up and post their first job
                      </p>
                    </div>
                  </div>

                  <a
                    href="https://employer.hirance.com/referrals"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11.5 w-full items-center justify-center gap-1.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-xs font-semibold text-white transition-colors"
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
      <section className="pt-11.25 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-10">
            <h2 className="text-xl sm:text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-base font-medium text-muted-foreground">
              Everything you need to know about hiring on Hirance
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 lg:gap-10 items-start">
            {/* Left Categories */}
            <div className="flex flex-col gap-1">
              {EMPLOYER_PRICING_FAQ_CATEGORIES.map((cat) => {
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
                      {FAQ_CATEGORY_ICONS[cat.icon]}
                      <span>{cat.label}</span>
                    </span>
                    <span
                      className={cn(
                        "text-xs",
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
                      "rounded-xl border bg-card transition-colors",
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
                      <span className="text-base font-semibold text-slate-900 pr-4">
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
                        <p className="whitespace-pre-line text-sm font-medium text-[#4c4c4c] leading-relaxed">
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

      {/* Footer */}
      <Footer />
    </main>
  );
}
