"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  FileCheck2,
  FileUp,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import {
  RESUME_FIELDS,
  RESUME_STORAGE_KEY,
  blankResume,
} from "@/lib/resume-builder/data";
import {
  analyzeAtsDocument,
  readResumeFile,
  type AtsAnalysisResult,
} from "@/lib/resume-builder/ats";
import { cn } from "@/lib/utils";

interface AtsCheckerContentProps {
  embedded?: boolean;
  onClose?: () => void;
}

export function AtsCheckerContent({
  embedded = false,
  onClose,
}: AtsCheckerContentProps = {}) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [showPaste, setShowPaste] = useState(false);
  const [pastedText, setPastedText] = useState("");
  const [fieldId, setFieldId] = useState("");
  const [jd, setJd] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<AtsAnalysisResult | null>(null);
  const [metaLabel, setMetaLabel] = useState("");

  const sortedFields = useMemo(
    () => [...RESUME_FIELDS].sort((a, b) => a.name.localeCompare(b.name)),
    []
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem(RESUME_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.field && !fieldId) {
          setFieldId(parsed.field);
        }
      }
    } catch {
      // ignore storage errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFileChange = (nextFile: File | null) => {
    setFile(nextFile);
    setError("");
  };

  const handleAnalyze = async () => {
    setError("");
    const trimmed = pastedText.trim();
    if (!file && trimmed.length < 40) {
      setError("Upload your resume file, or paste your resume text (at least 40 characters).");
      return;
    }

    setChecking(true);
    try {
      const parsed = file
        ? await readResumeFile(file)
        : { text: trimmed, src: "text" as const, pages: 0, tables: 0, images: 0 };

      const analysis = analyzeAtsDocument(parsed, fieldId, jd);
      setResult(analysis);
      setMetaLabel(
        file
          ? `${file.name}${parsed.pages ? ` · ${parsed.pages} page${parsed.pages > 1 ? "s" : ""}` : ""} · ${analysis.words} words`
          : `Pasted text · ${analysis.words} words`
      );
      if (!embedded) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      setError(
        msg === "load"
          ? "Could not load the file reader. Check your internet connection and try again."
          : msg || "Could not read this file. Try a PDF or paste the text."
      );
    } finally {
      setChecking(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setFile(null);
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleFixInBuilder = () => {
    if (fieldId) {
      try {
        const raw = localStorage.getItem(RESUME_STORAGE_KEY);
        const current = raw ? { ...blankResume(), ...JSON.parse(raw) } : blankResume();
        current.field = fieldId;
        localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(current));
      } catch {
        // ignore
      }
    }
    if (onClose) {
      onClose();
      return;
    }
    router.push("/resume-builder");
  };

  const scoreColor = result
    ? result.score >= 80
      ? "#15803D"
      : result.score >= 60
        ? "#D97706"
        : "#DC2626"
    : "#2563EB";

  const verdict = result
    ? result.score >= 80
      ? {
          title: "Good",
          desc: "Hiring software should read your resume well. Fix the small points below to make it even stronger.",
        }
      : result.score >= 60
        ? {
            title: "Needs a few fixes",
            desc: "Most of it reads well. Fixing the points below can help you get shortlisted more often.",
          }
        : {
            title: "Needs work",
            desc: "Hiring software may miss important details. Start with the red points below.",
          }
    : null;

  const badChecks = result
    ? result.checks
        .filter((c) => !c.ok)
        .sort((a, b) => b.max - b.pts - (a.max - a.pts))
        .filter((c) => (result.words < 40 ? c.cat === "Readability" && c.max === 12 : true))
    : [];

  const goodChecks = result && result.words >= 40 ? result.checks.filter((c) => c.ok) : [];

  const Wrapper = embedded ? "div" : "main";

  return (
    <Wrapper
      className={
        embedded
          ? "relative bg-white p-4 sm:p-5"
          : "min-h-dvh bg-[#F8F9FA] pb-20 pt-24 sm:pt-28"
      }
    >
      <div className={cn("mx-auto w-full", embedded ? "max-w-none" : "max-w-[760px] px-4 sm:px-6")}>
        {/* Header */}
        {embedded ? (
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#0F172A] sm:text-[24px]">
                Check your resume&apos;s ATS score
              </h2>
              <p className="mt-1 text-[13.5px] font-normal text-[#475569]">
                See if company hiring software can read your resume, and what to fix.
              </p>
            </div>
            {onClose && (
              <button
                type="button"
                aria-label="Close ATS checker"
                onClick={onClose}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-slate-400 transition hover:bg-slate-50 hover:text-slate-700"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        ) : (
          <div className="mx-auto mb-7 max-w-2xl text-center">
            <h1 className="font-display text-[clamp(28px,4vw,42px)] font-semibold leading-[1.12] tracking-[-0.025em] text-slate-900">
              Check your resume&apos;s{" "}
              <span
                className="bg-clip-text pr-[0.06em] text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90.17deg, #205DDA 20%, #227D93 62%, #249756 95%)",
                }}
              >
                ATS score
              </span>
            </h1>
            <p className="mt-2.5 text-[15px] font-medium text-slate-600 sm:text-base">
              See if company hiring software can read your resume, and what to fix.
            </p>
          </div>
        )}

        {/* Main Card */}
        <div
          className={
            embedded
              ? "bg-white"
              : "rounded-[22px] border border-[#E2E8F0] bg-white p-5 shadow-[0_18px_44px_rgba(15,23,42,0.07)] sm:p-7"
          }
        >
          {!result ? (
            <div>
              {/* Upload Dropzone */}
              <label
                onDragEnter={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  setDragging(false);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  const dropped = e.dataTransfer.files?.[0];
                  if (dropped) handleFileChange(dropped);
                }}
                className={cn(
                  "flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 border-dashed px-4 text-center transition",
                  embedded ? "py-5" : "py-7",
                  dragging
                    ? "border-[#205DDA] bg-[#F5F9FF]"
                    : file
                      ? "border-solid border-[#15803D] bg-[#F3FBF6]"
                      : embedded
                        ? "border-[#205DDA] bg-[#FAFCFF] hover:bg-[#F5F9FF]"
                        : "border-[#CBD5E1] bg-[#FBFCFD] hover:border-[#205DDA] hover:bg-[#F5F9FF]"
                )}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
                  className="sr-only"
                  onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                />
                <span
                  className={cn(
                    "mb-1.5 grid h-[52px] w-[52px] place-items-center rounded-[14px]",
                    embedded ? "text-slate-900/50" : "text-white"
                  )}
                  style={{
                    background:
                      "linear-gradient(135deg, #205DDA 0%, #227D93 52%, #249756 100%)",
                  }}
                >
                  {file ? (
                    <FileCheck2 className="h-[26px] w-[26px]" aria-hidden="true" />
                  ) : (
                    <FileUp className="h-[26px] w-[26px]" aria-hidden="true" />
                  )}
                </span>
                <b className={cn("font-bold text-[#0F172A]", embedded ? "text-[16px]" : "text-[16px]")}>
                  {file ? file.name : "Upload your resume"}
                </b>
                <span className={cn("text-[13px] text-[#475569]", embedded && "font-semibold")}>
                  {file
                    ? "Click or drop another file to replace"
                    : "PDF, Word (.docx) or .txt, up to 5 MB"}
                </span>
                <small className="mt-1 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#15803D]">
                  {!embedded && <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />}
                  Your file is read on your device. It is not uploaded anywhere.
                </small>
              </label>

              {/* Paste Toggle */}
              <button
                type="button"
                onClick={() => setShowPaste((v) => !v)}
                className="mx-auto mt-2.5 block text-[13.5px] font-bold text-[#205DDA] underline decoration-[#205DDA]/30 underline-offset-[3px] transition hover:decoration-[#205DDA]"
              >
                {showPaste ? "Hide text input" : "Or paste your resume text"}
              </button>

              {showPaste && (
                <textarea
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste your full resume text here"
                  rows={7}
                  className="mt-2.5 min-h-[160px] w-full resize-y rounded-xl border-[1.5px] border-[#E2E8F0] bg-white px-3 py-2.5 text-[13.5px] text-[#0F172A] outline-none transition focus:border-[#205DDA]"
                />
              )}

              {/* Optional Field & Job Description */}
              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-[1fr_1.4fr]">
                <label className="flex flex-col gap-1.5 text-[13px] font-bold text-[#0F172A]">
                  <span className={cn(embedded && "flex flex-col gap-0.5")}>
                    Your field{" "}
                    <span className="text-[12.5px] font-medium text-[#475569]">(optional)</span>
                  </span>
                  <select
                    value={fieldId}
                    onChange={(e) => setFieldId(e.target.value)}
                    className={cn(
                      "rounded-xl border border-[#CBD5E1] bg-white px-3 py-2.5 text-[13.5px] text-[#0F172A] outline-none transition focus:border-[#205DDA]",
                      embedded ? "font-semibold" : "border-[1.5px] border-[#E2E8F0] font-medium"
                    )}
                  >
                    <option value="">Choose your field</option>
                    {sortedFields.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-bold text-[#0F172A]">
                  <span className={cn(embedded && "flex flex-col gap-0.5")}>
                    Job description{" "}
                    <span className="text-[12.5px] font-medium text-[#475569]">(optional)</span>
                  </span>
                  <textarea
                    value={jd}
                    onChange={(e) => setJd(e.target.value)}
                    placeholder="Paste a job post to check keyword match"
                    rows={1}
                    className={cn(
                      "min-h-[44px] w-full resize-y rounded-xl bg-white px-3 py-2.5 text-[13.5px] font-normal text-[#0F172A] outline-none transition focus:border-[#205DDA]",
                      embedded ? "border border-[#CBD5E1]" : "border-[1.5px] border-[#E2E8F0]"
                    )}
                  />
                </label>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-3 flex items-start gap-2 rounded-[10px] bg-[#FEF2F2] px-3 py-2.5 text-[13px] font-medium text-[#B91C1C]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="button"
                disabled={checking}
                onClick={handleAnalyze}
                className={cn(
                  "mt-4 w-full rounded-[14px] text-[15px] text-white transition disabled:cursor-wait disabled:opacity-60",
                  embedded
                    ? "bg-[#0B9F4D] py-3 font-bold hover:bg-[#098A42]"
                    : "bg-[#15803D] py-[15px] text-[15.5px] font-semibold hover:bg-[#116632]"
                )}
              >
                {checking ? "Checking…" : "Check ATS Score"}
              </button>
            </div>
          ) : (
            <div>
              {/* Score Top Summary */}
              <div className="flex flex-col items-center gap-[22px] border-b border-[#EEF1F4] pb-[18px] pt-1 text-center sm:flex-row sm:text-left">
                <div
                  className="grid h-[112px] w-[112px] shrink-0 place-items-center rounded-full"
                  style={{
                    background: `conic-gradient(${scoreColor} ${result.score}%, #EEF1F4 0)`,
                  }}
                >
                  <div className="grid h-[90px] w-[90px] place-items-center rounded-full bg-white text-center leading-none">
                    <div>
                      <b className="block font-display text-[32px] font-extrabold text-[#0F172A]">
                        {result.score}
                      </b>
                      <small className="mt-0.5 block text-[11px] font-semibold text-[#475569]">
                        out of 100
                      </small>
                    </div>
                  </div>
                </div>

                <div>
                  <b className="block font-display text-[20px] font-bold text-[#0F172A]">
                    {verdict?.title}
                  </b>
                  <span className="mt-0.5 block text-[13.5px] text-[#475569]">
                    {verdict?.desc}
                  </span>
                  <span className="mt-1.5 block text-[12px] text-[#475569]">
                    {metaLabel}
                  </span>
                </div>
              </div>

              {/* Category Bars — 3-col matching reference */}
              <div className="grid grid-cols-2 gap-x-[18px] gap-y-2.5 border-b border-[#EEF1F4] py-4 sm:grid-cols-3">
                {Object.entries(result.categories).map(([cat, val]) => {
                  const pct = val.m > 0 ? Math.round((val.p / val.m) * 100) : 0;
                  const barColor =
                    pct >= 75 ? "#15803D" : pct >= 50 ? "#D97706" : "#DC2626";
                  return (
                    <div key={cat} className="text-[12.5px] text-[#334155]">
                      <div className="flex justify-between font-semibold">
                        <span>{cat}</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="mt-[5px] h-[6px] overflow-hidden rounded-[9px] bg-[#EEF1F4]">
                        <div
                          className="h-full rounded-[9px] transition-all duration-500"
                          style={{ width: `${pct}%`, backgroundColor: barColor }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Fix These */}
              {badChecks.length > 0 && (
                <div>
                  <div className="mt-[18px] text-[13px] font-bold text-[#0F172A]">
                    Fix these ({badChecks.length})
                  </div>
                  <ul className="mt-3 grid gap-2">
                    {badChecks.map((c, idx) => (
                      <li
                        key={idx}
                        className="flex gap-2.5 text-[13.5px] leading-[1.45] text-[#334155]"
                      >
                        <em
                          className={cn(
                            "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-extrabold not-italic text-white",
                            c.pts > 0 ? "bg-[#D97706]" : "bg-[#DC2626]"
                          )}
                        >
                          {c.pts > 0 ? "!" : "✕"}
                        </em>
                        <span>{c.fix}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Keywords */}
              {result.kw && result.kw.need.length > 0 && (
                <div>
                  <div className="mt-[18px] text-[13px] font-bold text-[#0F172A]">
                    Keywords from {result.kw.src}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {result.kw.need.map((kw) => {
                      const matched = result.kw?.have.includes(kw);
                      return (
                        <span
                          key={kw}
                          className={cn(
                            "rounded-full px-2.5 py-1 text-[12px] font-semibold",
                            matched
                              ? "bg-[#ECFDF3] text-[#067647]"
                              : "bg-[#FEF2F2] text-[#B91C1C]"
                          )}
                        >
                          {matched ? "✓" : "✕"} {kw}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Already Good */}
              {goodChecks.length > 0 && (
                <div>
                  <div className="mt-[18px] text-[13px] font-bold text-[#0F172A]">
                    Already good ({goodChecks.length})
                  </div>
                  <ul className="mt-3 grid gap-2">
                    {goodChecks.map((c, idx) => (
                      <li
                        key={idx}
                        className="flex gap-2.5 text-[13.5px] leading-[1.45] text-[#334155]"
                      >
                        <em className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#15803D] text-[11px] font-extrabold not-italic text-white">
                          ✓
                        </em>
                        <span>{c.good}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Actions */}
              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleFixInBuilder}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-[14px] bg-[#15803D] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#116632] sm:flex-none"
                >
                  Fix it in the free builder
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-[14px] border-[1.5px] border-[#E2E8F0] bg-white px-5 py-3 text-[14px] font-semibold text-[#0F172A] transition hover:border-[#0F172A] sm:flex-none"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Check another resume
                </button>
              </div>

              <p className="mt-3.5 text-[12px] leading-relaxed text-[#475569]">
                This is an estimate based on common checks that hiring software (ATS) does. Every company uses different software, so no tool can promise a shortlist.
              </p>
            </div>
          )}
        </div>

        {/* Bottom CTA to Resume Builder */}
        {!embedded && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 pl-5">
            <div className="min-w-0 flex-1">
              <b className="block text-[15px] font-bold text-[#0F172A]">
                Don&apos;t have a resume yet?
              </b>
              <span className="text-[13px] text-[#475569]">
                Build an ATS-friendly resume step by step and download it as PDF.
              </span>
            </div>
            <Link
              href="/resume-builder"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[14px] bg-black px-[18px] py-3 text-[14px] font-semibold text-white transition hover:bg-[#1E293B]"
            >
              Build Resume Free
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </Wrapper>
  );
}
