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
    <section className="relative overflow-x-clip pt-12 pb-[45px] sm:pt-11 md:pt-13 lg:pt-18 px-4 sm:px-6 lg:px-8">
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
            className="mx-auto max-w-4xl text-balance text-lg sm:text-2xl sm:text-4xl lg:text-5xl font-semibold leading-[1.12] tracking-tight text-slate-900 dark:text-white"
          >
            Post Jobs{" "}
            <span className="font-lora bg-gradient-to-r from-brand-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
              Free.
            </span>{" "}
            Pay Only
            <br />
            When You Shortlist
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="mx-auto mt-3 sm:mt-4 max-w-3xl lg:whitespace-nowrap text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed font-medium"
          >
            AI job descriptions, filters and bulk interviews in one dashboard
          </motion.p>
        </div>

        {/* Tablet Frame with Video Inside */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mt-8 sm:mt-12"
        >
          <div className="relative mx-auto w-full max-w-6xl overflow-hidden">
            <img
              src="/pics/tabpng.png"
              alt=""
              className="pointer-events-none relative z-10 block w-full h-auto select-none"
            />
            <div className="absolute inset-[4%_4.1%_4%] z-0 overflow-hidden rounded-xl bg-black">
              <video
                src="/videos/jobpost_video.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
