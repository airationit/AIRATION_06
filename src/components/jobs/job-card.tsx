"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Briefcase, ArrowRight, GraduationCap, Calendar, Wallet } from "lucide-react";
import { Job } from "@/lib/jobs-data";
import { formatRelativeTime } from "@/lib/html-utils";
import { siteConfig } from "@/config/site";
import { HiddenCompanyName } from "./hidden-company-name";

interface JobCardProps {
  job: Job;
  index?: number;
}

export function JobCard({ job, index = 0 }: JobCardProps) {
  const [imgError, setImgError] = useState(false);

  const initials = job.company
    ? job.company
      .split(" ")
      .map((w) => w[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase()
    : "HI";

  const formatExp = (exp?: string) => {
    if (!exp) return "Open to All";
    const clean = exp.replace(/[\uFFFD\u2013\u2014]/g, "-").trim();
    const lower = clean.toLowerCase();
    if (lower === "open to all" || lower.includes("open to all") || lower === "open")
      return "Open to All";
    if (lower.includes("min") || lower.includes("fresher")) return clean;
    if (lower.includes("0-1") || lower.includes("entry")) return "Fresher";
    return `${clean.replace(/years?|yrs?/gi, "").trim()} Yrs`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: Math.min(index * 0.02, 0.1) }}
      className="font-montserrat group relative flex flex-col rounded-[18px] border border-[#d2d2d2cc] bg-card p-3 shadow-[0_4px_2px_rgba(0,0,0,0.03)] transition-all duration-200 hover:border-brand-500/40 hover:shadow-md hover:shadow-brand-500/5 dark:border-border/80 dark:hover:border-brand-400/30 sm:p-4"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        {/* Left Content */}
        <div className="min-w-0 flex-1 space-y-2.5">
          {/* Top Row: Logo + Title + Company */}
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/80 bg-muted/40 font-mono text-sm font-bold text-brand-600 shadow-2xs dark:text-brand-400 sm:h-[3.25rem] sm:w-[3.25rem]">
              {job.companyLogo && !imgError ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={job.companyLogo}
                  alt={job.company}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-contain p-1"
                />
              ) : (
                <span>{initials}</span>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex min-w-0 flex-nowrap items-center gap-2">
                <Link
                  href={`/jobs/view/${job.slug}`}
                  className="min-w-0 truncate text-lg font-bold leading-[1.59375rem] text-foreground transition-colors group-hover:text-brand-600 dark:group-hover:text-brand-400"
                >
                  {job.title}
                </Link>
                {(job.internshipDurationMonths != null || job.salaryRange === "Unpaid") && (
                  <span className="inline-flex shrink-0 rounded-full bg-gradient-to-r from-[#2563EB] to-[#002B91] p-[1px]">
                    <span className="inline-flex h-5 items-center gap-1.5 rounded-full bg-card px-3 text-xs font-semibold text-[#002B91]">
                      <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                      <span>Internship</span>
                    </span>
                  </span>
                )}
              </div>
              <div className="mt-0.5 text-base text-muted-foreground">
                <HiddenCompanyName name={job.company} className="max-w-full text-base font-semibold text-[#4c4c4c]" />
              </div>
            </div>
          </div>

          {/* Meta Row: Experience | Salary | Location */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-muted-foreground sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="h-3.5 w-3.5 shrink-0" />
              <span>{formatExp(job.experience)}</span>
            </span>

            <span className="text-border">|</span>
            {!job.salaryRange || job.salaryRange === "Unpaid" ? (
              <span className="inline-flex items-center gap-1.5 font-medium text-muted-foreground">
                <Wallet className="h-3.5 w-3.5 shrink-0" />
                <span>Unpaid</span>
              </span>
            ) : (
              <span className="font-semibold text-foreground">
                {job.salaryRange}
              </span>
            )}

            {job.internshipDurationMonths != null && (
              <>
                <span className="text-border">|</span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 shrink-0" />
                  <span>{job.internshipDurationMonths} months</span>
                </span>
              </>
            )}

            {job.location && (
              <>
                <span className="text-border">|</span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  {(() => {
                    const trimmed = job.location.trim();
                    if (trimmed.toLowerCase() === "pan india") {
                      return <span>Remote</span>;
                    }
                    const cityList = trimmed.includes(";")
                      ? trimmed
                        .split(";")
                        .map((entry) => entry.split(",")[0].trim())
                        .filter(Boolean)
                      : [trimmed.split(",")[0].trim()].filter(Boolean);

                    if (cityList.length <= 2) {
                      return <span>{cityList.join(", ") || trimmed}</span>;
                    }
                    const remainingCities = cityList.slice(2).join(", ");
                    return (
                      <span>
                        {cityList.slice(0, 2).join(", ")}{" "}
                        <span
                          title={remainingCities}
                          className="relative inline-block group/loc cursor-default font-medium text-[#2563EB]"
                        >
                          +{cityList.length - 2} more
                          <span className="pointer-events-none invisible absolute bottom-full left-1/2 z-20 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border/80 bg-popover px-2.5 py-1 text-xs font-medium text-popover-foreground opacity-0 shadow-md transition-opacity duration-150 group-hover/loc:visible group-hover/loc:opacity-100">
                            {remainingCities}
                          </span>
                        </span>
                      </span>
                    );
                  })()}
                </span>
              </>
            )}
          </div>

          {/* Skills Row */}
          {job.skills && job.skills.length > 0 && (
            <div className="flex min-w-0 flex-nowrap items-center gap-x-2 overflow-hidden whitespace-nowrap text-[0.8125rem] font-medium text-[#64748b]">
              {job.skills.slice(0, 4).map((skill, idx) => (
                <span key={`${skill}-${idx}`} className="inline-flex min-w-0 shrink items-center gap-2">
                  {idx > 0 && <span className="shrink-0 text-xs font-medium text-[#4c4c4c]">·</span>}
                  <span className="truncate">{skill}</span>
                </span>
              ))}
              {job.skills.length > 4 && (
                <span className="inline-flex shrink-0 items-center gap-2 font-medium">
                  <span className="shrink-0 text-xs text-[#4c4c4c]">·</span>
                  <span>+{job.skills.length - 4}</span>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Right Actions: View Job + Apply Job */}
        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href={`/jobs/view/${job.slug}`}
            className="inline-flex h-11 w-[7.8125rem] items-center justify-center rounded-lg border border-border/80 bg-card text-[13px] font-semibold text-foreground transition-colors hover:bg-muted/60"
          >
            View Job
          </Link>
          <a
            href={siteConfig.links.playStore}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-[7.8125rem] items-center justify-center gap-1.5 rounded-lg border border-[#15803D] bg-[#15803D] text-xs sm:text-sm font-semibold text-white shadow-2xs transition-colors hover:border-[#166534] hover:bg-[#166534]"
          >
            <span>Apply Job</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Bottom Footer: Posted time */}
      <div className="mt-3 border-t border-border/50 pt-2 text-xs text-[#94A3B8]">
        {formatRelativeTime(job.postedDate)
          .replace(/^Posted\s+today$/i, "Posted Today")
          .replace(/^Posted\s+(?!Today$)/i, "")}
      </div>
    </motion.div>
  );
}
