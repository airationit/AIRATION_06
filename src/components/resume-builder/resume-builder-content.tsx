"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  FileCheck2,
  Plus,
  Search,
  Share2,
  Sparkles,
  Target,
  Trash2,
  User,
  X,
} from "lucide-react";
import {
  ACCENTS,
  ACTION_VERBS,
  FIELD_GROUPS,
  FIELD_ICON_PATHS,
  FIELD_KW,
  MARQUEE_SAMPLES,
  RESUME_FIELDS,
  RESUME_STORAGE_KEY,
  SKILL_SUGGESTIONS,
  blankResume,
  createId,
  getAllKeywords,
  getFieldById,
  getSampleLinesForField,
  getStepsForState,
  keywordRegex,
  type ExperienceLevel,
  type ResumeField,
  type ResumeLayoutVariant,
  type ResumeState,
  type SampleResumePreset,
  type TemplateId,
} from "@/lib/resume-builder/data";
import { SampleResumePaper } from "./sample-resume-paper";
import { SampleLibraryModal } from "./sample-library-modal";
import { BuilderSampleZone } from "./builder-sample-zone";
import { AtsCheckerContent } from "./ats-checker-content";

const MONTH_OPTIONS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const YEAR_OPTIONS = Array.from({ length: 2032 - 1965 + 1 }, (_, i) =>
  String(2032 - i)
);

function MonthYearSelect({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (next: string) => void;
  label: string;
}) {
  const parts = value.trim().split(" ");
  const monthVal =
    parts.length === 2 && MONTH_OPTIONS.includes(parts[0] as (typeof MONTH_OPTIONS)[number])
      ? parts[0]
      : "";
  const yearVal = parts.length === 2 ? parts[1] : /^\d{4}$/.test(value.trim()) ? value.trim() : "";

  return (
    <div className="grid grid-cols-2 gap-2" aria-label={label}>
      <select
        value={monthVal}
        aria-label={`${label} month`}
        onChange={(e) => {
          const m = e.target.value;
          onChange(yearVal ? (m ? `${m} ${yearVal}` : yearVal) : m);
        }}
        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-600"
      >
        <option value="">Month</option>
        {MONTH_OPTIONS.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
      <select
        value={yearVal}
        aria-label={`${label} year`}
        onChange={(e) => {
          const y = e.target.value;
          onChange(y ? (monthVal ? `${monthVal} ${y}` : y) : "");
        }}
        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-600"
      >
        <option value="">Year</option>
        {YEAR_OPTIONS.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </div>
  );
}
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import type { RoleCategory, Skill } from "@/types/masterdata";

function normalizeCategoryName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function matchResumeFieldForCategory(categoryName: string): ResumeField {
  const norm = normalizeCategoryName(categoryName);
  const exact = RESUME_FIELDS.find((f) => normalizeCategoryName(f.name) === norm);
  if (exact) return exact;

  const partial = RESUME_FIELDS.find((f) => {
    const fn = normalizeCategoryName(f.name);
    return fn.includes(norm) || norm.includes(fn);
  });
  if (partial) return partial;

  const lower = categoryName.toLowerCase();
  const byKw = RESUME_FIELDS.find((f) => {
    const hay = `${f.name} ${f.title} ${f.kw || ""} ${FIELD_KW[f.id] || ""}`.toLowerCase();
    return lower
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 3)
      .some((w) => hay.includes(w));
  });
  if (byKw) return byKw;

  return getFieldById("general") || RESUME_FIELDS[0];
}

interface ResumeBuilderContentProps {
  roleCategories?: RoleCategory[];
  apiSkills?: Skill[];
}

function FieldIcon({ id, size = 18 }: { id: string; size?: number }) {
  const path = FIELD_ICON_PATHS[id] || "";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: path }}
    />
  );
}

