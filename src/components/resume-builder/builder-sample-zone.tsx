"use client";

import { useMemo } from "react";
import { Lock } from "lucide-react";
import {
  buildFieldSamples,
  type ExperienceLevel,
  type SampleResumePreset,
} from "@/lib/resume-builder/data";
import { SampleResumePaper } from "./sample-resume-paper";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface BuilderSampleZoneProps {
  fieldId: string;
  fieldName: string;
  level: ExperienceLevel;
  onLevelChange: (lvl: ExperienceLevel) => void;
  onPreview: (sample: SampleResumePreset) => void;
  onUseDesign: (sample: SampleResumePreset) => void;
  onOpenLibrary: () => void;
  onNotify?: () => void;
}

const SOCIAL_ITEMS = [
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "youtube", label: "YouTube" },
  { key: "x", label: "X" },
  { key: "linkedin", label: "LinkedIn" },
] as const;

function SocialGlyph({ kind }: { kind: (typeof SOCIAL_ITEMS)[number]["key"] }) {
  if (kind === "instagram") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "facebook") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
      </svg>
    );
  }
  if (kind === "youtube") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9L15.6 12z" />
      </svg>
    );
  }
  if (kind === "x") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

const GUIDE_PAGES: Record<string, number> = {
  common: 9,
  qa: 7,
  swdev: 9,
  datasci: 9,
  sales: 7,
  hr: 7,
  general: 6,
  bpo: 7,
  finance: 7,
  digital: 6,
  devops: 6,
  uiux: 5,
  teach: 5,
  pm: 5,
  project: 6,
  ops: 5,
  brand: 5,
  content: 5,
  graphic: 5,
  video: 5,
  legal: 5,
  lead: 5,
  ba: 5,
  aiml: 6,
  dataeng: 5,
  security: 5,
  support: 5,
  dba: 5,
  erp: 5,
  iot: 6,
  game: 5,
  web3: 5,
  techwrite: 5,
  dataentry: 4,
  frontoffice: 4,
  retail: 4,
  delivery: 4,
  technician: 4,
  hospitality: 4,
  securityguard: 4,
  driver: 4,
};

function SampleThumb({
  sample,
  locked = false,
  compact = false,
  tag,
  onClick,
}: {
  sample: SampleResumePreset;
  locked?: boolean;
  compact?: boolean;
  tag?: string;
  onClick?: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className="group relative block aspect-[210/297] w-full shrink-0 cursor-pointer overflow-hidden rounded-[4px] bg-white text-left shadow-[0_10px_24px_-12px_rgba(0,0,0,0.55)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#205DDA]"
    >
      <div
        className={cn(
          "pointer-events-none absolute left-1/2 top-0 origin-top -translate-x-1/2",
          compact
            ? "scale-[0.14] sm:scale-[0.16] lg:scale-[0.185]"
            : "scale-[0.215] sm:scale-[0.255] lg:scale-[0.295] xl:scale-[0.305]",
          locked && "blur-[1.3px]"
        )}
      >
        <SampleResumePaper
          resume={sample.resume}
          template={sample.template}
          accent={sample.accent}
          variant={sample.variant}
          layoutVariant={sample.layoutVariant}
          darkSidebar={sample.darkSidebar}
          headerBand={sample.headerBand}
          serif={sample.serif}
        />
      </div>
      {tag && (
        <span className="absolute bottom-1.5 left-1.5 z-10 rounded-full bg-gradient-to-r from-[#205DDA] via-[#227D93] to-[#249756] px-2 py-0.5 text-[9.5px] font-bold text-white shadow-sm">
          {tag}
        </span>
      )}
      {locked && (
        <>
          <span className="pointer-events-none absolute left-1/2 top-2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0F172A]/85 px-2.5 py-1 text-[10.5px] font-semibold text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
            Tap to preview
          </span>
          <div className="absolute inset-0 grid place-items-center bg-gradient-to-b from-white/0 via-white/10 to-white/55">
            <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-white text-slate-900 shadow-[0_4px_14px_rgba(15,23,42,0.18)]">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </>
      )}
    </div>
  );
}

const PRO_LABELS = new Set([
  "Header Band",
  "Dark Sidebar",
  "Timeline",
  "Split Column",
  "Spotlight",
  "Elegant Serif",
]);

