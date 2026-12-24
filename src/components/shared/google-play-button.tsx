"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { PlayStoreIcon } from "./play-store-icon";

interface GooglePlayButtonProps {
  className?: string;
  compact?: boolean;
  animate?: boolean;
  sublabel?: string;
  label?: string;
  href?: string;
  variant?: "black" | "blue";
}

/**
 * "Get it on Google Play" style button that opens the Play Store listing
 * in a new tab. `compact` renders an icon-only pill for tight spaces.
 */
export function GooglePlayButton({
  className,
  compact = false,
  animate = true,
  sublabel = "Candidate App",
  label = "Apply for Jobs",
  href = siteConfig.links.playStore,
  variant = "black",
}: GooglePlayButtonProps) {
  const Tag = animate ? motion.a : "a";
  const motionProps = animate
    ? {
        whileHover: { y: -2, scale: 1.03 },
        whileTap: { scale: 0.97 },
        transition: { type: "spring", stiffness: 400, damping: 22 },
      }
    : {};

  const bgStyle =
    variant === "blue"
      ? "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/25 focus-visible:ring-blue-500/30"
      : "bg-black hover:bg-neutral-900 dark:bg-slate-950 dark:hover:bg-slate-900 dark:border dark:border-slate-800 text-white shadow-black/20 focus-visible:ring-neutral-400/40";

  return (
    <Tag
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${sublabel ? `${sublabel}: ` : ""}${label} - Hirance`}
      {...(motionProps as Record<string, unknown>)}
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-black hover:bg-slate-900 px-5 sm:px-6 text-left text-white shadow-md shadow-black/20 border border-white/10 transition-all duration-300 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-slate-400/30 hover:scale-[1.02] active:scale-[0.98]",
        animate && "glow-hover",
        className
      )}
    >
      <PlayStoreIcon className="h-5 w-5 shrink-0" />
      {!compact && (
        <span className="flex flex-col leading-none text-left">
          <span className="text-xs sm:text-sm font-bold text-white mt-0.5">
            {label}
          </span>
        </span>
      )}
    </Tag>
  );
}
