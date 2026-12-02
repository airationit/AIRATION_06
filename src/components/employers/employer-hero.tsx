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
    <section className="relative overflow-x-clip pt-12 pb-5 sm:pt-11 sm:pb-6 md:pt-13 lg:pt-18 lg:pb-6 px-4 sm:px-6 lg:px-8">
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
            <span className="font-lora text-slate-900 dark:text-white font-medium">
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
          <video
            src="/videos/jobpost_video.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="block w-full max-h-[360px] sm:max-h-[440px] lg:max-h-[560px] object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
}
