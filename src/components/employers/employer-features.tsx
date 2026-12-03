"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BarChart2,
  Check,
  CheckCircle2,
  ChevronDown,
  Home,
  Briefcase,
  Users,
  MessageSquare,
  Trophy,
  Calendar,
  Sparkles,
  TrendingUp,
  Layers,
  Filter,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "analytics", label: "Analytics" },
  { id: "jobs", label: "Job Management" },
  { id: "matches", label: "Matches" },
  { id: "messaging", label: "Messaging" },
];

export function EmployerFeatures() {
  const [activeTab, setActiveTab] = useState("analytics");

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => {
        const idx = TABS.findIndex((t) => t.id === prev);
        return TABS[(idx + 1) % TABS.length].id;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="features" className="scroll-mt-24 pt-[35px] pb-12 sm:pb-16 lg:pb-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl flex flex-col gap-6 sm:gap-8">
        {/* Top Banner: "Hire faster on the go" matching Image 3 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-[56px] sm:mb-[48px] rounded-2xl sm:rounded-3xl border border-blue-100/80 dark:border-slate-800 bg-[#FAFCFF] dark:bg-slate-900/60 px-4 py-4 sm:px-5 lg:px-6 "
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-5">
            {/* Left: Banner Illustration */}
            <div className="relative shrink-0 w-full max-w-[140px] sm:max-w-[160px] md:max-w-[145px]">
              <Image
                src="/pics/banner_pic.svg"
                alt="Employers and candidates connecting on Hirance"
                width={160}
                height={96}
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Center: Title & Description */}
            <div className="flex-1 text-center md:text-left">
              <h3 className="font-montserrat text-base sm:text-xl font-semibold text-slate-900 dark:text-white tracking-tight">
                Hire faster on the go
              </h3>
              <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground">
                Post jobs, review applicants, and shortlist faster on Hirance.
              </p>
            </div>

            {/* Right: Post a job Button */}
            <div className="shrink-0 w-full sm:w-auto">
              <a
                href={siteConfig.links.employer}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-black px-6 text-xs sm:text-sm font-semibold text-white transition-all shadow-xs"
              >
                <span>Post a job</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Section Title matching Image 3: "Explore Our Core Features" */}
        <div className="text-center">
          <h2 className="font-montserrat text-3xl sm:text-4xl lg:text-[2.3rem] font-semibold tracking-tight text-slate-900 dark:text-white">
            Explore Our Core{" "}
            <span className="font-lora font-medium text-[#15803D] dark:text-emerald-400">
              Features
            </span>
          </h2>

          {/* Interactive Feature Category Tabs matching Image 3 */}
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "rounded-full px-5 py-2 text-xs sm:text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                    isActive
                      ? "bg-slate-900 text-white shadow-xs dark:bg-white dark:text-slate-900 font-semibold"
                      : "border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-50"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Feature Showcase Container matching Image 3 */}
        <motion.div
          layout
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-xl sm:rounded-2xl border border-blue-100/70 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50 px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Feature Info */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 shadow-2xs">
                {activeTab === "jobs" ? (
                  <Briefcase className="h-6 w-6" />
                ) : activeTab === "matches" ? (
                  <Users className="h-6 w-6" />
                ) : activeTab === "messaging" ? (
                  <MessageSquare className="h-6 w-6" />
                ) : (
                  <BarChart2 className="h-6 w-6" />
                )}
              </div>

              <div>
                <h3 className="font-montserrat text-2xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                  {activeTab === "jobs"
                    ? "Job Management"
                    : activeTab === "matches"
                      ? "Instant AI Matches"
                      : activeTab === "messaging"
                        ? "Direct Candidate Chat"
                        : "Dashboard Analytics"}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeTab === "jobs"
                    ? "Publish, manage, and edit multi-location openings with one-click status controls."
                    : activeTab === "matches"
                      ? "Evaluate applicants scored by skills, experience, and salary expectations."
                      : activeTab === "messaging"
                        ? "Connect instantly with candidates via in-app chat, calling, and interview scheduling."
                        : "Track hiring performance at a glance with key metrics and insights."}
                </p>
              </div>

              {/* Bullet checklist matching Image 3 */}
              <div className="mt-2 flex flex-col gap-2.5">
                {(activeTab === "jobs"
                  ? ["Fast 60-second role creation", "Active candidate pipeline", "Automatic role archiving"]
                  : activeTab === "matches"
                    ? ["AI match scores 0-100%", "Pre-screened verified talent", "One-click shortlisting"]
                    : activeTab === "messaging"
                      ? ["Built-in chat & direct call", "Automated interview reminders", "Candidate activity timeline"]
                      : ["Hiring overview", "Job & candidate performance", "Actionable insights"]
                ).map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Dashboard Mockup Card matching Image 3 */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-xl shadow-slate-100/70 dark:shadow-none">
                <div className="flex">
                  {/* Left Mini Sidebar matching Image 3 */}
                  <div className="w-14 shrink-0 border-r border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-3 flex flex-col items-center gap-5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold text-sm shadow-xs">
                      H
                    </div>

                    <div className="flex flex-col items-center gap-3 text-slate-400">
                      <div className="p-1.5 hover:text-slate-700 dark:hover:text-white transition-colors">
                        <Home className="h-4 w-4" />
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab("analytics")}
                        aria-label="Analytics"
                        className={cn(
                          "p-1.5 rounded-lg transition-colors cursor-pointer",
                          activeTab === "analytics"
                            ? "bg-blue-600 text-white shadow-xs"
                            : "hover:text-slate-700 dark:hover:text-white"
                        )}
                      >
                        <BarChart2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("jobs")}
                        aria-label="Job Management"
                        className={cn(
                          "p-1.5 rounded-lg transition-colors cursor-pointer",
                          activeTab === "jobs"
                            ? "bg-blue-600 text-white shadow-xs"
                            : "hover:text-slate-700 dark:hover:text-white"
                        )}
                      >
                        <Briefcase className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("matches")}
                        aria-label="Matches"
                        className={cn(
                          "p-1.5 rounded-lg transition-colors cursor-pointer",
                          activeTab === "matches"
                            ? "bg-blue-600 text-white shadow-xs"
                            : "hover:text-slate-700 dark:hover:text-white"
                        )}
                      >
                        <Users className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("messaging")}
                        aria-label="Messaging"
                        className={cn(
                          "p-1.5 rounded-lg transition-colors cursor-pointer",
                          activeTab === "messaging"
                            ? "bg-blue-600 text-white shadow-xs"
                            : "hover:text-slate-700 dark:hover:text-white"
                        )}
                      >
                        <MessageSquare className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Main Dashboard Panel */}
                  <div className="flex-1 p-3 sm:p-4 flex flex-col gap-3">
                    {activeTab === "jobs" ? (
                      <>
                        <div className="flex items-center justify-between">
                          <h4 className="font-montserrat text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                            Active Jobs
                          </h4>
                          <span className="rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white">
                            + Post Job
                          </span>
                        </div>
                        <div className="flex flex-col gap-2">
                          {[
                            { title: "Senior UI/UX Designer", applicants: "42 Applicants", status: "Active", tone: "bg-emerald-50 text-emerald-700" },
                            { title: "Frontend Developer", applicants: "28 Applicants", status: "Active", tone: "bg-emerald-50 text-emerald-700" },
                            { title: "Product Manager", applicants: "19 Applicants", status: "Paused", tone: "bg-amber-50 text-amber-700" },
                          ].map((job) => (
                            <div
                              key={job.title}
                              className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/50 px-3.5 py-2.5"
                            >
                              <div>
                                <div className="text-xs font-bold text-slate-900 dark:text-white">
                                  {job.title}
                                </div>
                                <div className="text-[11px] text-slate-500">{job.applicants}</div>
                              </div>
                              <span className={cn("rounded-full px-2.5 py-0.5 text-[10px] font-semibold", job.tone)}>
                                {job.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </>
                    ) : activeTab === "matches" ? (
                      <>
                        <div className="flex items-center justify-between">
                          <h4 className="font-montserrat text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                            Top AI Matches
                          </h4>
                          <span className="text-[11px] font-medium text-blue-600">3 New Matches</span>
                        </div>
                        <div className="flex flex-col gap-2">
                          {[
                            { name: "Rohan Kulkarni", role: "Backend Engineer · Pune", score: "91% Match" },
                            { name: "Priya Sharma", role: "HR Business Partner · Gurugram", score: "84% Match" },
                            { name: "Sneha Iyer", role: "QA Lead · Chennai", score: "76% Match" },
                          ].map((m) => (
                            <div
                              key={m.name}
                              className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/50 px-3.5 py-2.5"
                            >
                              <div>
                                <div className="text-xs font-bold text-slate-900 dark:text-white">
                                  {m.name}
                                </div>
                                <div className="text-[11px] text-slate-500">{m.role}</div>
                              </div>
                              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                                {m.score}
                              </span>
                            </div>
                          ))}
                        </div>
                      </>
                    ) : activeTab === "messaging" ? (
                      <>
                        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                          <div>
                            <h4 className="font-montserrat text-sm font-bold text-slate-900 dark:text-white">
                              Rohan Kulkarni
                            </h4>
                            <p className="text-[10px] text-emerald-600 font-medium">Online · Backend Engineer</p>
                          </div>
                          <span className="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                            Schedule Call
                          </span>
                        </div>
                        <div className="flex flex-col gap-2 py-1">
                          <div className="self-end max-w-[80%] rounded-xl bg-blue-600 px-3 py-2 text-[11px] text-white">
                            Hi Rohan, we&apos;d love to schedule your interview tomorrow at 3 PM.
                          </div>
                          <div className="self-start max-w-[80%] rounded-xl bg-slate-100 dark:bg-slate-800 px-3 py-2 text-[11px] text-slate-800 dark:text-slate-200">
                            Sounds great! Looking forward to speaking with the team.
                          </div>
                        </div>
                        <div className="mt-auto rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 px-3 py-2 text-[11px] text-slate-400">
                          Type a message to candidate...
                        </div>
                      </>
                    ) : (
                      <>
                    {/* Header Row: Analytics Title & Date Filter */}
                    <div className="flex items-center justify-between">
                      <h4 className="font-montserrat text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        Analytics
                      </h4>
                      <div className="flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                        <span>Last 30 days</span>
                        <ChevronDown className="h-3 w-3 text-slate-400" />
                      </div>
                    </div>

                    {/* 4 KPI Stat Cards matching Image 3 */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                      {/* Card 1: Total Applications */}
                      <div className="rounded-xl border border-blue-100 dark:border-blue-900/30 bg-blue-50/40 dark:bg-blue-950/20 p-2.5 sm:p-3 flex items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400">
                          <Users className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-none">
                            124
                          </div>
                          <div className="text-[10px] text-slate-500 font-medium mt-0.5">
                            Total Applications
                          </div>
                        </div>
                      </div>

                      {/* Card 2: Shortlisted */}
                      <div className="rounded-xl border border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/40 dark:bg-emerald-950/20 p-2.5 sm:p-3 flex items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
                          <CheckCircle2 className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-none">
                            28
                          </div>
                          <div className="text-[10px] text-slate-500 font-medium mt-0.5">
                            Shortlisted
                          </div>
                        </div>
                      </div>

                      {/* Card 3: Interviews */}
                      <div className="rounded-xl border border-purple-100 dark:border-purple-900/30 bg-purple-50/40 dark:bg-purple-950/20 p-2.5 sm:p-3 flex items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400">
                          <Calendar className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-none">
                            12
                          </div>
                          <div className="text-[10px] text-slate-500 font-medium mt-0.5">
                            Interviews
                          </div>
                        </div>
                      </div>

                      {/* Card 4: Hired */}
                      <div className="rounded-xl border border-amber-100 dark:border-amber-900/30 bg-amber-50/40 dark:bg-amber-950/20 p-2.5 sm:p-3 flex items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400">
                          <Trophy className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-none">
                            5
                          </div>
                          <div className="text-[10px] text-slate-500 font-medium mt-0.5">
                            Hired
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Chart Box: Applications Over Time with Tooltip */}
                    <div className="rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 p-3 sm:p-4">
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">
                        Applications Over Time
                      </div>

                      <div className="relative pt-6 pb-1">
                        {/* Tooltip Badge matching Image 3: "32 Applications" */}
                        <div className="absolute top-0 left-[68%] -translate-x-1/2 flex flex-col items-center">
                          <span className="rounded-md bg-slate-900 dark:bg-white px-2 py-0.5 text-[10px] font-bold text-white dark:text-slate-900 shadow-sm whitespace-nowrap">
                            32 Applications
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-1 ring-2 ring-white dark:ring-slate-900" />
                          <span className="h-8 border-l border-dashed border-blue-400" />
                        </div>

                        {/* Smooth Wave Chart */}
                        <svg
                          viewBox="0 0 500 130"
                          className="w-full h-16 sm:h-20 overflow-visible"
                        >
                          <defs>
                            <linearGradient
                              id="chartGradient"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
                              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
                            </linearGradient>
                          </defs>

                          {/* Gradient Area Fill */}
                          <path
                            d="M0,100 C70,110 100,60 170,80 C240,100 270,40 340,30 C410,20 440,90 500,75 L500,130 L0,130 Z"
                            fill="url(#chartGradient)"
                          />

                          {/* Smooth Stroke Line */}
                          <path
                            d="M0,100 C70,110 100,60 170,80 C240,100 270,40 340,30 C410,20 440,90 500,75"
                            fill="none"
                            stroke="#2563EB"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA Buttons */}
        <div className="mt-8 sm:mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a
            href={siteConfig.links.employer}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 min-w-[210px] items-center justify-between gap-4 rounded-full bg-[#15803D] hover:bg-[#166534] pl-8 pr-3 text-base font-semibold text-white transition-colors shadow-xs"
          >
            <span className="flex items-center gap-2.5">
              <Briefcase className="h-[19px] w-[19px] shrink-0" />
              <span>Post Jobs</span>
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#15803D]">
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>

          <Link
            href="/employers/pricing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 min-w-[190px] items-center justify-center gap-3 rounded-full border border-slate-900 dark:border-slate-300 bg-white dark:bg-transparent px-9 text-base font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
          >
            <span>View Plans</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
