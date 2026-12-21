"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

import { JobListItem } from "@/types/jobs";

interface HeroVideoCardProps {
  className?: string;
  initialJobs?: JobListItem[];
}

export function HeroVideoCard({ className }: HeroVideoCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();

  const [isMuted, setIsMuted] = useState(true);

  // Auto play/pause video when in viewport for optimal performance
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => { });
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <figure
      ref={containerRef}
      className={cn(
        "relative mx-auto flex aspect-video w-full max-w-7xl items-center justify-center overflow-hidden rounded-[11px] border border-slate-200/80 dark:border-white/15 bg-slate-950 text-white shadow-[0_20px_60px_-15px_rgba(15,23,42,0.35),0_0_1px_1px_rgba(15,23,42,0.1)] ring-1 ring-slate-900/5 dark:ring-white/10 select-none",
        className
      )}
      aria-label="Hirance swipe-based job hiring platform showcase"
    >
      <figcaption className="sr-only">
        Apply in Seconds. Match Instantly. Interactive job card swipe demo showcasing frictionless hiring on Hirance.
      </figcaption>

      {/* Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-slate-950 pointer-events-none">
        <video
          ref={videoRef}
          src="/videos/hero_video.mp4"
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover object-[center_35%] transition-opacity duration-700"
          aria-hidden="true"
        />
      </div>

      {/* Floating Audio Control (Subtle, glassmorphic) */}
      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute video audio" : "Mute video audio"}
        title={isMuted ? "Unmute Audio" : "Mute Audio"}
        className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 z-30 flex h-7.5 w-7.5 sm:h-8.5 sm:w-8.5 items-center justify-center rounded-full border border-white/20 bg-slate-950/40 text-white backdrop-blur-md transition-all hover:bg-card/20 hover:scale-105 active:scale-95 cursor-pointer shadow-md"
      >
        {isMuted ? (
          <VolumeX className="h-3.5 w-3.5 text-slate-300" />
        ) : (
          <Volume2 className="h-3.5 w-3.5 text-brand-400 animate-pulse" />
        )}
      </button>

      {/* Main Content Area: CTA positioned directly above "Search Hirance" */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-[25%] right-[7%] lg:bottom-[18%] lg:right-[6%] z-20"
      >
        <a
          href={siteConfig.links.playStore}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex h-11 sm:h-13 w-52 sm:w-64 items-center justify-center gap-1.5 xs:gap-2 rounded-full bg-brand-600 active:bg-[#1B5AE6] text-xs sm:text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-500 hover:shadow-[0_0_28px_rgba(37,99,235,0.6)] hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Get it on Google Play</span>
          <ArrowRight className="h-3.5 w-3.5 xs:h-4 xs:w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </motion.div>
    </figure>
  );
}
