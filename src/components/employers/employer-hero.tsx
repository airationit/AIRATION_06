"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  ChevronDown,
  Sparkles,
  AlertTriangle,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Check,
  CheckCircle2,
  Wand2,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, title: "Add skills" },
  { id: 2, title: "Choose software skills" },
  { id: 3, title: "Set experience & education" },
  { id: 4, title: "Write description" },
  { id: 5, title: "Review with AI" },
];

export function EmployerHero() {
  const [activeStep, setActiveStep] = useState(5);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedText, setGeneratedText] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedText(true);
    }, 700);
  };

  return (
    <section className="relative overflow-x-clip pt-12 pb-6 sm:pt-11 sm:pb-8 md:pt-13 lg:pt-18 lg:pb-10 px-4 sm:px-6 lg:px-8">
      {/* Background radial glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 opacity-60 dark:opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 20%, rgba(59, 130, 246, 0.12), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl">
        {/* Hero Title & Subtitle matching Image 2 */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mx-auto max-w-4xl text-balance text-3xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.12] tracking-tight"
          >
            Job Posting in{" "}
            <span className="font-lora text-slate-900 dark:text-white font-normal">
              Minutes
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="mx-auto mt-3 sm:mt-4 max-w-3xl lg:whitespace-nowrap text-sm sm:text-base lg:text-lg text-slate-900 dark:text-slate-400 leading-relaxed font-normal"
          >
            Effortless bulk applicant tracking, AI-powered matching, and deep analytics.
          </motion.p>
        </div>

        {/* Mac OS Window & Step Mockup matching Image 2 */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mt-8 sm:mt-12"
        >
          <div className="dark:border-slate-800 bg-[#FAFAFA] dark:bg-slate-900/60 p-3.5 sm:p-5 lg:p-7 shadow-2xl shadow-slate-200/60 dark:shadow-none">
            <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-5 sm:gap-6 lg:gap-8 items-start">
              {/* Left Column: Candidate Requirements Steps */}
              <div className="min-w-0 flex flex-col justify-between lg:pt-4">
                <div>
                  <div className="inline-flex items-center rounded-md bg-slate-200/70 dark:bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Step 2 of 4
                  </div>
                  <h2 className="mt-2.5 sm:mt-3 font-montserrat text-xl sm:text-2xl lg:text-[1.75rem] font-bold tracking-tight text-slate-900 dark:text-white leading-snug">
                    Candidate{" "}
                    <br className="hidden lg:inline" />
                    Requirements
                  </h2>

                  <div className="mt-4 sm:mt-6 flex flex-col gap-2 lg:gap-3">
                    {STEPS.map((step) => {
                      const isActive = activeStep === step.id;
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => setActiveStep(step.id)}
                          className="flex items-center gap-3 text-left transition-all py-1 px-0"
                        >
                          <span
                            className={cn(
                              "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all",
                              isActive
                                ? "bg-slate-950 text-white dark:bg-white dark:text-slate-900"
                                : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                            )}
                          >
                            {step.id}
                          </span>
                          <span className={cn(
                            "text-sm tracking-tight font-medium",
                            isActive ? "text-slate-900 dark:text-white font-semibold" : "text-slate-600 dark:text-slate-400"
                          )}>{step.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Mac Application Window Mockup */}
              <div className="min-w-0">
                <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-xl shadow-slate-100/80 dark:shadow-none">
                  {/* Mac OS Window Header */}
                  <div className="flex items-center gap-1.5 sm:gap-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 px-3.5 sm:px-4 py-2">
                    <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#ff5f56]" />
                    <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#ffbd2e]" />
                    <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#27c93f]" />
                  </div>

                  {/* Form Content */}
                  <div className="p-3.5 sm:p-4 lg:p-5 flex flex-col gap-3">
                    {/* Education Specialization Dropdown */}
                    <div className="relative">
                      <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 tracking-tight mb-1">
                        Education Specialization
                      </label>
                      <div className="relative flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 sm:px-3.5 py-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200 shadow-2xs">
                        <div className="flex items-center gap-2 min-w-0 text-slate-700 dark:text-slate-300">
                          <GraduationCap className="h-4 w-4 text-slate-700 dark:text-slate-300 shrink-0" />
                          <span className="font-medium truncate">
                            BBA / BMS (Business Administration / Management)
                          </span>
                        </div>
                        <ChevronDown className="h-4 w-4 text-slate-400 shrink-0 ml-2" />
                      </div>
                    </div>

                    {/* Job Description with Rich Text Editor */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-xs font-bold text-slate-800 dark:text-slate-200 tracking-tight">
                          Job Description
                        </label>
                        <span className="text-xs text-slate-400 font-medium">347/1500</span>
                      </div>

                      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900 shadow-2xs">
                        {/* Editor Toolbar */}
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs text-slate-600 dark:text-slate-300">
                          <div className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-200 pr-2 border-r border-slate-200 dark:border-slate-800 cursor-pointer">
                            <span>Normal</span>
                            <ChevronDown className="h-3 w-3" />
                          </div>
                          <button
                            type="button"
                            aria-label="Bold text"
                            className="p-1 hover:text-slate-950 dark:hover:text-white"
                          >
                            <Bold className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label="Italic text"
                            className="p-1 hover:text-slate-950 dark:hover:text-white"
                          >
                            <Italic className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label="Underline text"
                            className="p-1 hover:text-slate-950 dark:hover:text-white"
                          >
                            <Underline className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label="Bullet list"
                            className="p-1 hover:text-slate-950 dark:hover:text-white"
                          >
                            <List className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label="Numbered list"
                            className="p-1 hover:text-slate-950 dark:hover:text-white"
                          >
                            <ListOrdered className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {/* Editor Body with Skeleton Text Lines */}
                        <div className="p-3 sm:p-4 flex flex-col gap-2">
                          <div>
                            <span className="text-xs font-bold text-slate-900 dark:text-white">
                              Job Summary
                            </span>
                            <div className="mt-1.5 space-y-1.5">
                              <div className="h-2 w-11/12 rounded-full bg-slate-200 dark:bg-slate-800" />
                              <div className="h-2 w-3/4 rounded-full bg-slate-200 dark:bg-slate-800" />
                            </div>
                          </div>

                          <div className="pt-0.5">
                            <span className="text-xs font-bold text-slate-900 dark:text-white">
                              Key Responsibilities
                            </span>
                            <div className="mt-1.5 space-y-1.5">
                              <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0" />
                                <div className="h-2 w-4/5 rounded-full bg-slate-200 dark:bg-slate-800" />
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0" />
                                <div className="h-2 w-3/5 rounded-full bg-slate-200 dark:bg-slate-800" />
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0" />
                                <div className="h-2 w-2/3 rounded-full bg-slate-200 dark:bg-slate-800" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* AI Buttons Row matching Image 2 */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
                      <button
                        type="button"
                        onClick={handleGenerate}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-2xs"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-slate-700 dark:text-slate-300" />
                        <span>Review AI text before publishing</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] hover:bg-[#166534] active:bg-[#14532d] px-5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:scale-[1.01]"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>
                          {isGenerating ? "Refining with AI..." : "Generate with AI"}
                        </span>
                      </button>
                    </div>

                    {/* Alert Banner matching Image 2 */}
                    <div className="flex items-start sm:items-center gap-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/40 px-3 sm:px-3.5 py-2 text-xs text-slate-600 dark:text-slate-400">
                      <AlertTriangle className="h-4 w-4 shrink-0 text-slate-500 mt-0.5 sm:mt-0" />
                      <span>
                        AI-Generated Content: Review key details before publishing.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
