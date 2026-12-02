"use client";

import React from "react";
import Image from "next/image";
import {
  MapPin,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Briefcase,
  GraduationCap,
  X,
  Bookmark,
  Check,
  Calendar,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";

type MatchTone = "high" | "medium" | "low";
type ActionKind = "hire" | "shortlist" | "interview" | "review";

interface CandidateCardData {
  id: string;
  name: string;
  initials: string;
  avatar: string;
  avatarBg: string;
  location: string;
  matchPercent: number;
  matchTone: MatchTone;
  role: string;
  appliedAgo: string;
  matchNote: string;
  experience: string;
  education: string;
  skills: string[];
  extraSkills: number;
  actionKind: ActionKind;
  actionLabel: string;
}

const CANDIDATES: CandidateCardData[] = [
  {
    id: "rohan",
    name: "Rohan Kulkarni",
    initials: "RK",
    avatar: "/pics/candidate_01.jpg",
    avatarBg: "bg-emerald-100 text-emerald-800",
    location: "Pune",
    matchPercent: 91,
    matchTone: "high",
    role: "Backend Engineer",
    appliedAgo: "Applied for Backend Engineer",
    matchNote: "Strong match for your requirements",
    experience: "3 – 5 years",
    education: "B.E. (CS)",
    skills: ["Node.js", "PostgreSQL", "Docker"],
    extraSkills: 3,
    actionKind: "hire",
    actionLabel: "Hire",
  },
  {
    id: "sneha",
    name: "Sneha Iyer",
    initials: "SI",
    avatar: "/pics/candidate_02.jpg",
    avatarBg: "bg-blue-100 text-blue-800",
    location: "Chennai",
    matchPercent: 76,
    matchTone: "high",
    role: "QA Lead",
    appliedAgo: "Applied for QA Lead",
    matchNote: "Good match for the role",
    experience: "4 – 6 years",
    education: "B.Tech (IT)",
    skills: ["Playwright", "Cypress", "CI/CD"],
    extraSkills: 2,
    actionKind: "interview",
    actionLabel: "Schedule Interview",
  },
  {
    id: "arjun",
    name: "Arjun Nair",
    initials: "AN",
    avatar: "/pics/candidate_03.jpg",
    avatarBg: "bg-sky-100 text-sky-800",
    location: "Kochi",
    matchPercent: 64,
    matchTone: "high",
    role: "DevOps Engineer",
    appliedAgo: "Applied for DevOps Engineer",
    matchNote: "Good match for the role",
    experience: "2 – 4 years",
    education: "B.Tech (CSE)",
    skills: ["AWS", "Kubernetes", "Terraform"],
    extraSkills: 2,
    actionKind: "shortlist",
    actionLabel: "Shortlist",
  },
  {
    id: "priya",
    name: "Priya Sharma",
    initials: "PS",
    avatar: "/pics/candidate_04.jpg",
    avatarBg: "bg-emerald-100 text-emerald-800",
    location: "Gurugram",
    matchPercent: 84,
    matchTone: "high",
    role: "HR Business Partner",
    appliedAgo: "Applied for HR Business Partner",
    matchNote: "Strong match for your requirements",
    experience: "4 – 7 years",
    education: "MBA (HR)",
    skills: ["Talent Ops", "HRIS", "Hiring"],
    extraSkills: 3,
    actionKind: "hire",
    actionLabel: "Hire",
  },
  {
    id: "vikram",
    name: "Vikram Joshi",
    initials: "VJ",
    avatar: "/pics/candidate_05.jpg",
    avatarBg: "bg-amber-100 text-amber-800",
    location: "Ahmedabad",
    matchPercent: 42,
    matchTone: "medium",
    role: "Financial Analyst",
    appliedAgo: "Applied for Financial Analyst",
    matchNote: "Low match — some skills missing",
    experience: "1 – 3 years",
    education: "CA Inter",
    skills: ["Excel", "Tally", "Forecasting"],
    extraSkills: 2,
    actionKind: "review",
    actionLabel: "Under Review",
  },
  {
    id: "neha",
    name: "Neha Kapoor",
    initials: "NK",
    avatar: "/pics/candidate_06.jpg",
    avatarBg: "bg-purple-100 text-purple-800",
    location: "Noida",
    matchPercent: 68,
    matchTone: "high",
    role: "Growth Marketer",
    appliedAgo: "Applied for Growth Marketer",
    matchNote: "Relevant experience",
    experience: "2 – 4 years",
    education: "BBA",
    skills: ["Meta Ads", "SEO", "Analytics"],
    extraSkills: 3,
    actionKind: "shortlist",
    actionLabel: "Shortlist",
  },
  {
    id: "siddharth",
    name: "Siddharth Rao",
    initials: "SR",
    avatar: "/pics/candidate_07.jpg",
    avatarBg: "bg-emerald-100 text-emerald-800",
    location: "Bengaluru",
    matchPercent: 94,
    matchTone: "high",
    role: "AI/ML Engineer",
    appliedAgo: "Applied for AI/ML Engineer",
    matchNote: "Strong match for your requirements",
    experience: "3 – 5 years",
    education: "M.Tech (AI)",
    skills: ["PyTorch", "LLMs", "Python"],
    extraSkills: 3,
    actionKind: "hire",
    actionLabel: "Hire",
  },
  {
    id: "kavya",
    name: "Kavya Menon",
    initials: "KM",
    avatar: "/pics/candidate_08.jpg",
    avatarBg: "bg-rose-100 text-rose-800",
    location: "Mumbai",
    matchPercent: 38,
    matchTone: "low",
    role: "Customer Success Lead",
    appliedAgo: "Applied for Customer Success Lead",
    matchNote: "Not a good match for this role",
    experience: "2 – 4 years",
    education: "B.Com",
    skills: ["CRM", "Onboarding", "Support"],
    extraSkills: 2,
    actionKind: "review",
    actionLabel: "Under Review",
  },
];

function MatchRing({ percent, tone }: { percent: number; tone: MatchTone }) {
  const radius = 19.5;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  const strokeColor =
    tone === "high" ? "#15803D" : tone === "medium" ? "#D97706" : "#DC2626";

  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
      <svg className="h-12 w-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          className="text-slate-200 dark:text-slate-800"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="3.2"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="text-[11.5px] font-bold text-slate-900 dark:text-white">
          {percent}%
        </span>
        <span className="mt-0.5 text-[7px] font-semibold tracking-wider text-slate-500 uppercase">
          MATCH
        </span>
      </div>
    </div>
  );
}