export function BuilderSampleZone({
  fieldId,
  fieldName,
  level,
  onLevelChange,
  onPreview,
  onUseDesign,
  onNotify,
}: BuilderSampleZoneProps) {
  const samples = useMemo(
    () => buildFieldSamples(fieldId, level),
    [fieldId, level]
  );

  const freeSamples = samples.slice(0, 3);
  const socialSamples = samples.slice(3, 8);
  const appSamples = samples.slice(8, 10);
  const premiumSamples = samples.slice(10, 20);

  return (
    <section
      id="sampleZone"
      aria-labelledby="szTitle"
      className="mt-16 rounded-[28px] bg-[#E9EEF5] p-5 sm:p-8"
    >
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3
            id="szTitle"
            className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[30px]"
          >
            Free Resume Samples for {fieldName}
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Use these as a guide. Names and companies are made up. Click &ldquo;Use this design&rdquo; to see your own resume in that style.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex rounded-full border border-[#CFE0FD] bg-white p-1">
            {(["fresher", "experienced"] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => onLevelChange(lvl)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
                  level === lvl
                    ? "bg-[#205DDA] text-white"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                {lvl === "fresher" ? "Fresher" : "Experienced"}
              </button>
            ))}
          </div>
          <span className="rounded-full border border-[#CFE0FD] bg-white px-3 py-1.5 text-xs font-bold text-[#205DDA]">
            3 of 20 unlocked
          </span>
        </div>
      </div>

      {/* 3 free samples + 7 more free card */}
      <div className="mb-3 flex items-baseline gap-2.5">
        <b className="text-[15px] text-slate-900">3 free samples</b>
        <span className="text-xs font-semibold text-[#067647]">Ready to use</span>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {freeSamples.map((sample) => (
          <div key={sample.id} className="flex min-w-0 flex-col gap-2">
            <SampleThumb
              sample={sample}
              tag={PRO_LABELS.has(sample.label) ? sample.label : undefined}
              onClick={() => onPreview(sample)}
            />
            <div className="min-w-0 leading-tight">
              <b className="block truncate text-[13.5px] text-slate-900">
                {sample.role}
              </b>
              <span className="text-xs text-slate-600">
                {sample.level === "fresher" ? "Fresher" : "Experienced"} · Score {sample.score}
              </span>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => onPreview(sample)}
                className="flex-1 rounded-lg border border-slate-200 bg-white py-1.5 text-xs font-semibold text-slate-800 transition hover:border-slate-900"
              >
                Preview
              </button>
              <button
                type="button"
                onClick={() => onUseDesign(sample)}
                className="flex-1 rounded-lg bg-[#205DDA] py-1.5 text-xs font-semibold text-white transition hover:bg-[#1A4DB8]"
              >
                Use this design
              </button>
            </div>
          </div>
        ))}

        {/* 7 more free samples gradient box */}
        <div
          className="col-span-2 flex flex-col overflow-hidden rounded-2xl p-[2px]"
          style={{
            background: "linear-gradient(90deg, #205DDA 0%, #227D93 52%, #249756 100%)",
          }}
        >
          <div className="flex flex-1 flex-col gap-2.5 rounded-t-[14px] bg-white p-5">
            <b className="font-display text-xl font-bold tracking-tight text-slate-900">
              7 more free samples for {fieldName}
            </b>
            <p className="text-xs leading-relaxed text-slate-600">
              Follow Hirance on social media (1 follow = 1 sample) or get the Hirance app (2 samples). Follow on all 5 and get the Common Interview Guide free.
            </p>
            <div className="flex flex-wrap gap-2">
              {SOCIAL_ITEMS.map((item) => (
                <a
                  key={item.key}
                  href={`https://hirance.com/?follow=${item.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Hirance on ${item.label}`}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-800 transition hover:-translate-y-0.5 hover:border-slate-900"
                >
                  <SocialGlyph kind={item.key} />
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                document
                  .getElementById("unlockOptions")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="mt-auto self-start rounded-xl bg-[#205DDA] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1A4DB8]"
            >
              See all unlock options
            </button>
          </div>
          <div className="rounded-b-[14px] border-t border-slate-100 bg-[#FBFCFD] p-5">
            <b className="text-xs font-bold text-slate-900">How to use a sample</b>
            <ol className="mt-2 list-decimal space-y-1 pl-4 text-xs text-slate-600">
              <li>Pick the one closest to the job you want.</li>
              <li>Click &ldquo;Use this design&rdquo; to see your own resume in it.</li>
              <li>Copy the structure, not the words. Use your own real work and numbers.</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Unlock 7 More Samples + Free Interview Guide */}
      <div
        id="unlockOptions"
        className="my-8 scroll-mt-6 rounded-[22px] border border-slate-200 bg-white p-5"
      >
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <b className="font-display text-lg font-bold text-slate-900">
              Unlock 7 More Samples + a Free Interview Guide
            </b>
            <p className="text-xs text-slate-600">
              5 from social media (1 follow = 1 sample). 2 from the Hirance app. Follow on all 5 to get the Common Interview Guide.
            </p>
          </div>
          <span className="rounded-full bg-[#F0F6FF] px-3 py-1 text-xs font-bold text-[#205DDA]">
            0 of 7 unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[5fr_2.4fr]">
          {/* Social */}
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <b className="text-sm text-slate-900">Follow Hirance</b>
              <span className="rounded-full bg-[#E7F8EF] px-2.5 py-0.5 text-[11px] font-bold text-[#067647]">
                +1 sample per follow
              </span>
              <span className="rounded-full bg-[#EBF1FD] px-2.5 py-0.5 text-[11px] font-bold text-[#205DDA]">
                All 5 = free guide book
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {socialSamples.map((sample, idx) => {
                const soc = SOCIAL_ITEMS[idx];
                return (
                  <div key={sample.id} className="flex flex-col items-center gap-1.5">
                    <SampleThumb
                      sample={sample}
                      locked
                      compact
                      tag={PRO_LABELS.has(sample.label) ? sample.label : undefined}
                      onClick={() => onPreview(sample)}
                    />
                    <a
                      href={`https://hirance.com/?follow=${soc.key}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full flex-col items-center gap-0.5 rounded-lg border border-slate-200 bg-white py-1.5 text-[10.5px] font-bold text-slate-800 hover:border-[#205DDA] hover:text-[#205DDA]"
                    >
                      <SocialGlyph kind={soc.key} />
                      <span>{soc.label}</span>
                    </a>
                    <em className="text-[10.5px] font-bold not-italic text-slate-500">
                      +1 sample
                    </em>
                  </div>
                );
              })}
            </div>
          </div>

          {/* App */}
          <div className="border-t border-slate-100 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <b className="text-sm text-slate-900">Download the Hirance app</b>
              <span className="rounded-full bg-[#E7F8EF] px-2.5 py-0.5 text-[11px] font-bold text-[#067647]">
                +2 samples
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {appSamples.map((sample) => (
                <SampleThumb
                  key={sample.id}
                  sample={sample}
                  locked
                  compact
                  onClick={() => onPreview(sample)}
                />
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={siteConfig.links.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-black px-3 py-1.5 text-[11px] font-bold text-white"
              >
                Google Play
              </a>
              <a
                href={siteConfig.links.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-black px-3 py-1.5 text-[11px] font-bold text-white"
              >
                App Store
              </a>
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500">
              Install, then log in with the same phone number to unlock all 2. Coming soon.
            </p>
          </div>
        </div>

        {/* Free guide bar */}
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-[#FBFCFD] p-3.5">
          <div
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white"
            style={{
              background: "linear-gradient(90deg, #205DDA 0%, #227D93 52%, #249756 100%)",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <b className="block text-sm text-slate-900">
              Free: Common Interview Guide (All Jobs)
            </b>
            <span className="text-xs text-slate-600">
              9 pages, PDF. &ldquo;Tell me about yourself&rdquo;, 20 common questions with answers, salary talk, offer letter checks and fake job signs. Unlocks when you follow Hirance on all 5 (0/5 done).
            </span>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            Locked
          </span>
        </div>
      </div>

      {/* Premium 10 Samples */}
      <div className="rounded-[22px] bg-[#0F172A] p-6 text-white">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <b className="font-display text-lg font-bold">
              Premium: 10 Samples + {fieldName} Interview Guide Book
            </b>
            <p className="text-xs text-slate-300">
              Only ₹99, one-time, for {fieldName}. Coming soon.
            </p>
          </div>
          <button
            type="button"
            onClick={onNotify}
            className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#0F172A] transition hover:bg-slate-100"
          >
            Notify me
          </button>
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-3.5">
          <div
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white"
            style={{
              background: "linear-gradient(90deg, #205DDA 0%, #227D93 52%, #249756 100%)",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <b className="block text-sm text-white">
              {fieldName} Interview Guide Book
            </b>
            <span className="text-xs text-slate-300">
              {GUIDE_PAGES[fieldId] || 5} pages, PDF. Questions asked in {fieldName} interviews in India, with sample answers. Download it right after you buy the pack.
            </span>
          </div>
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-slate-200">
            Included in ₹99 pack
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {premiumSamples.map((sample) => (
            <SampleThumb
              key={sample.id}
              sample={sample}
              locked
              tag={PRO_LABELS.has(sample.label) ? sample.label : undefined}
              onClick={() => onPreview(sample)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
