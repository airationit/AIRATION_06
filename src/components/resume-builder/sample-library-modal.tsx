"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Lock, X } from "lucide-react";
import {
  RESUME_FIELDS,
  SOCIAL_UNLOCK_KEY,
  buildFieldSamples,
  getFieldById,
  type ExperienceLevel,
  type ResumeState,
  type SampleResumePreset,
} from "@/lib/resume-builder/data";
import { SampleResumePaper } from "./sample-resume-paper";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

interface SampleLibraryModalProps {
  open: boolean;
  onClose: () => void;
  initialFieldId: string;
  initialLevel: ExperienceLevel;
  initialPreviewSample?: SampleResumePreset | null;
  userResume: ResumeState;
  onUseDesign: (sample: SampleResumePreset) => void;
}

const SOCIALS = [
  { id: "instagram", name: "Instagram", href: "https://instagram.com/hirance" },
  { id: "facebook", name: "Facebook", href: "https://facebook.com/hirance" },
  { id: "youtube", name: "YouTube", href: "https://youtube.com/@hirance" },
  { id: "x", name: "X", href: "https://x.com/hirance" },
  { id: "linkedin", name: "LinkedIn", href: "https://linkedin.com/company/hirance" },
] as const;

function SocialIcon({ id }: { id: (typeof SOCIALS)[number]["id"] }) {
  switch (id) {
    case "instagram":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
        </svg>
      );
    case "youtube":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
        </svg>
      );
    case "x":
      return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
        </svg>
      );
  }
}