function getActionForMatch(matchPercent: number): {
  actionKind: ActionKind;
  actionLabel: string;
} {
  if (matchPercent >= 80) return { actionKind: "hire", actionLabel: "Hire" };
  if (matchPercent >= 70)
    return { actionKind: "interview", actionLabel: "Schedule Interview" };
  if (matchPercent >= 60)
    return { actionKind: "shortlist", actionLabel: "Shortlist" };
  return { actionKind: "review", actionLabel: "Under Review" };
}

function CandidateCard({ c }: { c: CandidateCardData }) {
  const { actionKind, actionLabel } = getActionForMatch(c.matchPercent);
  return (
    <div className="flex w-[285px] sm:w-[300px] shrink-0 flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 shadow-2xs select-none">
      <div>
        {/* Top row: Avatar, Name/Location, Match Ring */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={cn(
                "relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-slate-200 dark:border-slate-700",
                c.avatarBg
              )}
            >
              <Image
                src={c.avatar}
                alt={c.name}
                fill
                className="object-cover"
                sizes="40px"
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                {c.name}
              </p>
              <p className="flex items-center gap-1 text-[12px] text-slate-500 dark:text-slate-400 truncate">
                <MapPin className="h-3 w-3 shrink-0" />
                <span className="truncate">{c.location}</span>
              </p>
            </div>
          </div>

          <MatchRing percent={c.matchPercent} tone={c.matchTone} />
        </div>

        {/* Role & Applied time */}
        <div className="mt-3">
          <h3 className="text-[14px] font-semibold text-slate-900 dark:text-white truncate">
            {c.role}
          </h3>
          <p className="mt-0.5 text-[10.5px] text-slate-400 truncate">
            {c.appliedAgo}
          </p>
        </div>

        {/* Match status pill */}
        <div
          className={cn(
            "mt-2.5 flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-medium",
            c.matchTone === "high" &&
            "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
            c.matchTone === "medium" &&
            "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
            c.matchTone === "low" &&
            "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
          )}
        >
          {c.matchTone === "high" ? (
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
          ) : c.matchTone === "medium" ? (
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <XCircle className="h-3.5 w-3.5 shrink-0" />
          )}
          <span className="truncate">{c.matchNote}</span>
        </div>

        {/* Experience & Education pills */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 px-2 py-0.5 text-[11px] font-semibold text-slate-900 dark:text-slate-100">
            <Briefcase className="h-3 w-3 text-slate-700 dark:text-slate-300" />
            {c.experience}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 px-2 py-0.5 text-[11px] font-semibold text-slate-900 dark:text-slate-100">
            <GraduationCap className="h-3 w-3 text-slate-700 dark:text-slate-300" />
            {c.education}
          </span>
        </div>

        {/* Skills tags */}
        <div className="mt-4 flex flex-nowrap items-center gap-1 overflow-hidden">
          {c.skills.map((skill) => (
            <span
              key={skill}
              className="shrink-0 whitespace-nowrap rounded-[4px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[9.5px] font-medium text-slate-600 dark:text-slate-300"
            >
              {skill}
            </span>
          ))}
          <span className="shrink-0 whitespace-nowrap text-[9.5px] font-medium text-slate-400">
            +{c.extraSkills} more
          </span>
        </div>
      </div>

      {/* Bottom Action Row */}
      <div className="mt-3.5 flex items-center gap-1.5 border-t border-slate-100/90 dark:border-slate-800/60 pt-3">
        <span className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-rose-200 dark:border-rose-800/70 bg-rose-50 dark:bg-rose-950/40 px-2.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400 shrink-0">
          <X className="h-3 w-3" />
          <span>Skip</span>
        </span>

        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-500">
          <Bookmark className="h-3.5 w-3.5" />
        </span>

        <span
          className={cn(
            "inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg px-2.5 text-[11px] font-semibold whitespace-nowrap",
            actionKind === "hire" &&
            "bg-[#15803D] text-white",
            actionKind === "shortlist" &&
            "bg-[#1D63ED] text-white",
            actionKind === "interview" &&
            "border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200",
            actionKind === "review" &&
            "border border-purple-200 dark:border-purple-800 bg-purple-50/70 dark:bg-purple-950/30 text-purple-700 dark:text-purple-300"
          )}
        >
          {actionKind === "hire" || actionKind === "shortlist" ? (
            <Check className="h-3 w-3 stroke-[2.5]" />
          ) : actionKind === "interview" ? (
            <Calendar className="h-3 w-3" />
          ) : (
            <Clock className="h-3 w-3" />
          )}
          <span>{actionLabel}</span>
        </span>
      </div>
    </div>
  );
}

function CandidateMarqueeRow({
  items,
  direction = "normal",
  speed = "60s",
}: {
  items: CandidateCardData[];
  direction?: "normal" | "reverse";
  speed?: string;
}) {
  const duplicatedItems = [...items, ...items, ...items, ...items];

  return (
    <div
      suppressHydrationWarning
      className="relative flex overflow-hidden py-1 select-none [contain:layout_paint]"
    >
      <div
        suppressHydrationWarning
        className="flex shrink-0 gap-4 animate-marquee will-change-transform items-stretch"
        style={
          {
            "--marquee-duration": speed,
            "--marquee-direction": direction,
          } as React.CSSProperties
        }
      >
        {duplicatedItems.map((c, idx) => (
          <CandidateCard key={`${c.id}-${idx}`} c={c} />
        ))}
      </div>
    </div>
  );
}

export function EmployerCandidatesReview() {
  const firstRow = CANDIDATES.slice(0, 4);
  const secondRow = CANDIDATES.slice(4, 8);

  return (
    <section className="py-[45px] px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="font-montserrat text-4xl sm:text-[30px] font-semibold tracking-tight text-slate-900 dark:text-white">
            Review &amp; take action on{" "}
            <span className="font-lora text-3xl font-medium text-[#15803D] dark:text-emerald-400">
              Candidates
            </span>
          </h2>
        </div>

        <div className="space-y-4 marquee-mask marquee-group">
          <CandidateMarqueeRow items={firstRow} direction="reverse" speed="60s" />
          <CandidateMarqueeRow items={secondRow} direction="normal" speed="60s" />
        </div>
      </div>
    </section>
  );
}
