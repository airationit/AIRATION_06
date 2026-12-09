"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { EmployerHero } from "./employer-hero";
import { EmployerJobRoles } from "./employer-job-roles";
import { EmployerFeatures } from "./employer-features";
import { EmployerCandidatesReview } from "./employer-candidates-review";
import { PricingModal } from "@/components/sections/pricing-modal";
import { Footer } from "@/components/shared";

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Post your role in 60 seconds",
    desc: "Set essential skills, experience requirements, and salary range. Zero complicated forms, instant live listing.",
  },
  {
    step: "02",
    title: "AI scores and ranks candidates",
    desc: "Candidates are automatically matched and scored against your exact criteria so you only review high-fit talent.",
  },
  {
    step: "03",
    title: "Direct chat & instant hiring",
    desc: "Shortlist matched profiles with one click and schedule interviews directly via in-app chat with zero middlemen.",
  },
];

export function EmployersContent() {
  const [pricingOpen, setPricingOpen] = useState(false);

  return (
    <main className="relative flex min-h-dvh flex-col overflow-x-clip bg-background dark:bg-background">
      {/* 1. Hero Section */}
      <EmployerHero />

      {/* 2. Hire across popular Job roles (just above Hire faster banner) */}
      <EmployerJobRoles />

      {/* 4. Review & take action on candidates */}
      <EmployerCandidatesReview />

      {/* 3. Hire faster banner & Core Features */}
      <EmployerFeatures />



      <PricingModal open={pricingOpen} onClose={() => setPricingOpen(false)} />

      {/* 5. Footer matching homescreen */}
      <Footer />
    </main>
  );
}

export default EmployersContent;