export function SampleLibraryModal({
  open,
  onClose,
  initialFieldId,
  initialLevel,
  initialPreviewSample = null,
  userResume,
  onUseDesign,
}: SampleLibraryModalProps) {
  const [selectedField, setSelectedField] = useState(initialFieldId || "swdev");
  const [selectedLevel, setSelectedLevel] = useState<ExperienceLevel>(
    initialLevel || "fresher"
  );
  const [unlockedSocials, setUnlockedSocials] = useState<string[]>([]);
  const [previewSample, setPreviewSample] = useState<SampleResumePreset | null>(null);
  const [previewMode, setPreviewMode] = useState<"sample" | "mine">("sample");
  const [notified, setNotified] = useState(false);

  useEffect(() => {
    setSelectedField(initialFieldId || "swdev");
    setSelectedLevel(initialLevel || "fresher");
    if (open) {
      setPreviewSample(initialPreviewSample);
      setPreviewMode("sample");
    }
  }, [initialFieldId, initialLevel, initialPreviewSample, open]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SOCIAL_UNLOCK_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setUnlockedSocials(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (previewSample) setPreviewSample(null);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, previewSample]);

  const samples = useMemo(
    () => buildFieldSamples(selectedField, selectedLevel),
    [selectedField, selectedLevel]
  );

  const fieldName = getFieldById(selectedField)?.name || "Software Development";
  const sortedFields = useMemo(
    () => [...RESUME_FIELDS].sort((a, b) => a.name.localeCompare(b.name)),
    []
  );

  if (!open) return null;

  const unlockSocial = (id: string) => {
    if (unlockedSocials.includes(id)) return;
    const next = [...unlockedSocials, id];
    setUnlockedSocials(next);
    try {
      localStorage.setItem(SOCIAL_UNLOCK_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const getLockInfo = (idx: number): { locked: boolean; label: string; kind: "free" | "social" | "app" | "premium"; socialId?: string } => {
    if (idx < 3) return { locked: false, label: "", kind: "free" };
    if (idx < 8) {
      const social = SOCIALS[idx - 3];
      const isDone = unlockedSocials.includes(social.id);
      return {
        locked: !isDone,
        label: `Follow on ${social.name} to unlock`,
        kind: "social",
        socialId: social.id,
      };
    }
    if (idx < 10) {
      return { locked: true, label: "Unlocks with the app", kind: "app" };
    }
    return { locked: true, label: "Premium design · ₹99 pack", kind: "premium" };
  };

  const previewLockIdx = previewSample
    ? samples.findIndex((s) => s.id === previewSample.id)
    : -1;
  const previewLock = previewLockIdx >= 0 ? getLockInfo(previewLockIdx) : null;

  const closePreview = () => {
    setPreviewSample(null);
    if (initialPreviewSample) onClose();
  };

  return (
    <>
      {!initialPreviewSample && (
      <div
        className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-slate-900/50 p-0 sm:p-6"
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-labelledby="lib-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          className="min-h-dvh w-full max-w-[1180px] overscroll-contain bg-slate-50 p-4 shadow-2xl sm:min-h-0 sm:rounded-[22px] sm:p-6"
          data-lenis-prevent
        >
          {/* Header */}
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h2
                id="lib-modal-title"
                className="font-display text-2xl font-bold tracking-tight text-slate-900"
              >
                Sample resumes
              </h2>
              <p className="mt-0.5 text-sm text-slate-600">
                Dummy samples with made-up names and companies. Use them as a guide, then write your own.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sample resumes"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-slate-900 hover:text-slate-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Filters */}
          <div className="mb-3.5 flex flex-wrap items-center gap-2.5">
            <div className="relative w-full sm:w-auto sm:min-w-[260px]">
              <select
                value={selectedField}
                onChange={(e) => setSelectedField(e.target.value)}
                aria-label="Field"
                className="w-full appearance-none rounded-[10px] border-[1.5px] border-[#E2E8F0] bg-white py-2.5 pl-3 pr-9 text-sm font-semibold text-[#0F172A] outline-none focus:border-[#205DDA]"
              >
                {sortedFields.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]"
                aria-hidden="true"
              />
            </div>

            <div className="inline-flex rounded-full bg-[#F1F5F9] p-1">
              {(["fresher", "experienced"] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-[13.5px] font-semibold transition",
                    selectedLevel === lvl
                      ? "bg-white text-[#205DDA] shadow-[0_1px_5px_rgba(15,23,42,0.12)]"
                      : "text-[#475569] hover:text-[#0F172A]"
                  )}
                >
                  {lvl === "fresher" ? "Fresher" : "Experienced"}
                </button>
              ))}
            </div>
          </div>

          {/* 3-column Unlock Banner */}
          <div className="mb-[18px] grid grid-cols-1 gap-2.5 lg:grid-cols-[1fr_2fr_1.2fr]">
            <div className="flex flex-col gap-1 rounded-[14px] border border-[#B7E8CF] bg-[#F3FBF6] px-3.5 py-3">
              <b className="font-display text-base text-[#067647]">3 free</b>
              <span className="text-[12.5px] text-[#475569]">Ready to use</span>
            </div>

            <div className="flex flex-col gap-1 rounded-[14px] border border-[#E2E8F0] bg-white px-3.5 py-3">
              <b className="font-display text-base text-[#0F172A]">
                Unlock 7 More Samples + Free Guide
              </b>
              <span className="text-[12.5px] leading-relaxed text-[#475569]">
                1 follow = 1 sample ({unlockedSocials.length}/5). Download the app = 2 samples, coming soon. Follow on all 5 for the Common Interview Guide.
              </span>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                {SOCIALS.map((social) => {
                  const done = unlockedSocials.includes(social.id);
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => unlockSocial(social.id)}
                      title={`Follow on ${social.name}`}
                      className={cn(
                        "relative grid h-[34px] w-[34px] place-items-center rounded-full border-[1.5px] transition",
                        done
                          ? "border-[#12B76A] bg-[#F3FBF6] text-[#067647]"
                          : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#205DDA] hover:text-[#205DDA]"
                      )}
                    >
                      <SocialIcon id={social.id} />
                      <span
                        className={cn(
                          "absolute -bottom-1 -right-1 grid h-4 w-4 place-items-center rounded-full text-[9px] font-extrabold text-white",
                          done ? "bg-[#12B76A]" : "bg-[#E2E8F0]"
                        )}
                      >
                        {done ? "✓" : ""}
                      </span>
                    </a>
                  );
                })}
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                <a
                  href={siteConfig.links.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-black px-2.5 py-1.5 text-[12px] font-bold text-white transition hover:bg-slate-800"
                >
                  Google Play
                </a>
                <a
                  href={siteConfig.links.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-black px-2.5 py-1.5 text-[12px] font-bold text-white transition hover:bg-slate-800"
                >
                  App Store
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-2 rounded-[14px] border border-[#0F172A] bg-[#0F172A] px-3.5 py-3 text-white">
              <div>
                <b className="font-display text-base leading-snug text-white">
                  Premium: 10 Samples + {fieldName} Interview Guide Book
                </b>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#CBD5E1]">
                  Only ₹99, one-time. The guide book downloads after you buy. Coming soon.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNotified(true)}
                className="mt-1.5 self-start rounded-[9px] bg-white px-3.5 py-2 text-[12.5px] font-bold text-[#0F172A] transition hover:bg-slate-100"
              >
                {notified ? "We'll notify you ✓" : "Notify me"}
              </button>
            </div>
          </div>

          {/* 20-card Sample Grid */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-4">
            {samples.map((sample, idx) => {
              const lock = getLockInfo(idx);
              return (
                <div
                  key={sample.id}
                  className="flex min-w-0 flex-col gap-2 rounded-[14px] border border-[#E2E8F0] bg-white p-2.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewSample(sample);
                      setPreviewMode("sample");
                    }}
                    className="group relative h-[205px] w-full overflow-hidden rounded-[6px] border border-[#E2E8F0] bg-white text-left sm:h-[300px]"
                  >
                    <div
                      className={cn(
                        "pointer-events-none absolute left-1/2 top-0 origin-top -translate-x-1/2 scale-[0.183] sm:scale-[0.268]",
                        lock.locked && "blur-[1.3px]"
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
                    {lock.locked && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-[#F5F4FA]/55 px-3 text-center">
                        <Lock className="h-[18px] w-[18px] text-[#0F172A]" aria-hidden="true" />
                        <b className="text-[13.5px] leading-tight text-[#0F172A]">
                          {lock.label}
                        </b>
                        <span className="text-[11px] font-medium text-[#475569]">
                          Tap to preview
                        </span>
                      </div>
                    )}
                  </button>

                  <div className="min-w-0 px-0.5">
                    <b className="block truncate text-sm font-bold text-slate-900">
                      {sample.role}
                    </b>
                    <span className="block truncate text-xs text-slate-500">
                      {selectedLevel === "fresher" ? "Fresher" : "Experienced"} ·{" "}
                      {sample.label} · Score {sample.score}
                    </span>
                  </div>

                  {!lock.locked && (
                    <div className="mt-auto grid grid-cols-2 gap-1.5 pt-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewSample(sample);
                          setPreviewMode("sample");
                        }}
                        className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs font-semibold text-slate-800 transition hover:border-slate-900"
                      >
                        Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => onUseDesign(sample)}
                        className="rounded-lg bg-blue-600 px-2 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                      >
                        Use this design
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      )}

      {/* Preview Modal */}
      {previewSample && (
        <div
          className="fixed inset-0 z-[75] flex items-start justify-center overflow-y-auto bg-slate-900/60 p-0 sm:p-6"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-labelledby="lp-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closePreview();
          }}
        >
          <div
            className="min-h-dvh w-full max-w-[860px] overscroll-contain bg-white p-4 shadow-2xl sm:min-h-0 sm:rounded-[20px] sm:p-5"
            data-lenis-prevent
          >
            <div className="sticky top-0 z-10 mb-3 flex items-center justify-between gap-3 bg-white pb-2">
              <b id="lp-modal-title" className="font-display text-xl text-[#0F172A]">
                {previewSample.role} · {selectedLevel === "fresher" ? "Fresher" : "Experienced"}
                {previewLock?.kind === "premium"
                  ? " · Premium"
                  : previewLock?.kind === "app"
                    ? " · App"
                    : previewLock?.kind === "social"
                      ? " · Locked"
                      : ""}
              </b>
              <button
                type="button"
                onClick={closePreview}
                aria-label="Close preview"
                className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-slate-900 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative">
              {previewLock?.locked && (
                <div className="pointer-events-none absolute inset-x-0 top-6 z-10 flex justify-center px-3">
                  <span className="rounded-full bg-[#0F172A]/85 px-3.5 py-1.5 text-[12.5px] font-semibold text-white shadow">
                    {previewSample.label} design · Preview is blurred
                  </span>
                </div>
              )}
              <div className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-100 p-3">
                <div className="mx-auto w-fit origin-top">
                  <SampleResumePaper
                    resume={previewMode === "mine" ? userResume : previewSample.resume}
                    template={previewSample.template}
                    accent={previewSample.accent}
                    variant={previewSample.variant}
                    layoutVariant={previewSample.layoutVariant}
                    darkSidebar={previewSample.darkSidebar}
                    headerBand={previewSample.headerBand}
                    serif={previewSample.serif}
                    className={cn(previewLock?.locked && "select-none blur-[2.6px]")}
                  />
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white pt-3">
              {previewLock?.locked ? (
                <>
                  <div className="min-w-[220px] flex-1">
                    <b className="block text-[14.5px] text-[#0F172A]">
                      {previewLock.kind === "premium"
                        ? "Premium design, part of the ₹99 pack"
                        : previewLock.kind === "app"
                          ? "Unlocks with the Hirance app"
                          : previewLock.label}
                    </b>
                    <span className="text-[12.5px] text-[#475569]">
                      {previewLock.kind === "premium"
                        ? `10 premium designs + ${fieldName} Interview Guide Book. Coming soon.`
                        : previewLock.kind === "app"
                          ? "Download the Hirance app to unlock 2 more sample resumes. Coming soon."
                          : "Follow us to unlock this sample design for free."}
                    </span>
                  </div>
                  {previewLock.kind === "premium" ? (
                    <button
                      type="button"
                      onClick={() => setNotified(true)}
                      className="rounded-[14px] bg-[#205DDA] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1A4DB8]"
                    >
                      {notified ? "We'll notify you ✓" : "Notify me"}
                    </button>
                  ) : previewLock.kind === "app" ? (
                    <a
                      href={siteConfig.links.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-[14px] bg-[#205DDA] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1A4DB8]"
                    >
                      Get the app
                    </a>
                  ) : (
                    <a
                      href={
                        SOCIALS.find((s) => s.id === previewLock.socialId)?.href || "#"
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        previewLock.socialId && unlockSocial(previewLock.socialId)
                      }
                      className="rounded-[14px] bg-[#205DDA] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1A4DB8]"
                    >
                      Follow to unlock
                    </a>
                  )}
                </>
              ) : (
                <>
                  <div className="inline-flex rounded-full bg-slate-100 p-1">
                    <button
                      type="button"
                      onClick={() => setPreviewMode("sample")}
                      className={cn(
                        "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
                        previewMode === "sample"
                          ? "bg-blue-600 text-white"
                          : "text-slate-600"
                      )}
                    >
                      Sample
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewMode("mine")}
                      className={cn(
                        "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
                        previewMode === "mine"
                          ? "bg-blue-600 text-white"
                          : "text-slate-600"
                      )}
                    >
                      With my details
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="rounded-xl border-[1.5px] border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-slate-900"
                    >
                      Download sample PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onUseDesign(previewSample);
                        setPreviewSample(null);
                      }}
                      className="rounded-xl bg-[#205DDA] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1A4DB8]"
                    >
                      Use this design
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