function ScaledPaperPreview({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.68);
  const [paperHeight, setPaperHeight] = useState(1123);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const update = () => {
      const availableWidth = outer.clientWidth - 28;
      if (availableWidth > 0) {
        setScale(Math.min(1, availableWidth / 794));
      }
      if (inner.scrollHeight > 0) {
        setPaperHeight(inner.scrollHeight);
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(outer);
    ro.observe(inner);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={outerRef}
      data-lenis-prevent
      className={cn(
        "min-h-[420px] max-h-[calc(100vh-220px)] overflow-y-auto overflow-x-hidden overscroll-contain rounded-2xl bg-[#EEF2F6] p-3.5 transition-shadow",
        className
      )}
    >
      <div
        className="mx-auto overflow-hidden"
        style={{
          width: `${Math.round(794 * scale)}px`,
          height: `${Math.round(paperHeight * scale)}px`,
        }}
      >
        <div
          ref={innerRef}
          className="origin-top-left"
          style={{
            width: "794px",
            transform: `scale(${scale})`,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export function ResumeBuilderContent({
  roleCategories = [],
  apiSkills = [],
}: ResumeBuilderContentProps = {}) {
  const [state, setState] = useState<ResumeState>(() => blankResume());
  const [hydrated, setHydrated] = useState(false);
  const [view, setView] = useState<"chooser" | "builder">("chooser");
  const [cameFromChange, setCameFromChange] = useState(false);
  const [mobTab, setMobTab] = useState<"edit" | "preview">("edit");
  const [saveLabel, setSaveLabel] = useState("✓ Auto-saved");

  // Searchable field dropdown
  const [fieldQuery, setFieldQuery] = useState("");
  const [selectedCategoryName, setSelectedCategoryName] = useState<string | null>(null);
  const [ddOpen, setDdOpen] = useState(false);
  const [levelShake, setLevelShake] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);

  // Modals & menus
  const [libOpen, setLibOpen] = useState(false);
  const [previewTarget, setPreviewTarget] = useState<SampleResumePreset | null>(null);
  const [sampleZoneLevel, setSampleZoneLevel] = useState<ExperienceLevel>("fresher");
  const [appliedDesign, setAppliedDesign] = useState<{
    label: string;
    variant?: number;
    layoutVariant?: ResumeLayoutVariant;
    darkSidebar?: boolean;
    headerBand?: boolean;
    serif?: boolean;
  } | null>(null);
  const [previewFlash, setPreviewFlash] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [atsOpen, setAtsOpen] = useState(false);
  const [dlOpen, setDlOpen] = useState(false);
  const [skillInput, setSkillInput] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dlRef = useRef<HTMLDivElement>(null);

  // JD matcher
  const [jdMatched, setJdMatched] = useState<{
    have: string[];
    miss: string[];
    pct: number;
  } | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };

  // Start fresh on every page load / refresh by clearing any old saved draft
  useEffect(() => {
    try {
      localStorage.removeItem(RESUME_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setState(blankResume());
    setFieldQuery("");
    setSelectedCategoryName(null);
    setHydrated(true);
  }, []);

  // Persist draft automatically
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(state));
      setSaveLabel("✓ Auto-saved");
    } catch {
      setSaveLabel("⚠ Not saved (storage full)");
    }
  }, [state, hydrated]);

  // Close dropdowns on outside click
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) {
        setDdOpen(false);
      }
      if (dlRef.current && !dlRef.current.contains(e.target as Node)) {
        setDlOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // Cleanup toast timer & print class
  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
      document.body.classList.remove("hrb-printing");
    };
  }, []);

  const currentField = getFieldById(state.field);
  const steps = useMemo(
    () => getStepsForState(state.field, state.level),
    [state.field, state.level]
  );
  const safeStep = Math.min(state.step, steps.length - 1);
  const activeStepId = steps[safeStep]?.id || "personal";

  const scoreInfo = useMemo(() => {
    const P = state.personal;
    const fr = state.level === "fresher";
    const basic = Boolean(currentField?.basic);
    const getLines = (t: string) =>
      (t || "")
        .split("\n")
        .map((l) => l.replace(/^[•\-*]\s*/, "").trim())
        .filter(Boolean);
    const allDesc = [
      ...state.projects,
      ...state.internships,
      ...state.experience,
    ]
      .map((x) => x.desc)
      .join("\n");

    const checks: [number, boolean, string][] = [
      [10, Boolean(P.name && (P.email || P.phone)), "Add your name and contact details"],
      [5, Boolean(P.email && P.phone), "Add both email and phone"],
      [
        10,
        P.summary.split(/\s+/).filter(Boolean).length >= 20,
        'Write a 2–3 line summary (try "Write it for me")',
      ],
      [10, state.education.some((e) => Boolean(e.degree && e.school)), "Add your education"],
      fr && basic
        ? [
          15,
          state.internships.some((i) => Boolean(i.role || i.company)) ||
          state.projects.some((p) => Boolean(p.title)),
          "Add a part-time job, internship or training course",
        ]
        : fr
          ? [
            15,
            state.projects.filter((p) => p.title && getLines(p.desc).length >= 2)
              .length >= 2,
            "Add 2+ projects with at least 2 points each",
          ]
          : [
            15,
            state.experience.some(
              (x) => Boolean(x.role && x.company && getLines(x.desc).length >= 3)
            ),
            "Add 3+ points to your latest job",
          ],
      [
        10,
        /\d/.test(allDesc.replace(/\[[^\]]*\]/g, "")),
        basic
          ? "Add numbers to your points (customers, orders, items, ₹)"
          : "Add numbers to your points (users, %, ₹, time)",
      ],
      [
        15,
        state.skills.length >= 6,
        `Add ${Math.max(0, 6 - state.skills.length)} more skill${6 - state.skills.length === 1 ? "" : "s"}`,
      ],
      basic
        ? [10, Boolean(P.city), "Add your city, since many of these jobs hire locally"]
        : [
          10,
          Boolean(P.linkedin || P.portfolio),
          "Add your LinkedIn or GitHub / portfolio link",
        ],
      [
        5,
        state.certs.some((c) => Boolean(c.name)) ||
        Boolean(state.achievements) ||
        state.internships.some((i) => Boolean(i.company)),
        fr
          ? "Add a certification, internship or achievement"
          : "Add a certification or achievement",
      ],
      [
        10,
        !/\[[^\]]*\]/.test(allDesc + P.summary),
        "Replace all [bracket] placeholders with real details",
      ],
    ];

    let score = 0;
    const todo: string[] = [];
    for (const [w, ok, tip] of checks) {
      if (ok) score += w;
      else todo.push(tip);
    }

    const title =
      score >= 80
        ? "Strong resume 💪"
        : score >= 50
          ? "Good, a few fixes left"
          : "Resume score: keep going";

    const tips = todo.length
      ? todo.slice(0, 3).map((text) => ({ text, good: false }))
      : [{ text: "Looks great. Download and start applying!", good: true }];

    return { score, title, tips };
  }, [state, currentField]);

  const filteredGroups = useMemo(() => {
    const raw = fieldQuery.trim().toLowerCase();
    const activeLabel = (selectedCategoryName || currentField?.name || "").toLowerCase();
    const q = activeLabel && raw === activeLabel ? "" : raw;

    if (roleCategories.length > 0) {
      const apiItems = roleCategories.map((cat) => {
        const matched = matchResumeFieldForCategory(cat.name);
        return {
          key: cat.id,
          displayName: cat.name,
          field: matched,
        };
      });

      const hits = !q
        ? apiItems
        : apiItems.filter((item) => {
            const hay = `${item.displayName} ${item.field.name} ${item.field.kw || ""} ${FIELD_KW[item.field.id] || ""} ${(SKILL_SUGGESTIONS[item.field.id] || []).join(" ")}`.toLowerCase();
            return q.includes(" ")
              ? hay.includes(q)
              : hay.split(/[^a-z0-9.+#]+/).some((w) => w.startsWith(q));
          });

      return hits.length > 0
        ? [
            {
              name: q ? "Matching categories" : "Job Categories",
              items: hits,
            },
          ]
        : [];
    }

    if (!q) {
      return FIELD_GROUPS.map((g) => ({
        name: g.name,
        items: g.ids
          .map((id) => RESUME_FIELDS.find((f) => f.id === id))
          .filter((f): f is ResumeField => Boolean(f))
          .map((f) => ({ key: f.id, displayName: f.name, field: f })),
      }));
    }

    const hay = (x: ResumeField) =>
      `${x.name} ${x.kw || ""} ${FIELD_KW[x.id] || ""} ${(SKILL_SUGGESTIONS[x.id] || []).join(" ")}`.toLowerCase();

    const hits = RESUME_FIELDS.filter((x) => {
      const t = hay(x);
      return q.includes(" ")
        ? t.includes(q)
        : t.split(/[^a-z0-9.+#]+/).some((w) => w.startsWith(q));
    });

    return hits.length > 0
      ? [
          {
            name: "Matching fields",
            items: hits.map((f) => ({ key: f.id, displayName: f.name, field: f })),
          },
        ]
      : [];
  }, [fieldQuery, currentField, selectedCategoryName, roleCategories]);

  const selectField = (f: ResumeField, displayName?: string) => {
    const label = displayName || f.name;
    setState((prev) => ({
      ...prev,
      field: f.id,
      personal: {
        ...prev.personal,
        title: prev.personal.title || (displayName ? displayName : f.title),
      },
    }));
    setSelectedCategoryName(label);
    setFieldQuery(label);
    setDdOpen(false);
  };

  const selectLevel = (lvl: ExperienceLevel) => {
    setState((prev) => ({ ...prev, level: lvl }));
  };

  const validateStep = (stepId: string): string | null => {
    if (stepId === "personal") {
      const P = state.personal;
      if (!P.name.trim()) return "Please enter your full name";
      if (!P.title.trim()) return "Please enter your job title / headline";
      if (!P.email.trim()) return "Please enter your email address";
      if (!P.phone.trim()) return "Please enter your phone number";
      return null;
    }
    if (stepId === "education") {
      if (state.education.length === 0) return "Please add at least one education entry";
      for (let i = 0; i < state.education.length; i++) {
        const edu = state.education[i];
        if (!edu.degree.trim()) {
          return `Please enter Degree / Class for Education ${i + 1}`;
        }
        if (!edu.school.trim()) {
          return `Please enter College / School for Education ${i + 1}`;
        }
      }
      return null;
    }
    if (stepId === "experience" || stepId === "work") {
      if (state.experience.length === 0) return "Please add at least one job entry";
      for (let i = 0; i < state.experience.length; i++) {
        const exp = state.experience[i];
        if (!exp.role.trim()) {
          return `Please enter Job title for Job ${i + 1}`;
        }
        if (!exp.company.trim()) {
          return `Please enter Company for Job ${i + 1}`;
        }
      }
      return null;
    }
    if (stepId === "projects") {
      for (let i = 0; i < state.projects.length; i++) {
        if (!state.projects[i].title.trim()) {
          return `Please enter Project title for Project ${i + 1}`;
        }
      }
      return null;
    }
    return null;
  };

  const handleGoToStep = (targetIdx: number) => {
    if (targetIdx <= safeStep) {
      setState((prev) => ({ ...prev, step: targetIdx }));
      return;
    }
    for (let i = safeStep; i < targetIdx; i++) {
      const err = validateStep(steps[i]?.id || "");
      if (err) {
        if (i !== safeStep) {
          setState((prev) => ({ ...prev, step: i }));
        }
        showToast(err);
        return;
      }
    }
    setState((prev) => ({ ...prev, step: targetIdx }));
  };

  const handleStartBuilder = () => {
    if (!state.field) {
      setDdOpen(true);
      showToast("First choose your field");
      return;
    }
    if (!state.level) {
      setLevelShake(false);
      window.requestAnimationFrame(() => setLevelShake(true));
      window.setTimeout(() => setLevelShake(false), 1200);
      showToast("Are you a fresher or experienced?");
      return;
    }
    setState((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        title: prev.personal.title || getFieldById(prev.field)?.title || "",
      },
      education: prev.education.length
        ? prev.education
        : [
          {
            id: createId("edu"),
            degree: "",
            school: "",
            board: "",
            score: "",
            start: "",
            end: "",
          },
        ],
      experience:
        prev.level === "experienced" && !prev.experience.length
          ? [
            {
              id: createId("exp"),
              role: "",
              company: "",
              city: "",
              start: "",
              end: "",
              current: false,
              desc: "",
            },
          ]
          : prev.experience,
      projects:
        prev.level === "fresher" && !prev.projects.length
          ? [
            {
              id: createId("proj"),
              title: "",
              tech: "",
              link: "",
              desc: "",
            },
          ]
          : prev.projects,
    }));
    if (state.level) setSampleZoneLevel(state.level);
    setCameFromChange(false);
    setView("builder");
    setMobTab("edit");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    if (!window.confirm("Start a brand new resume? Your current draft will be cleared.")) {
      return;
    }
    const fresh = blankResume();
    setState(fresh);
    setFieldQuery("");
    setSelectedCategoryName(null);
    setJdMatched(null);
    setCameFromChange(false);
    setView("chooser");
    try {
      localStorage.removeItem(RESUME_STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast("Started a fresh resume");
  };

  const handleSelectMarqueeSample = (sample: SampleResumePreset) => {
    setState((prev) => ({
      ...prev,
      template: sample.template,
      accent: sample.accent,
    }));
    setAppliedDesign({
      label: sample.label,
      variant: sample.variant,
      layoutVariant: sample.layoutVariant,
      darkSidebar: sample.darkSidebar,
      headerBand: sample.headerBand,
      serif: sample.serif,
    });
    const displayLabel =
      sample.label ||
      (sample.template === "classic"
        ? "Classic ATS"
        : sample.template === "sidebar"
          ? "Two-column"
          : "Modern");
    showToast(`Template set: ${displayLabel}. Click Build Resume to start.`);
  };

  const handleUseSampleDesign = (sample: SampleResumePreset) => {
    setState((prev) => ({
      ...prev,
      field: prev.field || sample.fieldId,
      level: prev.level || sample.level,
      template: sample.template,
      accent: sample.accent,
      personal: {
        ...prev.personal,
        title: prev.personal.title || sample.role,
      },
    }));
    setAppliedDesign({
      label: sample.label,
      variant: sample.variant,
      layoutVariant: sample.layoutVariant,
      darkSidebar: sample.darkSidebar,
      headerBand: sample.headerBand,
      serif: sample.serif,
    });
    if (!fieldQuery) {
      const f = getFieldById(sample.fieldId);
      if (f) setFieldQuery(f.name);
    }
    setPreviewTarget(null);
    setLibOpen(false);
    setView("builder");
    setMobTab("preview");
    setPreviewFlash(true);
    window.setTimeout(() => setPreviewFlash(false), 1400);
    showToast(`Applied ${sample.label} design`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePhotoUpload = (file: File | null) => {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast("Please choose an image smaller than 2 MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setState((prev) => ({ ...prev, photo: reader.result as string, showPhoto: true }));
      }
    };
    reader.readAsDataURL(file);
  };

  const addSkill = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    setState((prev) => {
      if (prev.skills.some((s) => s.toLowerCase() === clean.toLowerCase())) {
        return prev;
      }
      return { ...prev, skills: [...prev.skills, clean] };
    });
    setSkillInput("");
  };

  const removeSkill = (skill: string) => {
    setState((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));
  };

  const handleCheckJd = () => {
    const jdTrim = state.jd.trim();
    if (jdTrim.length < 30) {
      showToast("Paste a longer job description to check keywords");
      return;
    }
    const allKws = getAllKeywords();
    const needed = allKws.filter((k) => keywordRegex(k).test(jdTrim));
    const resumeText = [
      state.personal.title,
      state.personal.summary,
      state.skills.join(" "),
      ...state.experience.map((x) => `${x.role} ${x.desc}`),
      ...state.projects.map((p) => `${p.title} ${p.tech} ${p.desc}`),
      ...state.internships.map((x) => `${x.role} ${x.desc}`),
    ].join(" ");
    const have = needed.filter((k) => keywordRegex(k).test(resumeText));
    const miss = needed.filter((k) => !have.includes(k));
    const pct = needed.length > 0 ? Math.round((have.length / needed.length) * 100) : 0;
    setJdMatched({ have, miss, pct });
  };

  const buildPlainText = () => {
    const P = state.personal;
    const lines: string[] = [];
    lines.push(
      P.name,
      P.title,
      [P.email, P.phone, P.city, P.linkedin, P.portfolio].filter(Boolean).join(" | "),
      ""
    );
    if (P.summary) {
      lines.push(state.level === "fresher" ? "CAREER OBJECTIVE" : "SUMMARY", P.summary, "");
    }
    if (state.experience.length) {
      lines.push("EXPERIENCE");
      state.experience.forEach((x) => {
        if (x.role || x.company) {
          lines.push(`${x.role} - ${x.company} (${x.start} – ${x.current ? "Present" : x.end})`);
          if (x.desc) lines.push(x.desc);
          lines.push("");
        }
      });
    }
    if (state.education.length) {
      lines.push("EDUCATION");
      state.education.forEach((e) => {
        if (e.degree) {
          lines.push(`${e.degree} - ${e.school} ${e.score ? `(${e.score})` : ""} ${e.start}–${e.end}`);
        }
      });
      lines.push("");
    }
    if (state.projects.length) {
      lines.push("PROJECTS");
      state.projects.forEach((p) => {
        if (p.title) {
          lines.push(`${p.title}${p.tech ? ` | ${p.tech}` : ""}`);
          if (p.desc) lines.push(p.desc);
          lines.push("");
        }
      });
    }
    if (state.skills.length) {
      lines.push("SKILLS", state.skills.join(", "), "");
    }
    if (state.languages) lines.push(`LANGUAGES: ${state.languages}`);
    if (state.hobbies) lines.push(`HOBBIES: ${state.hobbies}`);
    return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  };

  const handleCopyText = async () => {
    const text = buildPlainText();
    try {
      await navigator.clipboard.writeText(text);
      showToast("Resume text copied to clipboard");
    } catch {
      showToast("Could not copy automatically");
    }
    setDlOpen(false);
  };

  const handleDownloadPdf = () => {
    setDlOpen(false);
    if (!state.personal.name.trim() || (!state.personal.email && !state.personal.phone)) {
      setState((prev) => ({ ...prev, step: 0 }));
      showToast("Add your name and contact details first");
      return;
    }
    const cleanup = () => {
      document.body.classList.remove("hrb-printing");
      window.removeEventListener("afterprint", cleanup);
    };
    document.body.classList.add("hrb-printing");
    window.addEventListener("afterprint", cleanup);
    showToast('Choose "Save as PDF" in the print dialog');
    setTimeout(() => window.print(), 100);
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([buildPlainText()], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${state.personal.name.trim().replace(/\s+/g, "_") || "My"}_Resume.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    setDlOpen(false);
    showToast("Downloaded plain text resume");
  };

  const suggestedSkills = useMemo(() => {
    const fallback =
      (state.field && SKILL_SUGGESTIONS[state.field]) || SKILL_SUGGESTIONS.swdev;
    if (!apiSkills.length) return fallback;

    const uniqueNames = (list: Skill[]) => {
      const seen = new Set<string>();
      const out: string[] = [];
      for (const s of list) {
        const name = (s.name || "").trim();
        const key = name.toLowerCase();
        if (name && !seen.has(key)) {
          seen.add(key);
          out.push(name);
        }
      }
      return out;
    };

    const catLabel = selectedCategoryName || currentField?.name || "";
    const normCat = normalizeCategoryName(catLabel);
    const byCategory = normCat
      ? apiSkills.filter((s) => {
          const sc = normalizeCategoryName(s.category || "");
          return Boolean(sc && (sc === normCat || sc.includes(normCat) || normCat.includes(sc)));
        })
      : [];

    if (byCategory.length >= 4) {
      return uniqueNames(byCategory).slice(0, 12);
    }

    const fallbackSet = new Set(fallback.map((x) => x.toLowerCase()));
    const prioritized = apiSkills.filter((s) =>
      fallbackSet.has((s.name || "").trim().toLowerCase())
    );
    const combined = uniqueNames([...byCategory, ...prioritized, ...apiSkills]);
    return combined.length ? combined.slice(0, 12) : fallback;
  }, [apiSkills, state.field, selectedCategoryName, currentField]);
  const shareUrl = `${siteConfig.url}/resume-builder`;
  const shareMessage = `I just built my resume for free on Hirance Resume Builder (${shareUrl}). Try it out!`;

  return (
    <div
      className={cn(
        "min-h-dvh bg-[#F8F9FA] pb-16",
        view === "builder" ? "pt-4 sm:pt-6" : "pt-24 sm:pt-28"
      )}
    >
      <style jsx global>{`
        @keyframes hrb-marquee {
          to {
            transform: translateX(calc(-50% - 22px));
          }
        }
        @keyframes hrb-shake {
          25% { transform: translateX(-5px); }
          50% { transform: translateX(5px); }
          75% { transform: translateX(-3px); }
        }
        .hrb-marquee-track {
          display: flex;
          gap: 44px;
          width: max-content;
          animation: hrb-marquee 60s linear infinite;
        }
        .hrb-marquee:hover .hrb-marquee-track {
          animation-play-state: paused;
        }
        .hrb-shake {
          animation: hrb-shake 0.4s ease;
        }
        @media (prefers-reduced-motion: reduce) {
          .hrb-marquee-track {
            animation: none;
          }
        }
        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }
          html,
          body {
            background: #ffffff;
            margin: 0;
            padding: 0;
            width: 100%;
            height: auto;
            overflow: visible;
          }
          body.hrb-printing > :not(#hrb-print-root) {
            display: none !important;
          }
          body.hrb-printing #hrb-print-root {
            display: block !important;
            position: static;
            width: 794px;
            margin: 0 auto;
            padding: 0;
            background: #ffffff;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          body.hrb-printing #hrb-print-root * {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          body.hrb-printing #hrb-print-root .resume-paper {
            box-shadow: none;
            margin: 0;
          }
        }
      `}</style>

      {view === "chooser" ? (
        <section className="mx-auto flex w-full max-w-[1380px] flex-col items-center px-4 text-center sm:px-6">
          {/* Hero */}
          <h1 className="mx-auto mt-4 max-w-none font-display text-[clamp(30px,4vw,50px)] font-semibold leading-[1.1] tracking-[-0.025em] text-slate-900 lg:whitespace-nowrap">
            Your next job starts with a better{" "}
            <span
              className="bg-clip-text pr-[0.06em] text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90.17deg, #205DDA 20%, #227D93 62%, #249756 95%)",
              }}
            >
              resume
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-[17px] font-medium text-slate-600">
            Free, in a few simple steps. Download it as a PDF.
          </p>

          {/* Search Bar */}
          <div className="relative mt-10 flex w-full max-w-[800px] flex-col items-stretch gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-3 text-left shadow-[0_1px_2px_rgba(15,23,42,0.04)] md:flex-row md:items-center md:gap-4 md:p-[6px] md:pl-[22px]">
            {/* Field Picker */}
            <div ref={ddRef} className="relative flex min-w-0 flex-1 items-center gap-2.5">
              <span className="shrink-0 text-slate-400">
                {currentField ? (
                  <span className="text-slate-900">
                    <FieldIcon id={currentField.id} size={20} />
                  </span>
                ) : (
                  <Search className="h-5 w-5" aria-hidden="true" />
                )}
              </span>
              <input
                type="text"
                value={fieldQuery}
                onFocus={() => setDdOpen(true)}
                onChange={(e) => {
                  setFieldQuery(e.target.value);
                  setDdOpen(true);
                }}
                placeholder="Select your field"
                autoComplete="off"
                aria-label="Area of interest"
                className="w-full min-w-0 bg-transparent py-2.5 text-[15px] font-semibold text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
              />
              <button
                type="button"
                aria-label="Toggle field list"
                onClick={() => setDdOpen((v) => !v)}
                className="shrink-0 p-1 text-slate-400 transition hover:text-slate-700"
              >
                <ChevronDown
                  className={cn("h-4 w-4 transition-transform", ddOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </button>

              {ddOpen && (
                <div
                  data-lenis-prevent
                  role="listbox"
                  className="absolute left-0 right-0 top-[calc(100%+12px)] z-30 max-h-[360px] w-full overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl md:-left-5 md:w-[min(460px,90vw)]"
                >
                  {filteredGroups.length === 0 ? (
                    <div className="p-4 text-sm text-slate-500">
                      No field matches &quot;{fieldQuery}&quot;. Try a shorter word, like &quot;data&quot; or &quot;sales&quot;.
                    </div>
                  ) : (
                    filteredGroups.map((group) => (
                      <div key={group.name}>
                        <div className="px-3 pb-1 pt-2.5 text-xs font-semibold text-slate-500">
                          {group.name}
                        </div>
                        {group.items.map((item) => {
                          const f = item.field;
                          const selected = selectedCategoryName
                            ? selectedCategoryName === item.displayName
                            : state.field === f.id;
                          return (
                            <button
                              key={item.key}
                              type="button"
                              role="option"
                              aria-selected={selected}
                              onClick={() => selectField(f, item.displayName)}
                              className={cn(
                                "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition",
                                selected
                                  ? "bg-blue-50 text-blue-600"
                                  : "text-slate-800 hover:bg-slate-50"
                              )}
                            >
                              <span
                                className={cn(
                                  "grid h-8 w-8 shrink-0 place-items-center rounded-lg border bg-white",
                                  selected
                                    ? "border-blue-200 text-blue-600"
                                    : "border-slate-200 text-slate-600"
                                )}
                              >
                                <FieldIcon id={f.id} size={17} />
                              </span>
                              <span className="flex-1 truncate">{item.displayName}</span>
                              {selected && <span className="font-bold text-blue-600">✓</span>}
                            </button>
                          );
                        })}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            <div className="hidden h-8 w-px shrink-0 bg-slate-200 md:block" />

            {/* Experience Level */}
            <div className="flex items-center gap-2">
              <User className="hidden h-5 w-5 shrink-0 text-slate-400 md:block" aria-hidden="true" />
              <div
                className={cn(
                  "flex flex-1 rounded-full bg-[#F1F5F9] p-[3px] transition-shadow md:flex-none",
                  levelShake && "hrb-shake shadow-[0_0_0_2px_#E5484D]"
                )}
              >
                {(["fresher", "experienced"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => selectLevel(lvl)}
                    className={cn(
                      "flex-1 whitespace-nowrap rounded-full px-[14px] py-[6px] text-[14px] font-medium transition md:flex-none",
                      state.level === lvl
                        ? "bg-white text-[#205DDA] shadow-[0_1px_5px_rgba(15,23,42,0.12)]"
                        : "text-[#475569] hover:text-[#0F172A]"
                    )}
                  >
                    {lvl === "fresher" ? "Fresher" : "Experienced"}
                  </button>
                ))}
              </div>
            </div>

            {/* Build Resume CTA */}
            <button
              type="button"
              onClick={handleStartBuilder}
              className="shrink-0 whitespace-nowrap rounded-2xl bg-[#15803D] px-10 py-3 text-[15px] font-semibold text-white transition hover:bg-[#116632] md:h-12 md:py-0"
            >
              Build Resume
            </button>
          </div>

          {/* Saved Draft Bar (shown only when returning via Change while editing) */}
          {cameFromChange && state.personal.name && state.field && state.level && (
            <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-slate-200 bg-white py-2 pl-4 pr-2 text-sm text-slate-600">
              <span>
                Saved draft: <b className="text-slate-900">{state.personal.name}</b> ·{" "}
                {selectedCategoryName || currentField?.name}
              </span>
              <button
                type="button"
                onClick={() => {
                  setCameFromChange(false);
                  setView("builder");
                }}
                className="rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
              >
                Continue editing
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-red-600 hover:border-red-200"
              >
                Start new
              </button>
            </div>
          )}

          {/* Perks */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] font-medium text-slate-700">
            {["Free", "No sign-up", "ATS-friendly", "PDF download"].map((perk) => (
              <span key={perk}>
                <span className="font-bold text-emerald-700">✓ </span>
                {perk}
              </span>
            ))}
          </div>

          {/* ATS Checker CTA Card */}
          <div className="mt-[22px] flex w-full max-w-[800px] flex-col items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-3.5 text-left sm:flex-row sm:items-center sm:pl-5">
            <span
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white"
              style={{
                background:
                  "linear-gradient(90deg, #205DDA 0%, #227D93 52%, #249756 100%)",
              }}
            >
              <FileCheck2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <b className="block text-[15px] font-bold text-[#0F172A]">
                Already have a resume?
              </b>
              <span className="text-[13px] text-[#475569]">
                Check its ATS score for free and see what to fix.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setAtsOpen(true)}
              className="w-full shrink-0 whitespace-nowrap rounded-[14px] bg-black px-[18px] py-3 text-center text-[14px] font-semibold text-white transition hover:bg-[#1E293B] sm:w-auto"
            >
              Check ATS Score
            </button>
          </div>

          {/* Sample Resumes Marquee — full viewport width, 5 cards visible, zero blur */}
          <div className="mt-14 ml-[calc(50%-50vw)] w-screen overflow-hidden">
            <h2 className="mx-auto mb-2 flex max-w-[1000px] items-center gap-5 px-4 font-display text-xl font-semibold tracking-tight text-slate-900">
              <span className="h-px flex-1 bg-slate-200" />
              <span>
                Sample <em className="not-italic text-blue-600">resumes</em>
              </span>
              <span className="h-px flex-1 bg-slate-200" />
            </h2>
            <p className="px-4 text-[13.5px] text-slate-600">
              Click a sample to use its design.{" "}
              <button
                type="button"
                onClick={() => setLibOpen(true)}
                className="font-bold text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:decoration-blue-600"
              >
                See all samples
              </button>
            </p>

            <div className="hrb-marquee mt-2 overflow-hidden py-8">
              <div className="hrb-marquee-track items-start px-6">
                {[...MARQUEE_SAMPLES, ...MARQUEE_SAMPLES].map((sample, idx) => {
                  const tilt =
                    idx % 3 === 0
                      ? "-rotate-2"
                      : idx % 3 === 1
                        ? "rotate-[1.4deg]"
                        : "-rotate-[0.6deg]";
                  const fieldName = getFieldById(sample.fieldId)?.name || sample.role;
                  return (
                    <button
                      key={`${sample.id}_${idx}`}
                      type="button"
                      onClick={() => handleSelectMarqueeSample(sample)}
                      className="group shrink-0 text-left"
                    >
                      <div
                        className={cn(
                          "relative h-[353px] w-[250px] overflow-hidden rounded-[3px] bg-white shadow-[0_1px_1px_rgba(15,23,42,0.08),0_10px_20px_-10px_rgba(15,23,42,0.22),0_34px_60px_-34px_rgba(15,23,42,0.35)] transition-all duration-300 group-hover:-translate-y-2.5 group-hover:rotate-0 group-hover:scale-[1.02] sm:h-[404px] sm:w-[286px] xl:h-[452px] xl:w-[320px]",
                          tilt
                        )}
                      >
                        <div className="pointer-events-none origin-top-left scale-[0.315] sm:scale-[0.36] xl:scale-[0.403]">
                          <SampleResumePaper
                            resume={sample.resume}
                            template={sample.template}
                            accent={sample.accent}
                            darkSidebar={sample.darkSidebar}
                            headerBand={sample.headerBand}
                            serif={sample.serif}
                          />
                        </div>
                      </div>
                      <div className="mt-4 flex flex-col gap-0.5 pl-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <b className="font-display text-[15px] font-bold tracking-[-0.2px] text-[#0F172A]">
                            {fieldName}
                          </b>
                          <span className="whitespace-nowrap rounded-full bg-[#E7F8EF] px-2.5 py-[3px] text-[11.5px] font-bold text-[#067647]">
                            ✓ Resume score {sample.score}
                          </span>
                        </div>
                        <span className="text-[11.5px] font-semibold text-[#475569]">
                          {sample.level === "fresher" ? "Fresher" : "Experienced"} ·{" "}
                          {sample.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Gradient-framed App CTA */}
          <div
            className="mx-auto mt-14 w-full max-w-[1080px] rounded-[22px] p-3 text-left shadow-[0_30px_60px_-30px_rgba(15,23,42,0.35)]"
            style={{
              background:
                "linear-gradient(90deg, #205DDA 0%, #227D93 52%, #249756 100%)",
            }}
          >
            <div
              className="flex flex-wrap items-center justify-between gap-9 rounded-[14px] border-2 border-white bg-[#FBFCFD] p-[clamp(28px,5vw,64px)]"
              style={{
                background:
                  "radial-gradient(120% 90% at 0% 100%, #E9EEF6 0%, rgba(255,255,255,0) 55%), #FBFCFD",
              }}
            >
              <div>
                <h2 className="font-display text-[clamp(40px,5.4vw,72px)] font-bold leading-[1.04] tracking-[-0.035em] text-[#0F172A]">
                  Swipe.
                  <br />
                  Match.
                  <br />
                  <span
                    className="bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, #205DDA 0%, #227D93 52%, #249756 100%)",
                    }}
                  >
                    Get Hired.
                  </span>
                </h2>
                <p className="mt-[18px] max-w-[420px] text-[clamp(15px,1.4vw,19px)] font-medium text-[#334155]">
                  Apply to jobs on the Hirance app. Set up once, apply in seconds.
                </p>
              </div>
              <div className="flex flex-col items-start gap-1 sm:items-center">
                <p className="mb-3 text-sm font-semibold text-[#475569]">
                  Get the Hirance app
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={siteConfig.links.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Get it on Google Play"
                    className="flex items-center gap-2.5 rounded-[14px] bg-black px-[18px] py-2 pl-3.5 text-white transition hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.2)]"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3.6 2.3 13.4 12l-9.8 9.7c-.35-.2-.6-.6-.6-1.1V3.4c0-.5.25-.9.6-1.1z" fill="#00D7FE" />
                      <path d="m16.8 8.6-3.4 3.4-9.8-9.7c.1-.06.22-.1.34-.12.3-.05.62 0 .9.17l11.96 6.25z" fill="#00F076" />
                      <path d="M16.8 15.4 4.84 21.65c-.28.17-.6.22-.9.17a.9.9 0 0 1-.34-.12l9.8-9.7 3.4 3.4z" fill="#FF3A44" />
                      <path d="M21 12c0 .5-.27.96-.7 1.2l-3.5 2.2-3.4-3.4 3.4-3.4 3.5 2.2c.43.24.7.7.7 1.2z" fill="#FFD400" />
                    </svg>
                    <span className="flex flex-col whitespace-nowrap text-left text-[18px] font-semibold leading-[1.1]">
                      <small className="text-[10px] font-medium opacity-85">GET IT ON</small>
                      Google Play
                    </span>
                  </a>
                  <a
                    href={siteConfig.links.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Download on the App Store"
                    className="flex items-center gap-2.5 rounded-[14px] bg-black px-[18px] py-2 pl-3.5 text-white transition hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.2)]"
                  >
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.72-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.6 2.25 2.75 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.88.69 1.19-.02 1.94-1.08 2.67-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.32-.89-2.33-3.55zM14.17 6.13c.61-.74 1.02-1.76.91-2.78-.88.04-1.94.59-2.57 1.32-.56.65-1.06 1.69-.93 2.69.98.08 1.98-.5 2.59-1.23z" />
                    </svg>
                    <span className="flex flex-col whitespace-nowrap text-left text-[18px] font-semibold leading-[1.1]">
                      <small className="text-[10px] font-medium opacity-85">Download on the</small>
                      App Store
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* ============ STAGE 2: BUILDER ============ */
        <section className="mx-auto w-full max-w-[1380px] px-4 sm:px-6">
          {/* Context Header */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white py-2 pl-2 pr-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <FieldIcon id={state.field || "swdev"} size={20} />
              </span>
              <div className="leading-tight">
                <b className="block font-display text-[15px] text-slate-900">
                  {selectedCategoryName || currentField?.name || "Select Field"}
                </b>
                <span className="text-xs font-medium text-slate-500">
                  {state.level === "experienced" ? "Experienced resume" : "Fresher resume"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCameFromChange(true);
                  setView("chooser");
                }}
                className="ml-2 text-sm font-semibold text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:decoration-blue-600"
              >
                Change
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm">
              <button
                type="button"
                onClick={() => setAtsOpen(true)}
                className="font-semibold text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:decoration-blue-600"
              >
                Check ATS score
              </button>
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById("sampleZone")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="font-semibold text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:decoration-blue-600"
              >
                Sample resumes
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="font-semibold text-slate-500 underline decoration-slate-400/40 underline-offset-4 hover:text-red-600 hover:decoration-red-600"
              >
                Start a new resume
              </button>
            </div>
          </div>

          {/* Stepper */}
          <div className="mb-5 flex gap-1.5 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-1.5">
            {steps.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleGoToStep(idx)}
                className={cn(
                  "flex min-w-[130px] flex-1 items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition",
                  idx === safeStep
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-600 hover:bg-slate-50"
                )}
              >
                <span
                  className={cn(
                    "grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs font-bold",
                    idx === safeStep
                      ? "border-blue-600 bg-blue-600 text-white"
                      : idx < safeStep
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-slate-300 text-slate-500"
                  )}
                >
                  {idx < safeStep ? "✓" : idx + 1}
                </span>
                <span className="truncate">{s.label}</span>
              </button>
            ))}
          </div>

          {/* Main 2-Column Grid */}
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
            {/* Form Panel */}
            <div
              className={cn(
                "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6",
                mobTab === "preview" && "hidden lg:block"
              )}
            >
              {activeStepId === "personal" && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Personal Details
                  </h2>
                  <p className="mb-5 mt-1 text-sm text-slate-500">
                    The first thing a recruiter reads. Keep it clean.
                  </p>

                  {/* Photo Upload */}
                  {state.template !== "classic" && (
                    <div className="mb-4 flex items-center gap-4 rounded-xl border border-dashed border-slate-300 p-3">
                      <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full border border-slate-200 bg-slate-100 text-slate-400">
                        {state.photo ? (
                          <img
                            src={state.photo}
                            alt="Profile preview"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <User className="h-6 w-6" aria-hidden="true" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <b className="block text-[13px] font-bold text-slate-900">
                          Photo (optional)
                        </b>
                        <p className="mb-1.5 mt-0.5 text-[11px] text-slate-500">
                          Many Indian companies like it. Skip it for MNC job portals; Classic ATS hides it.
                        </p>
                        <label className="inline-flex cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:border-slate-900">
                          {state.photo ? "Change" : "Upload"}
                          <input
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) => handlePhotoUpload(e.target.files?.[0] || null)}
                          />
                        </label>
                        {state.photo && (
                          <button
                            type="button"
                            onClick={() =>
                              setState((prev) => ({ ...prev, photo: "" }))
                            }
                            className="ml-2 text-xs font-semibold text-red-600 hover:underline"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                        Full name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={state.personal.name}
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, name: e.target.value },
                          }))
                        }
                        placeholder="Aman Verma"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                        Job title / headline <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={state.personal.title}
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, title: e.target.value },
                          }))
                        }
                        placeholder={currentField?.title || "Software Developer"}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={state.personal.email}
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, email: e.target.value },
                          }))
                        }
                        placeholder="aman.verma@gmail.com"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                        Phone <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        value={state.personal.phone}
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, phone: e.target.value },
                          }))
                        }
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                        City
                      </label>
                      <input
                        type="text"
                        value={state.personal.city}
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, city: e.target.value },
                          }))
                        }
                        placeholder="Lucknow, Uttar Pradesh"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                        LinkedIn
                      </label>
                      <input
                        type="text"
                        value={state.personal.linkedin}
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, linkedin: e.target.value },
                          }))
                        }
                        placeholder="linkedin.com/in/amanverma"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                        GitHub / Portfolio / Website
                      </label>
                      <input
                        type="text"
                        value={state.personal.portfolio}
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, portfolio: e.target.value },
                          }))
                        }
                        placeholder="github.com/amanverma"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <label className="text-[12.5px] font-bold text-slate-700">
                          {state.level === "fresher"
                            ? "Career Objective"
                            : "Professional Summary"}
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            const title =
                              state.personal.title || currentField?.title || "Professional";
                            const topSkills = (
                              state.skills.length ? state.skills : suggestedSkills
                            )
                              .slice(0, 3)
                              .join(", ");
                            const text =
                              state.level === "fresher"
                                ? `Motivated ${title} fresher skilled in ${topSkills}. Eager to apply practical knowledge, learn quickly, and contribute to team goals.`
                                : `Results-oriented ${title} with hands-on experience in ${topSkills}. Proven track record of improving quality, meeting targets, and collaborating effectively.`;
                            setState((prev) => ({
                              ...prev,
                              personal: { ...prev.personal, summary: text },
                            }));
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-600 transition hover:bg-blue-100"
                        >
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          Write it for me
                        </button>
                      </div>
                      <textarea
                        rows={4}
                        value={state.personal.summary}
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, summary: e.target.value },
                          }))
                        }
                        placeholder={
                          state.level === "fresher"
                            ? "Final-year B.Tech student with hands-on projects in React and Node.js, looking for an entry-level developer role…"
                            : "Software engineer with 3+ years building web apps used by 50k+ users…"
                        }
                        className="w-full resize-y rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                      />
                      <p className="mt-1 text-[11px] text-slate-500">
                        2–3 lines. Tip: fill the other steps first, then click &ldquo;Write it for me&rdquo; for a better draft.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeStepId === "education" && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Education
                  </h2>
                  <p className="mb-5 mt-1 text-sm text-slate-500">
                    {currentField?.basic
                      ? "Add your highest qualification first: graduation, diploma or ITI, then 12th and 10th."
                      : state.level === "fresher"
                        ? "Highest qualification first, then 12th and 10th."
                        : "Your highest degree is usually enough. Add more only if relevant."}
                  </p>
                  <div className="space-y-3">
                    {state.education.map((edu, idx) => (
                      <div
                        key={edu.id}
                        className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70"
                      >
                        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-3.5 py-2.5">
                          <b className="truncate text-xs font-bold text-slate-900">
                            {edu.degree || `Education ${idx + 1}`}
                          </b>
                          <div className="flex shrink-0 items-center gap-1.5">
                            {idx > 0 && (
                              <button
                                type="button"
                                aria-label="Move education up"
                                onClick={() =>
                                  setState((prev) => {
                                    const next = [...prev.education];
                                    [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                                    return { ...prev, education: next };
                                  })
                                }
                                className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 text-slate-500 transition hover:border-blue-500 hover:text-blue-600"
                              >
                                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            )}
                            {idx < state.education.length - 1 && (
                              <button
                                type="button"
                                aria-label="Move education down"
                                onClick={() =>
                                  setState((prev) => {
                                    const next = [...prev.education];
                                    [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
                                    return { ...prev, education: next };
                                  })
                                }
                                className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 text-slate-500 transition hover:border-blue-500 hover:text-blue-600"
                              >
                                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            )}
                            <button
                              type="button"
                              aria-label="Remove education"
                              onClick={() =>
                                setState((prev) => ({
                                  ...prev,
                                  education: prev.education.filter((x) => x.id !== edu.id),
                                }))
                              }
                              className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 text-slate-500 transition hover:border-red-500 hover:text-red-600"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-2">
                          <div>
                            <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                              Degree / Class <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              placeholder={
                                currentField?.basic
                                  ? "Class 12 (Commerce) / ITI Electrician / B.A."
                                  : "B.Tech in Computer Science"
                              }
                              value={edu.degree}
                              onChange={(e) =>
                                setState((prev) => ({
                                  ...prev,
                                  education: prev.education.map((x) =>
                                    x.id === edu.id ? { ...x, degree: e.target.value } : x
                                  ),
                                }))
                              }
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                              College / School <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              placeholder={
                                currentField?.basic
                                  ? "Government Inter College, Lucknow"
                                  : "Institute of Engineering, Lucknow"
                              }
                              value={edu.school}
                              onChange={(e) =>
                                setState((prev) => ({
                                  ...prev,
                                  education: prev.education.map((x) =>
                                    x.id === edu.id ? { ...x, school: e.target.value } : x
                                  ),
                                }))
                              }
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                              University / Board
                            </label>
                            <input
                              type="text"
                              placeholder={
                                currentField?.basic
                                  ? "UP Board / CBSE / NCVT"
                                  : "AKTU / CBSE"
                              }
                              value={edu.board || ""}
                              onChange={(e) =>
                                setState((prev) => ({
                                  ...prev,
                                  education: prev.education.map((x) =>
                                    x.id === edu.id ? { ...x, board: e.target.value } : x
                                  ),
                                }))
                              }
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                              CGPA / Percentage
                            </label>
                            <input
                              type="text"
                              placeholder="8.2 CGPA or 82%"
                              value={edu.score}
                              onChange={(e) =>
                                setState((prev) => ({
                                  ...prev,
                                  education: prev.education.map((x) =>
                                    x.id === edu.id ? { ...x, score: e.target.value } : x
                                  ),
                                }))
                              }
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                              Start
                            </label>
                            <MonthYearSelect
                              label="Start date"
                              value={edu.start}
                              onChange={(next) =>
                                setState((prev) => ({
                                  ...prev,
                                  education: prev.education.map((x) =>
                                    x.id === edu.id ? { ...x, start: next } : x
                                  ),
                                }))
                              }
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                              End (or expected)
                            </label>
                            <MonthYearSelect
                              label="End date"
                              value={edu.end}
                              onChange={(next) =>
                                setState((prev) => ({
                                  ...prev,
                                  education: prev.education.map((x) =>
                                    x.id === edu.id ? { ...x, end: next } : x
                                  ),
                                }))
                              }
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        education: [
                          ...prev.education,
                          {
                            id: createId("edu"),
                            degree: "",
                            school: "",
                            board: "",
                            score: "",
                            start: "",
                            end: "",
                          },
                        ],
                      }))
                    }
                    className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-blue-300 px-4 py-3 text-sm font-bold text-blue-600 transition hover:bg-blue-50"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Add education
                  </button>
                </div>
              )}

              {(activeStepId === "experience" || activeStepId === "work") && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    {activeStepId === "work" ? "Work & Training" : "Work Experience"}
                  </h2>
                  <p className="mb-5 mt-1 text-sm text-slate-500">
                    Latest job first. Recruiters look for results and numbers.
                  </p>
                  <div className="space-y-3">
                    {state.experience.map((exp, idx) => (
                      <div
                        key={exp.id}
                        className="rounded-2xl border border-slate-200 bg-white p-4"
                      >
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <b className="truncate text-[13px] font-bold text-slate-900">
                            {exp.role || exp.company || `Job ${idx + 1}`}
                          </b>
                          <button
                            type="button"
                            aria-label="Remove job"
                            onClick={() =>
                              setState((prev) => ({
                                ...prev,
                                experience: prev.experience.filter((x) => x.id !== exp.id),
                              }))
                            }
                            className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                          <label className="flex flex-col gap-1.5 text-[12.5px] font-bold text-slate-800">
                            <span>
                              Job title <span className="text-red-500">*</span>
                            </span>
                            <input
                              type="text"
                              placeholder="Software Developer"
                              value={exp.role}
                              onChange={(e) =>
                                setState((prev) => ({
                                  ...prev,
                                  experience: prev.experience.map((x) =>
                                    x.id === exp.id ? { ...x, role: e.target.value } : x
                                  ),
                                }))
                              }
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-blue-600"
                            />
                          </label>
                          <label className="flex flex-col gap-1.5 text-[12.5px] font-bold text-slate-800">
                            <span>
                              Company <span className="text-red-500">*</span>
                            </span>
                            <input
                              type="text"
                              placeholder="Infosys"
                              value={exp.company}
                              onChange={(e) =>
                                setState((prev) => ({
                                  ...prev,
                                  experience: prev.experience.map((x) =>
                                    x.id === exp.id ? { ...x, company: e.target.value } : x
                                  ),
                                }))
                              }
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-blue-600"
                            />
                          </label>
                          <label className="flex flex-col gap-1.5 text-[12.5px] font-bold text-slate-800">
                            <span>Location</span>
                            <input
                              type="text"
                              placeholder="Noida"
                              value={exp.city || ""}
                              onChange={(e) =>
                                setState((prev) => ({
                                  ...prev,
                                  experience: prev.experience.map((x) =>
                                    x.id === exp.id ? { ...x, city: e.target.value } : x
                                  ),
                                }))
                              }
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-blue-600"
                            />
                          </label>
                          <div className="flex items-end pb-2">
                            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-800">
                              <input
                                type="checkbox"
                                checked={exp.current}
                                onChange={(e) =>
                                  setState((prev) => ({
                                    ...prev,
                                    experience: prev.experience.map((x) =>
                                      x.id === exp.id ? { ...x, current: e.target.checked } : x
                                    ),
                                  }))
                                }
                                className="h-4 w-4 rounded border-slate-300 accent-blue-600"
                              />
                              I currently work here
                            </label>
                          </div>
                          <div className="flex flex-col gap-1.5 text-[12.5px] font-bold text-slate-800">
                            <span>Start</span>
                            <MonthYearSelect
                              label="Start"
                              value={exp.start}
                              onChange={(val) =>
                                setState((prev) => ({
                                  ...prev,
                                  experience: prev.experience.map((x) =>
                                    x.id === exp.id ? { ...x, start: val } : x
                                  ),
                                }))
                              }
                            />
                          </div>
                          <div className="flex flex-col gap-1.5 text-[12.5px] font-bold text-slate-800">
                            <span>End</span>
                            {exp.current ? (
                              <div className="flex h-[38px] items-center rounded-lg border border-slate-200 bg-slate-100 px-3 text-sm font-normal text-slate-500">
                                Present
                              </div>
                            ) : (
                              <MonthYearSelect
                                label="End"
                                value={exp.end}
                                onChange={(val) =>
                                  setState((prev) => ({
                                    ...prev,
                                    experience: prev.experience.map((x) =>
                                      x.id === exp.id ? { ...x, end: val } : x
                                    ),
                                  }))
                                }
                              />
                            )}
                          </div>
                          <div className="sm:col-span-2">
                            <div className="mb-1.5 flex items-center justify-between gap-2">
                              <span className="text-[12.5px] font-bold text-slate-800">
                                Key work &amp; achievements
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  const lines = getSampleLinesForField(state.field, "exp")
                                    .slice(0, 3)
                                    .join("\n");
                                  setState((prev) => ({
                                    ...prev,
                                    experience: prev.experience.map((x) =>
                                      x.id === exp.id
                                        ? {
                                          ...x,
                                          desc: x.desc ? `${x.desc}\n${lines}` : lines,
                                        }
                                        : x
                                    ),
                                  }));
                                }}
                                className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-600 hover:bg-blue-100"
                              >
                                <Sparkles className="h-3 w-3" aria-hidden="true" />
                                Add sample lines
                              </button>
                            </div>
                            <textarea
                              rows={4}
                              placeholder="One point per line..."
                              value={exp.desc}
                              onChange={(e) =>
                                setState((prev) => ({
                                  ...prev,
                                  experience: prev.experience.map((x) =>
                                    x.id === exp.id ? { ...x, desc: e.target.value } : x
                                  ),
                                }))
                              }
                              className="w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-blue-600"
                            />
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {ACTION_VERBS.slice(0, 12).map((verb) => (
                                <button
                                  key={verb}
                                  type="button"
                                  onClick={() =>
                                    setState((prev) => ({
                                      ...prev,
                                      experience: prev.experience.map((x) =>
                                        x.id === exp.id
                                          ? {
                                            ...x,
                                            desc: x.desc ? `${x.desc}\n${verb} ` : `${verb} `,
                                          }
                                          : x
                                      ),
                                    }))
                                  }
                                  className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-[11.5px] font-semibold text-slate-600 transition hover:border-blue-500 hover:text-blue-600"
                                >
                                  {verb}
                                </button>
                              ))}
                            </div>
                            <p className="mt-2 text-[11.5px] text-slate-500">
                              3–5 points. Numbers stand out: users, %, ₹, time saved.
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        experience: [
                          ...prev.experience,
                          {
                            id: createId("exp"),
                            role: "",
                            company: "",
                            city: "",
                            start: "",
                            end: "",
                            current: false,
                            desc: "",
                          },
                        ],
                      }))
                    }
                    className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-blue-300 px-4 py-3 text-sm font-bold text-blue-600 transition hover:bg-blue-50"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Add another job
                  </button>
                </div>
              )}

              {activeStepId === "projects" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-slate-900">
                      Projects & Internships
                    </h2>
                    <p className="mb-4 mt-1 text-sm text-slate-500">
                      For freshers, this section matters most. Show what you actually did.
                    </p>
                    <div className="mb-2.5 text-sm font-extrabold text-slate-900">
                      Projects
                    </div>
                    <div className="space-y-3">
                      {state.projects.map((proj, idx) => (
                        <div
                          key={proj.id}
                          className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70"
                        >
                          <div className="flex items-center justify-between border-b border-slate-200 bg-white px-3.5 py-2.5">
                            <b className="truncate text-xs font-bold text-slate-900">
                              {proj.title || `Project ${idx + 1}`}
                            </b>
                            <div className="flex shrink-0 items-center gap-1.5">
                              {idx > 0 && (
                                <button
                                  type="button"
                                  aria-label="Move project up"
                                  onClick={() =>
                                    setState((prev) => {
                                      const next = [...prev.projects];
                                      [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                                      return { ...prev, projects: next };
                                    })
                                  }
                                  className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 text-slate-500 transition hover:border-blue-500 hover:text-blue-600"
                                >
                                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              )}
                              {idx < state.projects.length - 1 && (
                                <button
                                  type="button"
                                  aria-label="Move project down"
                                  onClick={() =>
                                    setState((prev) => {
                                      const next = [...prev.projects];
                                      [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
                                      return { ...prev, projects: next };
                                    })
                                  }
                                  className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 text-slate-500 transition hover:border-blue-500 hover:text-blue-600"
                                >
                                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              )}
                              <button
                                type="button"
                                aria-label="Remove project"
                                onClick={() =>
                                  setState((prev) => ({
                                    ...prev,
                                    projects: prev.projects.filter((x) => x.id !== proj.id),
                                  }))
                                }
                                className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 text-slate-500 transition hover:border-red-500 hover:text-red-600"
                              >
                                <X className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                          <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-2">
                            <div>
                              <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                                Project title <span className="text-red-500">*</span>
                              </label>
                              <input
                                type="text"
                                placeholder="Job Portal Web App"
                                value={proj.title}
                                onChange={(e) =>
                                  setState((prev) => ({
                                    ...prev,
                                    projects: prev.projects.map((x) =>
                                      x.id === proj.id ? { ...x, title: e.target.value } : x
                                    ),
                                  }))
                                }
                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                                Tools / tech used
                              </label>
                              <input
                                type="text"
                                placeholder="React, Node.js, MongoDB"
                                value={proj.tech}
                                onChange={(e) =>
                                  setState((prev) => ({
                                    ...prev,
                                    projects: prev.projects.map((x) =>
                                      x.id === proj.id ? { ...x, tech: e.target.value } : x
                                    ),
                                  }))
                                }
                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600"
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                                Link (GitHub / live / Drive)
                              </label>
                              <input
                                type="text"
                                placeholder="github.com/aman/job-portal"
                                value={proj.link}
                                onChange={(e) =>
                                  setState((prev) => ({
                                    ...prev,
                                    projects: prev.projects.map((x) =>
                                      x.id === proj.id ? { ...x, link: e.target.value } : x
                                    ),
                                  }))
                                }
                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600"
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <div className="mb-1 flex items-center justify-between gap-2">
                                <label className="text-[12.5px] font-bold text-slate-700">
                                  What did you do?
                                </label>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const lines = getSampleLinesForField(state.field, "proj")
                                      .slice(0, 3)
                                      .join("\n");
                                    setState((prev) => ({
                                      ...prev,
                                      projects: prev.projects.map((x) =>
                                        x.id === proj.id
                                          ? {
                                            ...x,
                                            desc: x.desc ? `${x.desc}\n${lines}` : lines,
                                          }
                                          : x
                                      ),
                                    }));
                                  }}
                                  className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-600 hover:bg-blue-100"
                                >
                                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                                  Add sample lines
                                </button>
                              </div>
                              <textarea
                                rows={3}
                                placeholder="One point per line…"
                                value={proj.desc}
                                onChange={(e) =>
                                  setState((prev) => ({
                                    ...prev,
                                    projects: prev.projects.map((x) =>
                                      x.id === proj.id ? { ...x, desc: e.target.value } : x
                                    ),
                                  }))
                                }
                                className="w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600"
                              />
                              <div className="mt-1.5 flex flex-wrap gap-1.5">
                                {ACTION_VERBS.map((verb) => (
                                  <button
                                    key={verb}
                                    type="button"
                                    onClick={() =>
                                      setState((prev) => ({
                                        ...prev,
                                        projects: prev.projects.map((x) =>
                                          x.id === proj.id
                                            ? {
                                              ...x,
                                              desc: x.desc ? `${x.desc}\n${verb} ` : `${verb} `,
                                            }
                                            : x
                                        ),
                                      }))
                                    }
                                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-600 hover:border-blue-500 hover:text-blue-600"
                                  >
                                    {verb}
                                  </button>
                                ))}
                              </div>
                              <p className="mt-1.5 text-[11px] text-slate-500">
                                Replace everything in [brackets] with your real details.
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          projects: [
                            ...prev.projects,
                            { id: createId("proj"), title: "", tech: "", link: "", desc: "" },
                          ],
                        }))
                      }
                      className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-blue-300 px-4 py-3 text-sm font-bold text-blue-600 transition hover:bg-blue-50"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Add project
                    </button>
                  </div>

                  {/* Internships */}
                  <div>
                    <div className="mb-2.5 flex items-center justify-between">
                      <h3 className="text-sm font-extrabold text-slate-900">
                        Internships / Trainings
                      </h3>
                      <span className="text-xs font-medium text-slate-500">Optional</span>
                    </div>
                    <div className="space-y-3">
                      {state.internships.map((item, idx) => (
                        <div
                          key={item.id}
                          className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70"
                        >
                          <div className="flex items-center justify-between border-b border-slate-200 bg-white px-3.5 py-2.5">
                            <b className="truncate text-xs font-bold text-slate-900">
                              {item.role || item.company || `Internship ${idx + 1}`}
                            </b>
                            <div className="flex shrink-0 items-center gap-1.5">
                              {idx > 0 && (
                                <button
                                  type="button"
                                  aria-label="Move internship up"
                                  onClick={() =>
                                    setState((prev) => {
                                      const next = [...prev.internships];
                                      [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                                      return { ...prev, internships: next };
                                    })
                                  }
                                  className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 text-slate-500 transition hover:border-blue-500 hover:text-blue-600"
                                >
                                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              )}
                              {idx < state.internships.length - 1 && (
                                <button
                                  type="button"
                                  aria-label="Move internship down"
                                  onClick={() =>
                                    setState((prev) => {
                                      const next = [...prev.internships];
                                      [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
                                      return { ...prev, internships: next };
                                    })
                                  }
                                  className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 text-slate-500 transition hover:border-blue-500 hover:text-blue-600"
                                >
                                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              )}
                              <button
                                type="button"
                                aria-label="Remove internship"
                                onClick={() =>
                                  setState((prev) => ({
                                    ...prev,
                                    internships: prev.internships.filter((x) => x.id !== item.id),
                                  }))
                                }
                                className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 text-slate-500 transition hover:border-red-500 hover:text-red-600"
                              >
                                <X className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                          <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-2">
                            <div>
                              <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                                Role
                              </label>
                              <input
                                type="text"
                                placeholder="Web Development Intern"
                                value={item.role}
                                onChange={(e) =>
                                  setState((prev) => ({
                                    ...prev,
                                    internships: prev.internships.map((x) =>
                                      x.id === item.id ? { ...x, role: e.target.value } : x
                                    ),
                                  }))
                                }
                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                                Company
                              </label>
                              <input
                                type="text"
                                placeholder="ABC Technologies"
                                value={item.company}
                                onChange={(e) =>
                                  setState((prev) => ({
                                    ...prev,
                                    internships: prev.internships.map((x) =>
                                      x.id === item.id ? { ...x, company: e.target.value } : x
                                    ),
                                  }))
                                }
                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                                Start
                              </label>
                              <MonthYearSelect
                                label="Internship start"
                                value={item.start}
                                onChange={(next) =>
                                  setState((prev) => ({
                                    ...prev,
                                    internships: prev.internships.map((x) =>
                                      x.id === item.id ? { ...x, start: next } : x
                                    ),
                                  }))
                                }
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                                End
                              </label>
                              <MonthYearSelect
                                label="Internship end"
                                value={item.end}
                                onChange={(next) =>
                                  setState((prev) => ({
                                    ...prev,
                                    internships: prev.internships.map((x) =>
                                      x.id === item.id ? { ...x, end: next } : x
                                    ),
                                  }))
                                }
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <div className="mb-1 flex items-center justify-between gap-2">
                                <label className="text-[12.5px] font-bold text-slate-700">
                                  What you did
                                </label>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const lines = getSampleLinesForField(state.field, "exp")
                                      .slice(0, 3)
                                      .join("\n");
                                    setState((prev) => ({
                                      ...prev,
                                      internships: prev.internships.map((x) =>
                                        x.id === item.id
                                          ? {
                                            ...x,
                                            desc: x.desc ? `${x.desc}\n${lines}` : lines,
                                          }
                                          : x
                                      ),
                                    }));
                                  }}
                                  className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-600 hover:bg-blue-100"
                                >
                                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                                  Add sample lines
                                </button>
                              </div>
                              <textarea
                                rows={3}
                                placeholder="One point per line…"
                                value={item.desc}
                                onChange={(e) =>
                                  setState((prev) => ({
                                    ...prev,
                                    internships: prev.internships.map((x) =>
                                      x.id === item.id ? { ...x, desc: e.target.value } : x
                                    ),
                                  }))
                                }
                                className="w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600"
                              />
                              <div className="mt-1.5 flex flex-wrap gap-1.5">
                                {ACTION_VERBS.map((verb) => (
                                  <button
                                    key={verb}
                                    type="button"
                                    onClick={() =>
                                      setState((prev) => ({
                                        ...prev,
                                        internships: prev.internships.map((x) =>
                                          x.id === item.id
                                            ? {
                                              ...x,
                                              desc: x.desc ? `${x.desc}\n${verb} ` : `${verb} `,
                                            }
                                            : x
                                        ),
                                      }))
                                    }
                                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-600 hover:border-blue-500 hover:text-blue-600"
                                  >
                                    {verb}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          internships: [
                            ...prev.internships,
                            { id: createId("int"), role: "", company: "", start: "", end: "", desc: "" },
                          ],
                        }))
                      }
                      className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-blue-300 px-4 py-3 text-sm font-bold text-blue-600 transition hover:bg-blue-50"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Add internship
                    </button>
                  </div>
                </div>
              )}

              {activeStepId === "skills" && (
                <div className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-slate-900">
                      Skills, Certifications & Extras
                    </h2>
                    <p className="mb-4 mt-1 text-sm text-slate-500">
                      Last step. Add the skills recruiters search for.
                    </p>

                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <label className="text-sm font-extrabold text-slate-900">
                        Skills
                      </label>
                      <span className="text-[11.5px] font-semibold text-slate-500">
                        {state.skills.length} added, aim for 6–12
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-2 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15">
                      {state.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 rounded-[8px] bg-blue-600 py-1 pl-2.5 pr-1.5 text-xs font-semibold text-white"
                        >
                          {skill}
                          <button
                            type="button"
                            aria-label={`Remove ${skill}`}
                            onClick={() => removeSkill(skill)}
                            className="text-white/80 hover:text-white"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                      <input
                        type="text"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === ",") {
                            e.preventDefault();
                            addSkill(skillInput);
                          }
                        }}
                        placeholder="Add a skill and press Enter"
                        className="min-w-[160px] flex-1 bg-transparent px-1.5 py-1 text-sm outline-none"
                      />
                    </div>
                    {suggestedSkills.filter((s) => !state.skills.includes(s)).length > 0 && (
                      <div className="mt-2">
                        <p className="mb-1.5 text-[11.5px] text-slate-500">
                          Popular in {selectedCategoryName || currentField?.name || "your field"}:
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {suggestedSkills
                            .filter((s) => !state.skills.includes(s))
                            .map((s) => (
                              <button
                                key={s}
                                type="button"
                                onClick={() => addSkill(s)}
                                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-blue-600 hover:text-blue-600"
                              >
                                + {s}
                              </button>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Certifications */}
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-slate-900">
                        Certifications
                      </span>
                      <span className="text-xs font-medium text-slate-500">Optional</span>
                    </div>
                    <div className="space-y-3">
                      {state.certs.map((cert, idx) => (
                        <div
                          key={cert.id}
                          className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70"
                        >
                          <div className="flex items-center justify-between border-b border-slate-200 bg-white px-3.5 py-2.5">
                            <b className="truncate text-xs font-bold text-slate-900">
                              {cert.name || `Certification ${idx + 1}`}
                            </b>
                            <div className="flex shrink-0 items-center gap-1.5">
                              {idx > 0 && (
                                <button
                                  type="button"
                                  aria-label="Move certification up"
                                  onClick={() =>
                                    setState((prev) => {
                                      const next = [...prev.certs];
                                      [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                                      return { ...prev, certs: next };
                                    })
                                  }
                                  className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 text-slate-500 transition hover:border-blue-500 hover:text-blue-600"
                                >
                                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              )}
                              {idx < state.certs.length - 1 && (
                                <button
                                  type="button"
                                  aria-label="Move certification down"
                                  onClick={() =>
                                    setState((prev) => {
                                      const next = [...prev.certs];
                                      [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
                                      return { ...prev, certs: next };
                                    })
                                  }
                                  className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 text-slate-500 transition hover:border-blue-500 hover:text-blue-600"
                                >
                                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              )}
                              <button
                                type="button"
                                aria-label="Remove certification"
                                onClick={() =>
                                  setState((prev) => ({
                                    ...prev,
                                    certs: prev.certs.filter((x) => x.id !== cert.id),
                                  }))
                                }
                                className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 text-slate-500 transition hover:border-red-500 hover:text-red-600"
                              >
                                <X className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                          <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-2">
                            <div>
                              <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                                Certificate
                              </label>
                              <input
                                type="text"
                                placeholder="AWS Cloud Practitioner"
                                value={cert.name}
                                onChange={(e) =>
                                  setState((prev) => ({
                                    ...prev,
                                    certs: prev.certs.map((x) =>
                                      x.id === cert.id ? { ...x, name: e.target.value } : x
                                    ),
                                  }))
                                }
                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                                Issued by
                              </label>
                              <input
                                type="text"
                                placeholder="Amazon Web Services"
                                value={cert.org}
                                onChange={(e) =>
                                  setState((prev) => ({
                                    ...prev,
                                    certs: prev.certs.map((x) =>
                                      x.id === cert.id ? { ...x, org: e.target.value } : x
                                    ),
                                  }))
                                }
                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                                Year
                              </label>
                              <input
                                type="text"
                                placeholder="2026"
                                value={cert.year}
                                onChange={(e) =>
                                  setState((prev) => ({
                                    ...prev,
                                    certs: prev.certs.map((x) =>
                                      x.id === cert.id ? { ...x, year: e.target.value } : x
                                    ),
                                  }))
                                }
                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          certs: [
                            ...prev.certs,
                            { id: createId("cert"), name: "", org: "", year: "" },
                          ],
                        }))
                      }
                      className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-blue-300 px-4 py-3 text-sm font-bold text-blue-600 transition hover:bg-blue-50"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Add certification
                    </button>
                  </div>

                  {/* Extras */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold text-slate-900">Extras</span>
                      <span className="text-xs font-medium text-slate-500">Optional</span>
                    </div>
                    <div>
                      <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                        Languages
                      </label>
                      <input
                        type="text"
                        value={state.languages}
                        onChange={(e) =>
                          setState((prev) => ({ ...prev, languages: e.target.value }))
                        }
                        placeholder="English, Hindi"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                        Achievements / Activities
                      </label>
                      <textarea
                        rows={3}
                        value={state.achievements}
                        onChange={(e) =>
                          setState((prev) => ({ ...prev, achievements: e.target.value }))
                        }
                        placeholder={"Winner, Smart India Hackathon 2025\nCore member, college coding club"}
                        className="w-full resize-y rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12.5px] font-bold text-slate-700">
                        Hobbies
                      </label>
                      <input
                        type="text"
                        value={state.hobbies}
                        onChange={(e) =>
                          setState((prev) => ({ ...prev, hobbies: e.target.value }))
                        }
                        placeholder="Chess, Blogging, Cricket"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>

                  {/* Finish Box */}
                  <div className="rounded-2xl border border-[#DCE8FE] bg-[#F5F9FF] p-4 sm:p-5">
                    <h3 className="font-display text-base font-bold text-slate-900">
                      Your resume is ready
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      Check your score and pick a template. Then share it or download it as PDF or Word below.
                    </p>
                  </div>
                </div>
              )}

              {/* Step Navigation */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 pt-4">
                {safeStep > 0 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setState((prev) => ({ ...prev, step: Math.max(0, safeStep - 1) }))
                    }
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-900"
                  >
                    Back
                  </button>
                ) : (
                  <span />
                )}

                {safeStep < steps.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => handleGoToStep(Math.min(steps.length - 1, safeStep + 1))}
                    className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Continue
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShareOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                    >
                      <Share2 className="h-4 w-4" aria-hidden="true" />
                      Share resume
                    </button>

                    <div ref={dlRef} className="relative">
                      <button
                        type="button"
                        onClick={() => setDlOpen((v) => !v)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
                      >
                        Download
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </button>

                      {dlOpen && (
                        <div className="absolute bottom-[calc(100%+8px)] right-0 z-20 w-72 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl">
                          <button
                            type="button"
                            onClick={handleDownloadPdf}
                            className="flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition hover:bg-slate-50"
                          >
                            <span className="grid h-10 w-9 shrink-0 place-items-center rounded-md bg-red-600 text-[10px] font-extrabold text-white">
                              PDF
                            </span>
                            <div>
                              <b className="block text-sm text-slate-900">Save as PDF</b>
                              <small className="text-xs text-slate-500">
                                Best for job portals & email
                              </small>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={handleDownloadTxt}
                            className="flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition hover:bg-slate-50"
                          >
                            <span className="grid h-10 w-9 shrink-0 place-items-center rounded-md bg-slate-600 text-[10px] font-extrabold text-white">
                              TXT
                            </span>
                            <div>
                              <b className="block text-sm text-slate-900">Download .txt</b>
                              <small className="text-xs text-slate-500">
                                Plain ATS-safe text file
                              </small>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={handleCopyText}
                            className="flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition hover:bg-slate-50"
                          >
                            <span className="grid h-10 w-9 shrink-0 place-items-center rounded-md bg-blue-600 text-[10px] font-extrabold text-white">
                              COPY
                            </span>
                            <div>
                              <b className="block text-sm text-slate-900">Copy plain text</b>
                              <small className="text-xs text-slate-500">
                                Paste into any job form
                              </small>
                            </div>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Dark Navy Jobs Live Banner on Step 4 */}
              {safeStep === steps.length - 1 && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0F172A] p-5 text-white">
                  <div className="min-w-[180px] flex-1">
                    <b className="block font-display text-lg font-bold leading-snug">
                      {currentField?.name || "New"} jobs are live
                    </b>
                    <span className="text-xs text-slate-300">
                      Swipe right on Hirance to apply in one tap.
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={siteConfig.links.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-[10px] border border-white/25 bg-black px-3 py-1.5 text-white transition hover:-translate-y-0.5"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3.6 2.3 13.4 12l-9.8 9.7c-.35-.2-.6-.6-.6-1.1V3.4c0-.5.25-.9.6-1.1z" fill="#00D7FE" />
                        <path d="m16.8 8.6-3.4 3.4-9.8-9.7c.1-.06.22-.1.34-.12.3-.05.62 0 .9.17l11.96 6.25z" fill="#00F076" />
                        <path d="M16.8 15.4 4.84 21.65c-.28.17-.6.22-.9.17a.9.9 0 0 1-.34-.12l9.8-9.7 3.4 3.4z" fill="#FF3A44" />
                        <path d="M21 12c0 .5-.27.96-.7 1.2l-3.5 2.2-3.4-3.4 3.4-3.4 3.5 2.2c.43.24.7.7.7 1.2z" fill="#FFD400" />
                      </svg>
                      <span className="flex flex-col text-left text-[13px] font-semibold leading-[1.1]">
                        <small className="text-[8.5px] font-medium opacity-85">GET IT ON</small>
                        Google Play
                      </span>
                    </a>
                    <a
                      href={siteConfig.links.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-[10px] border border-white/25 bg-black px-3 py-1.5 text-white transition hover:-translate-y-0.5"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.72-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.6 2.25 2.75 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.88.69 1.19-.02 1.94-1.08 2.67-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.32-.89-2.33-3.55zM14.17 6.13c.61-.74 1.02-1.76.91-2.78-.88.04-1.94.59-2.57 1.32-.56.65-1.06 1.69-.93 2.69.98.08 1.98-.5 2.59-1.23z" />
                      </svg>
                      <span className="flex flex-col text-left text-[13px] font-semibold leading-[1.1]">
                        <small className="text-[8.5px] font-medium opacity-85">Download on the</small>
                        App Store
                      </span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Preview Column */}
            <div
              className={cn(
                "space-y-3 lg:sticky lg:top-24",
                mobTab === "edit" && "hidden lg:block"
              )}
            >
              {/* Live Score Card */}
              <div className="flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-white px-5 py-4">
                <div
                  className="grid h-14 w-14 shrink-0 place-items-center rounded-full"
                  style={{
                    background: `conic-gradient(${scoreInfo.score >= 80
                      ? "#12B76A"
                      : scoreInfo.score >= 50
                        ? "#F79009"
                        : "#E5484D"
                      } ${scoreInfo.score}%, #EEF1F4 0)`,
                  }}
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-[15px] font-extrabold text-[#0F172A]">
                    {scoreInfo.score}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <b className="font-display text-[14.5px] font-bold tracking-[-0.2px] text-[#0F172A]">
                    {scoreInfo.title}
                  </b>
                  <ul className="mt-1 space-y-0.5 text-[12.5px] leading-[1.45] text-[#475569]">
                    {scoreInfo.tips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span
                          className={cn(
                            "mt-[6px] h-[6px] w-[6px] shrink-0 rounded-full",
                            tip.good ? "bg-[#12B76A]" : "bg-[#F79009]"
                          )}
                        />
                        <span>{tip.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* JD Matcher */}
              <details className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <summary className="flex cursor-pointer items-center justify-between gap-2 px-4 py-3 text-sm font-bold text-slate-900">
                  <span className="inline-flex items-center gap-2">
                    <Target className="h-4 w-4 text-blue-600" aria-hidden="true" />
                    Match with a job
                  </span>
                  <small className="text-xs font-semibold text-slate-500">
                    {jdMatched ? `${jdMatched.pct}% keyword match` : "Paste JD to check keywords"}
                  </small>
                </summary>
                <div className="border-t border-slate-200 p-4">
                  <textarea
                    rows={4}
                    value={state.jd}
                    onChange={(e) =>
                      setState((prev) => ({ ...prev, jd: e.target.value }))
                    }
                    placeholder="Paste the job description here..."
                    className="w-full resize-y rounded-xl border border-slate-200 p-2.5 text-xs outline-none focus:border-blue-600"
                  />
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={handleCheckJd}
                      className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      Check match
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setState((prev) => ({ ...prev, jd: "" }));
                        setJdMatched(null);
                      }}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-900"
                    >
                      Clear
                    </button>
                  </div>
                  {jdMatched && (
                    <div className="mt-3 space-y-2">
                      <div className="flex flex-wrap gap-1.5">
                        {jdMatched.have.map((k) => (
                          <span
                            key={k}
                            className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700"
                          >
                            ✓ {k}
                          </span>
                        ))}
                        {jdMatched.miss.map((k) => (
                          <button
                            key={k}
                            type="button"
                            onClick={() => addSkill(k)}
                            className="rounded-md border border-red-200 bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700 hover:bg-red-100"
                          >
                            + {k}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </details>

              {/* Design Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: "classic", label: "Classic ATS" },
                      { id: "modern", label: "Modern" },
                      { id: "sidebar", label: "Two-column" },
                    ] as { id: TemplateId; label: string }[]
                  ).map((tpl) => {
                    const isProActive = Boolean(
                      appliedDesign?.layoutVariant &&
                      !["classic", "modern", "sidebar"].includes(
                        appliedDesign.layoutVariant
                      )
                    );
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => {
                          setAppliedDesign(null);
                          setState((prev) => ({ ...prev, template: tpl.id }));
                        }}
                        className={cn(
                          "rounded-lg border px-2.5 py-1.5 text-xs font-bold transition",
                          !isProActive && state.template === tpl.id
                            ? "border-blue-600 bg-blue-50 text-blue-600"
                            : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"
                        )}
                      >
                        {tpl.label}
                      </button>
                    );
                  })}
                  {appliedDesign?.layoutVariant &&
                    !["classic", "modern", "sidebar"].includes(
                      appliedDesign.layoutVariant
                    ) && (
                      <button
                        type="button"
                        className="rounded-lg border border-blue-600 bg-blue-50 px-2.5 py-1.5 text-xs font-bold text-blue-600"
                      >
                        {appliedDesign.label}
                      </button>
                    )}
                </div>
                <div className="flex items-center gap-1.5">
                  {ACCENTS.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      aria-label={`Use accent ${hex}`}
                      onClick={() => setState((prev) => ({ ...prev, accent: hex }))}
                      className={cn(
                        "h-5 w-5 rounded-full border-2 border-white shadow",
                        state.accent === hex && "ring-2 ring-slate-900"
                      )}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-emerald-600">
                  {saveLabel}
                </span>
              </div>

              {/* Paper Preview */}
              <ScaledPaperPreview
                className={cn(previewFlash && "ring-4 ring-blue-500/45")}
              >
                <SampleResumePaper
                  resume={state}
                  template={state.template}
                  accent={state.accent}
                  variant={appliedDesign?.variant}
                  layoutVariant={appliedDesign?.layoutVariant}
                  darkSidebar={appliedDesign?.darkSidebar}
                  headerBand={appliedDesign?.headerBand}
                  serif={appliedDesign?.serif}
                />
              </ScaledPaperPreview>
            </div>
          </div>

          {/* Sample Zone below builder (Image 1) */}
          <BuilderSampleZone
            fieldId={state.field || "swdev"}
            fieldName={selectedCategoryName || currentField?.name || "Software Development"}
            level={sampleZoneLevel}
            onLevelChange={(lvl) => setSampleZoneLevel(lvl)}
            onPreview={(sample) => {
              setPreviewTarget(sample);
              setLibOpen(true);
            }}
            onUseDesign={handleUseSampleDesign}
            onOpenLibrary={() => {
              setPreviewTarget(null);
              setLibOpen(true);
            }}
            onNotify={() =>
              showToast("Premium pack is coming soon. Get the Hirance app to hear first.")
            }
          />

          {/* Bottom App CTA */}
          <div className="mt-14 pb-4 text-center">
            <p className="mb-3 text-sm font-semibold text-slate-600">
              Apply to jobs on the Hirance app
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={siteConfig.links.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-[14px] bg-black px-[18px] py-2 pl-3.5 text-white transition hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.2)]"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.6 2.3 13.4 12l-9.8 9.7c-.35-.2-.6-.6-.6-1.1V3.4c0-.5.25-.9.6-1.1z" fill="#00D7FE" />
                  <path d="m16.8 8.6-3.4 3.4-9.8-9.7c.1-.06.22-.1.34-.12.3-.05.62 0 .9.17l11.96 6.25z" fill="#00F076" />
                  <path d="M16.8 15.4 4.84 21.65c-.28.17-.6.22-.9.17a.9.9 0 0 1-.34-.12l9.8-9.7 3.4 3.4z" fill="#FF3A44" />
                  <path d="M21 12c0 .5-.27.96-.7 1.2l-3.5 2.2-3.4-3.4 3.4-3.4 3.5 2.2c.43.24.7.7.7 1.2z" fill="#FFD400" />
                </svg>
                <span className="flex flex-col whitespace-nowrap text-left text-[18px] font-semibold leading-[1.1]">
                  <small className="text-[10px] font-medium opacity-85">GET IT ON</small>
                  Google Play
                </span>
              </a>
              <a
                href={siteConfig.links.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-[14px] bg-black px-[18px] py-2 pl-3.5 text-white transition hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.2)]"
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.72-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.6 2.25 2.75 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.88.69 1.19-.02 1.94-1.08 2.67-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.32-.89-2.33-3.55zM14.17 6.13c.61-.74 1.02-1.76.91-2.78-.88.04-1.94.59-2.57 1.32-.56.65-1.06 1.69-.93 2.69.98.08 1.98-.5 2.59-1.23z" />
                </svg>
                <span className="flex flex-col whitespace-nowrap text-left text-[18px] font-semibold leading-[1.1]">
                  <small className="text-[10px] font-medium opacity-85">Download on the</small>
                  App Store
                </span>
              </a>
            </div>
          </div>

          {/* Mobile Edit / Preview Switch */}
          <div className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 rounded-full bg-slate-900 p-1 shadow-xl lg:hidden">
            <button
              type="button"
              onClick={() => setMobTab("edit")}
              className={cn(
                "rounded-full px-5 py-2 text-xs font-bold transition",
                mobTab === "edit" ? "bg-white text-slate-900" : "text-slate-300"
              )}
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => setMobTab("preview")}
              className={cn(
                "rounded-full px-5 py-2 text-xs font-bold transition",
                mobTab === "preview" ? "bg-white text-slate-900" : "text-slate-300"
              )}
            >
              Preview
            </button>
          </div>
        </section>
      )}

      {/* Sample Library Modal */}
      <SampleLibraryModal
        open={libOpen}
        onClose={() => {
          setLibOpen(false);
          setPreviewTarget(null);
        }}
        initialFieldId={state.field || "swdev"}
        initialLevel={sampleZoneLevel}
        initialPreviewSample={previewTarget}
        userResume={state}
        onUseDesign={handleUseSampleDesign}
      />

      {/* ATS Checker Popup */}
      {atsOpen && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-900/55 p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Check your resume's ATS score"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAtsOpen(false);
          }}
        >
          <div
            data-lenis-prevent
            className="relative max-h-[90dvh] w-full max-w-[670px] overflow-y-auto overscroll-contain rounded-[20px] bg-white shadow-2xl"
          >
            <AtsCheckerContent embedded onClose={() => setAtsOpen(false)} />
          </div>
        </div>
      )}

      {/* Share Sheet */}
      {shareOpen && (
        <div
          className="fixed inset-0 z-[75] flex items-end justify-center bg-slate-900/50 p-0 sm:items-center sm:p-5"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShareOpen(false);
          }}
        >
          <div className="w-full max-w-md rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
            <div className="mb-4 flex items-center justify-between">
              <b className="font-display text-lg text-slate-900">Share your resume</b>
              <button
                type="button"
                aria-label="Close share dialog"
                onClick={() => setShareOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(shareMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#25D366] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                WhatsApp
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#0A66C2] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:?subject=${encodeURIComponent("My Resume")}&body=${encodeURIComponent(shareMessage)}`}
                className="rounded-xl bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Email
              </a>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(shareMessage);
                    showToast("Share message copied");
                    setShareOpen(false);
                  } catch {
                    showToast("Could not copy link");
                  }
                }}
                className="rounded-xl bg-slate-800 px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Copy Link
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-16 left-1/2 z-[80] -translate-x-1/2 rounded-xl bg-slate-900 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-lg lg:bottom-6"
        >
          {toast}
        </div>
      )}

      {/* Print-only unscaled resume sheet (Save as PDF) */}
      {hydrated &&
        createPortal(
          <div id="hrb-print-root" className="hidden" aria-hidden="true">
            <SampleResumePaper
              resume={state}
              template={state.template}
              accent={state.accent}
              variant={appliedDesign?.variant}
              layoutVariant={appliedDesign?.layoutVariant}
              darkSidebar={appliedDesign?.darkSidebar}
              headerBand={appliedDesign?.headerBand}
              serif={appliedDesign?.serif}
            />
          </div>,
          document.body
        )}
    </div>
  );
}
