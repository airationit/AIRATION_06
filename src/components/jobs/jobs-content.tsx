"use client";

import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ChevronLeft,
  ChevronsLeft,
  ChevronsRight,
  Search,
  SlidersHorizontal,
  X,
  ArrowUpDown,
  Briefcase,
  MapPin,
  Loader2,
  ChevronDown,
  Sparkles,
  Code2,
  BarChart3,
  Palette,
  Layers,
  TrendingUp,
  Home,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Job, getJobs } from "@/lib/jobs-data";
import { JobCard } from "./job-card";
import { JobCardSkeleton } from "./job-card-skeleton";
import { JobFiltersSidebar, JobFilterValues } from "./job-filters-sidebar";
import { JobSeoLinks } from "./job-seo-links";
import { useMasterdataStore } from "@/store/masterdata-store";
import { cn } from "@/lib/utils";
import { Footer } from "@/components/shared";
import { SwipePlayground } from "@/components/sections/swipe-playground";
import { faqs } from "./jobs-faq-data";

interface JobsContentProps {
  initialJobs: Job[];
  totalJobs: number;
  heading: string;
  subheading: string;
  breadcrumbLabel: string;
  roleSlug?: string;
  citySlug?: string;
  experienceSlug?: string;
  workModeSlug?: string;
  jobTypeSlug?: string;
  workShiftSlug?: string;
  initialSearch?: string;
}

export function JobsContent({
  initialJobs,
  totalJobs: initialTotalJobs,
  heading,
  subheading,
  breadcrumbLabel,
  roleSlug = "",
  citySlug = "all",
  experienceSlug = "",
  workModeSlug,
  jobTypeSlug,
  workShiftSlug,
  initialSearch = "",
}: JobsContentProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>("All Questions");

  const filteredFaqs = faqs.filter(
    (faq) => activeCategory === "All Questions" || faq.category === activeCategory
  );

  const {
    loadMasterdata,
    jobRoles,
    roleCategories,
    cities,
    workModes,
    jobTypes,
    workShifts,
    experienceRanges,
    salaryRanges,
    skills,
  } = useMasterdataStore();

  // Stable refs so executeSearch doesn't recreate when masterdata loads
  const skillsRef = useRef(skills);
  useEffect(() => { skillsRef.current = skills; }, [skills]);

  useEffect(() => {
    loadMasterdata();
  }, [loadMasterdata]);

  // Server-side paginated jobs state
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [totalJobs, setTotalJobs] = useState<number>(initialTotalJobs);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 11;
  const [totalPages, setTotalPages] = useState<number>(
    Math.max(1, Math.ceil(initialTotalJobs / pageSize))
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const streamTopRef = useRef<HTMLDivElement>(null);

  // Comprehensive filter state strictly matching jobs_browse.md query parameters
  const [filters, setFilters] = useState<JobFilterValues>({
    search: initialSearch || "",
    roleId: "",
    roleSlug: roleSlug,
    categoryId: "",
    workModeId: workModeSlug || "",
    jobTypeId: jobTypeSlug || "",
    workShiftId: workShiftSlug || "",
    experienceId: experienceSlug || "",
    minSalary: undefined,
    maxSalary: undefined,
    cityId: "",
    citySlug: citySlug || "all",
    stateId: "",
    selectedSkillIds: [],
    isFreeForCandidates: false,
    ordering: "-published_at",
  });

  const prevPropsRef = useRef({ roleSlug, citySlug, experienceSlug, workModeSlug, jobTypeSlug, workShiftSlug, initialSearch });

  // Sync props on route changes only when props actually change
  useEffect(() => {
    const prev = prevPropsRef.current;
    if (
      prev.citySlug !== citySlug ||
      prev.roleSlug !== roleSlug ||
      prev.experienceSlug !== experienceSlug ||
      prev.workModeSlug !== workModeSlug ||
      prev.jobTypeSlug !== jobTypeSlug ||
      prev.workShiftSlug !== workShiftSlug ||
      prev.initialSearch !== initialSearch
    ) {
      prevPropsRef.current = { roleSlug, citySlug, experienceSlug, workModeSlug, jobTypeSlug, workShiftSlug, initialSearch };
      setFilters((f) => ({
        ...f,
        citySlug: citySlug || "all",
        roleSlug: roleSlug || "",
        experienceId: experienceSlug || "",
        workModeId: workModeSlug || "",
        jobTypeId: jobTypeSlug || "",
        workShiftId: workShiftSlug || "",
        search: initialSearch || "",
      }));
      setCurrentPage(1);
    }
  }, [citySlug, roleSlug, experienceSlug, workModeSlug, jobTypeSlug, workShiftSlug, initialSearch]);

  // Synchronize slug-based filters with masterdata store once loaded
  useEffect(() => {
    if (!workModeSlug && !jobTypeSlug && !workShiftSlug && !experienceSlug) return;

    setFilters((prev) => {
      let updatedModeId = prev.workModeId;
      let updatedTypeId = prev.jobTypeId;
      let updatedShiftId = prev.workShiftId;
      let updatedExpId = prev.experienceId;

      if (experienceSlug) {
        const direct = experienceRanges.find((x) => x.id === experienceSlug);
        if (direct) {
          updatedExpId = direct.id;
        } else if (experienceSlug === "freshers" || experienceSlug.includes("fresher")) {
          const e = experienceRanges.find(
            (x) => x.label.toLowerCase().includes("fresher") || Number(x.min_experience) === 0
          );
          if (e) updatedExpId = e.id;
        }
      }

      if (workModeSlug) {
        const direct = workModes.find((x) => x.id === workModeSlug);
        if (direct) {
          updatedModeId = direct.id;
        } else if (workModeSlug === "remote" || workModeSlug.includes("home")) {
          const m = workModes.find((x) => x.name.toLowerCase().includes("home") || x.name.toLowerCase().includes("remote") || x.id.includes("remote"));
          if (m) updatedModeId = m.id;
        } else if (workModeSlug === "onsite" || workModeSlug.includes("office") || workModeSlug.includes("site")) {
          const m = workModes.find((x) => x.name.toLowerCase().includes("office") || x.name.toLowerCase().includes("site") || x.id.includes("onsite"));
          if (m) updatedModeId = m.id;
        } else if (workModeSlug === "field" || workModeSlug.includes("field")) {
          const m = workModes.find((x) => x.name.toLowerCase().includes("field") || x.id.includes("field"));
          if (m) updatedModeId = m.id;
        }
      }

      if (jobTypeSlug) {
        const direct = jobTypes.find((x) => x.id === jobTypeSlug);
        if (direct) {
          updatedTypeId = direct.id;
        } else if (jobTypeSlug === "full-time" || jobTypeSlug.includes("full")) {
          const t = jobTypes.find((x) => x.name.toLowerCase().includes("full") || x.id.includes("full"));
          if (t) updatedTypeId = t.id;
        } else if (jobTypeSlug === "part-time" || jobTypeSlug.includes("part")) {
          const t = jobTypes.find((x) => x.name.toLowerCase().includes("part") || x.id.includes("part"));
          if (t) updatedTypeId = t.id;
        } else if (jobTypeSlug === "both" || jobTypeSlug.includes("both")) {
          const t = jobTypes.find((x) => x.name.toLowerCase().includes("both") || x.id.includes("both"));
          if (t) updatedTypeId = t.id;
        }
      }

      if (workShiftSlug) {
        const direct = workShifts.find((x) => x.id === workShiftSlug);
        if (direct) {
          updatedShiftId = direct.id;
        } else if (workShiftSlug === "day" || workShiftSlug.includes("day")) {
          const s = workShifts.find((x) => x.name.toLowerCase().includes("day") || x.id.includes("day"));
          if (s) updatedShiftId = s.id;
        } else if (workShiftSlug === "night" || workShiftSlug.includes("night")) {
          const s = workShifts.find((x) => x.name.toLowerCase().includes("night") || x.id.includes("night"));
          if (s) updatedShiftId = s.id;
        } else if (workShiftSlug === "hybrid" || workShiftSlug.includes("hybrid")) {
          const s = workShifts.find((x) => x.name.toLowerCase().includes("hybrid") || x.id.includes("hybrid"));
          if (s) updatedShiftId = s.id;
        }
      }

      if (
        updatedModeId === prev.workModeId &&
        updatedTypeId === prev.jobTypeId &&
        updatedShiftId === prev.workShiftId &&
        updatedExpId === prev.experienceId
      ) {
        return prev;
      }

      return {
        ...prev,
        workModeId: updatedModeId,
        jobTypeId: updatedTypeId,
        workShiftId: updatedShiftId,
        experienceId: updatedExpId,
      };
    });
  }, [workModeSlug, jobTypeSlug, workShiftSlug, experienceSlug, workModes, jobTypes, workShifts, experienceRanges]);

  // Smooth scroll into directory section if keyword is searching for directory
  useEffect(() => {
    if (!initialSearch) return;
    const lower = initialSearch.toLowerCase();
    if (lower.includes("city") || lower.includes("location")) {
      const el = document.getElementById("directory-cities");
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "center" }), 450);
      }
    } else if (lower.includes("department") || lower.includes("role") || lower.includes("category")) {
      const el = document.getElementById("directory-departments");
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "center" }), 450);
      }
    }
  }, [initialSearch]);

  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isLocationExpanded, setIsLocationExpanded] = useState(false);

  // Fetch jobs dynamically from backend on page or filter changes
  const executeSearch = useCallback(
    async (pageToFetch: number, activeFilters: JobFilterValues) => {
      setIsLoading(true);
      try {
        const skillsQuery =
          activeFilters.selectedSkillIds.length > 0
            ? skillsRef.current
              .filter((s) => activeFilters.selectedSkillIds.includes(s.id))
              .map((s) => s.id)
              .join(",")
            : undefined;

        const res = await getJobs({
          roleSlug: activeFilters.roleSlug,
          roleId: activeFilters.roleId,
          categoryId: activeFilters.categoryId,
          citySlug: activeFilters.citySlug,
          cityId: activeFilters.cityId,
          stateId: activeFilters.stateId,
          experienceSlug: activeFilters.experienceId,
          experienceId: activeFilters.experienceId,
          minSalary: activeFilters.minSalary,
          maxSalary: activeFilters.maxSalary,
          jobTypeId: activeFilters.jobTypeId,
          workModeId: activeFilters.workModeId,
          workShiftId: activeFilters.workShiftId,
          skills: skillsQuery,
          isFreeForCandidates: activeFilters.isFreeForCandidates,
          search: activeFilters.search,
          ordering: activeFilters.ordering,
          page: pageToFetch,
          limit: pageSize,
        });

        setJobs(res.jobs);
        setTotalJobs(res.totalJobs);
        setTotalPages(Math.max(1, res.totalPages));
      } catch (err) {
        console.error("Failed to fetch server page:", err);
      } finally {
        setIsLoading(false);
      }
    },
    [pageSize]
  );

  // Snapshot of initial server-rendered state — skip API if nothing has changed
  // (Strict Mode safe: comparing values, not a flag that mutates on first run)
  const initialStateKey = useRef(
    JSON.stringify({ page: 1, search: initialSearch || "", roleSlug, citySlug: citySlug || "all", experienceSlug: experienceSlug || "", workModeSlug: workModeSlug || "", jobTypeSlug: jobTypeSlug || "", workShiftSlug: workShiftSlug || "" })
  );

  // Trigger server-side fetch on page or filter changes (debounced for search text)
  useEffect(() => {
    const currentKey = JSON.stringify({
      page: currentPage,
      search: filters.search,
      roleSlug: filters.roleSlug,
      citySlug: filters.citySlug,
      experienceSlug: filters.experienceId,
      workModeSlug: filters.workModeId,
      jobTypeSlug: filters.jobTypeId,
      workShiftSlug: filters.workShiftId,
    });

    // Skip if state matches the initial server-rendered snapshot
    if (currentKey === initialStateKey.current) return;

    const timer = setTimeout(
      () => {
        executeSearch(currentPage, filters);
      },
      filters.search ? 350 : 0
    );

    return () => clearTimeout(timer);
  }, [currentPage, filters, executeSearch]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    if (streamTopRef.current) {
      streamTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleResetFilters = () => {
    setFilters({
      search: "",
      roleId: "",
      roleSlug: "",
      categoryId: "",
      workModeId: "",
      jobTypeId: "",
      workShiftId: "",
      experienceId: "",
      minSalary: undefined,
      maxSalary: undefined,
      cityId: "",
      citySlug: "all",
      stateId: "",
      selectedSkillIds: [],
      isFreeForCandidates: false,
      ordering: "-published_at",
    });
    setCurrentPage(1);
  };

  // Active filter label tags for quick dismissal
  const activeTags = useMemo(() => {
    const tags: { id: string; label: string; onRemove: () => void }[] = [];

    if (filters.categoryId) {
      const category = roleCategories.find((item) => item.id === filters.categoryId);
      tags.push({
        id: "category",
        label: category?.name || "Job category",
        onRemove: () => setFilters((current) => ({ ...current, categoryId: "" })),
      });
    }

    if (filters.search) {
      tags.push({
        id: "search",
        label: `"${filters.search}"`,
        onRemove: () => setFilters((f) => ({ ...f, search: "" })),
      });
    }

    if (filters.roleId || filters.roleSlug) {
      const roleObj = jobRoles.find((r) => r.id === filters.roleId);
      tags.push({
        id: "role",
        label: roleObj?.name || filters.roleSlug.replace(/-/g, " "),
        onRemove: () =>
          setFilters((f) => ({ ...f, roleId: "", roleSlug: "" })),
      });
    }

    if (filters.workModeId) {
      const modeObj = workModes.find((m) => m.id === filters.workModeId);
      const label =
        modeObj?.name ||
        (filters.workModeId === "585ed3ae-c9eb-4f89-a715-33544efa1c07" || filters.workModeId === "onsite"
          ? "Work from Office"
          : filters.workModeId === "8c974af2-6d8b-49c8-b891-0a5ce9847024" || filters.workModeId === "field"
            ? "Field Job"
            : filters.workModeId === "bf5f80ba-b651-47c0-be52-9978569789d7" || filters.workModeId === "remote"
              ? "Work from Home"
              : filters.workModeId);
      tags.push({
        id: "mode",
        label,
        onRemove: () => setFilters((f) => ({ ...f, workModeId: "" })),
      });
    }

    if (filters.jobTypeId) {
      const typeObj = jobTypes.find((t) => t.id === filters.jobTypeId);
      const label =
        typeObj?.name ||
        (filters.jobTypeId === "c2e13590-f69f-4bd4-9545-09cf81daae9e" || filters.jobTypeId === "full-time"
          ? "Full Time"
          : filters.jobTypeId === "fdde7c2d-88e6-4ecf-9fb5-596ca7f81c69" || filters.jobTypeId === "part-time"
            ? "Part Time"
            : filters.jobTypeId === "28ecf748-85c0-4deb-9133-8f24ec85fc11" || filters.jobTypeId === "both"
              ? "Both (Full-Time/Part-Time)"
              : filters.jobTypeId);
      tags.push({
        id: "type",
        label,
        onRemove: () => setFilters((f) => ({ ...f, jobTypeId: "" })),
      });
    }

    if (filters.workShiftId) {
      const shiftObj = workShifts.find((s) => s.id === filters.workShiftId);
      const label =
        shiftObj?.name ||
        (filters.workShiftId === "f7d70b0b-57c0-4014-8002-7d170de4c299" || filters.workShiftId === "day"
          ? "Day Shift"
          : filters.workShiftId === "6e9a009a-35af-4bfe-baa9-a77b56ca443b" || filters.workShiftId === "night"
            ? "Night Shift"
            : filters.workShiftId === "8a5eafb2-daef-4246-9e58-5331a2c94dcd" || filters.workShiftId === "hybrid"
              ? "Hybrid"
              : filters.workShiftId);
      tags.push({
        id: "shift",
        label,
        onRemove: () => setFilters((f) => ({ ...f, workShiftId: "" })),
      });
    }

    if (filters.experienceId) {
      const expObj = experienceRanges.find((e) => e.id === filters.experienceId);
      tags.push({
        id: "exp",
        label: expObj?.label || filters.experienceId,
        onRemove: () => setFilters((f) => ({ ...f, experienceId: "" })),
      });
    }

    if (filters.minSalary !== undefined || filters.maxSalary !== undefined) {
      const code = salaryRanges[0]?.currency?.code || "INR";
      const formatValue = (value: number | undefined) => value === undefined ? "Any" : new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: code,
        maximumFractionDigits: 0,
      }).format(value);
      tags.push({
        id: "salary",
        label: `${formatValue(filters.minSalary)} – ${formatValue(filters.maxSalary)}`,
        onRemove: () => setFilters((f) => ({ ...f, minSalary: undefined, maxSalary: undefined })),
      });
    }

    if (filters.citySlug && filters.citySlug !== "all") {
      const cityObj = cities.find(
        (c) => c.id === filters.cityId || c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === filters.citySlug
      );
      tags.push({
        id: "city",
        label: cityObj?.name || (filters.citySlug === "delhi-ncr" ? "Delhi NCR" : filters.citySlug.charAt(0).toUpperCase() + filters.citySlug.slice(1).replace(/-/g, " ")),
        onRemove: () =>
          setFilters((f) => ({ ...f, cityId: "", citySlug: "all" })),
      });
    }

    filters.selectedSkillIds.forEach((skillId) => {
      const skillObj = skills.find((s) => s.id === skillId);
      if (skillObj) {
        tags.push({
          id: `skill-${skillId}`,
          label: skillObj.name,
          onRemove: () =>
            setFilters((f) => ({
              ...f,
              selectedSkillIds: f.selectedSkillIds.filter((id) => id !== skillId),
            })),
        });
      }
    });

    return tags;
  }, [
    filters,
    jobRoles,
    roleCategories,
    cities,
    workModes,
    jobTypes,
    workShifts,
    experienceRanges,
    salaryRanges,
    skills,
  ]);

  return (
    <main className="relative flex min-h-dvh flex-col overflow-x-clip bg-background pt-6 transition-colors sm:pt-8">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl pb-0">
        {/* PAGE HERO / TITLE HEADER */}
        <div className="mt-6 mb-6 sm:mt-8 sm:mb-8 text-center">
          <h1 className="font-montserrat text-2xl sm:text-[2rem] font-semibold tracking-tight text-foreground">
            Your Next Job, One Swipe
          </h1>
        </div>

        {/* FULL-WIDTH PROFESSIONAL SEARCH SECTION OVER FILTERS & CARDS */}
        <div className="relative mb-7 rounded-[18px] border border-border/70 bg-card p-4 shadow-sm sm:mb-8 sm:p-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCurrentPage(1);
            }}
            className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center"
          >
            {/* 1. Keyword / Title / Skill Search Input */}
            <div className="relative flex-1 min-w-[220px]">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Job title, skills, company, or keywords..."
                value={filters.search}
                onChange={(e) => {
                  setFilters((f) => ({ ...f, search: e.target.value }));
                  setCurrentPage(1);
                }}
                className="h-11 w-full rounded-xl border border-border/80 bg-card pl-10 pr-9 text-xs text-foreground placeholder:text-muted-foreground/60 transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 sm:text-sm lg:h-12"
              />
              {filters.search && (
                <button
                  type="button"
                  onClick={() => setFilters((f) => ({ ...f, search: "" }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* 2. City / Location Select */}
            <div className="relative w-full lg:w-52">
              <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <select
                value={filters.citySlug || "all"}
                onChange={(e) => {
                  const val = e.target.value;
                  const cityObj = cities.find(
                    (c) => c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === val || c.id === val
                  );
                  setFilters((f) => ({
                    ...f,
                    citySlug: val,
                    cityId: cityObj?.id || (val === "all" ? "" : val),
                  }));
                  setCurrentPage(1);
                }}
                className="h-11 w-full appearance-none rounded-xl border border-border/80 bg-card pl-10 pr-8 text-xs font-medium text-foreground transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 sm:text-sm lg:h-12"
              >
                <option value="all">All Locations</option>
                {cities.map((city) => {
                  const slug = city.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                  return (
                    <option key={city.id} value={slug}>
                      {city.name}
                    </option>
                  );
                })}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>

            {/* 3. Experience Level Select */}
            <div className="relative w-full lg:w-52">
              <Briefcase className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <select
                value={filters.experienceId}
                onChange={(e) => {
                  setFilters((f) => ({ ...f, experienceId: e.target.value }));
                  setCurrentPage(1);
                }}
                className="h-11 w-full appearance-none rounded-xl border border-border/80 bg-card pl-10 pr-8 text-xs font-medium text-foreground transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 sm:text-sm lg:h-12"
              >
                <option value="">All Experience</option>
                {experienceRanges.map((experience) => (
                  <option key={experience.id} value={experience.id}>
                    {experience.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>

            {/* 4. Professional Search Button on Right */}
            <button
              type="submit"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 text-[0.84375rem] font-bold text-white shadow-sm transition-all hover:bg-brand-500 hover:shadow-md active:scale-98 lg:h-12"
            >
              <Search className="h-4 w-4" />
              <span>Search Jobs</span>
            </button>
          </form>

          {/* Quick Discovery Shortcut Pills (Apna style) */}
          <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                setFilters((f) => ({
                  ...f,
                  citySlug: f.citySlug === "remote" ? "all" : "remote",
                  cityId: "",
                }));
                setCurrentPage(1);
              }}
              className={cn(
                "rounded-lg border px-2.5 py-1 font-medium transition-colors cursor-pointer",
                filters.citySlug === "remote"
                  ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 font-semibold"
                  : "border-border/70 bg-card text-muted-foreground hover:border-brand-500/40 hover:text-foreground"
              )}
            >
              Work from Home
            </button>
            <button
              type="button"
              onClick={() => {
                const fresherRange = experienceRanges.find(
                  (e) => e.label.toLowerCase().includes("fresher") || Number(e.min_experience) === 0
                );
                const targetId = fresherRange ? fresherRange.id : "";
                if (!targetId) return;
                setFilters((f) => ({
                  ...f,
                  experienceId: f.experienceId === targetId ? "" : targetId,
                }));
                setCurrentPage(1);
              }}
              className={cn(
                "rounded-lg border px-2.5 py-1 font-medium transition-colors cursor-pointer",
                experienceRanges.some(
                  (e) =>
                    e.id === filters.experienceId &&
                    (e.label.toLowerCase().includes("fresher") || Number(e.min_experience) === 0)
                )
                  ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 font-semibold"
                  : "border-border/70 bg-card text-muted-foreground hover:border-brand-500/40 hover:text-foreground"
              )}
            >
              Freshers (0-1 yrs)
            </button>
            <button
              type="button"
              onClick={() => {
                setFilters((f) => {
                  const next = f.citySlug === "bangalore" ? "all" : "bangalore";
                  const match = cities.find(
                    (c) => c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === next
                  );
                  return {
                    ...f,
                    citySlug: next,
                    cityId: match?.id || "",
                  };
                });
                setCurrentPage(1);
              }}
              className={cn(
                "rounded-lg border px-2.5 py-1 font-medium transition-colors cursor-pointer",
                filters.citySlug === "bangalore"
                  ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 font-semibold"
                  : "border-border/70 bg-card text-muted-foreground hover:border-brand-500/40 hover:text-foreground"
              )}
            >
              Bangalore
            </button>
            <button
              type="button"
              onClick={() => {
                setFilters((f) => {
                  const next = f.citySlug === "lucknow" ? "all" : "lucknow";
                  const match = cities.find(
                    (c) => c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === next
                  );
                  return {
                    ...f,
                    citySlug: next,
                    cityId: match?.id || "",
                  };
                });
                setCurrentPage(1);
              }}
              className={cn(
                "rounded-lg border px-2.5 py-1 font-medium transition-colors cursor-pointer",
                filters.citySlug === "lucknow"
                  ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 font-semibold"
                  : "border-border/70 bg-card text-muted-foreground hover:border-brand-500/40 hover:text-foreground"
              )}
            >
              Lucknow
            </button>
            <button
              type="button"
              onClick={() => {
                setFilters((f) => {
                  const next = f.citySlug === "delhi-ncr" ? "all" : "delhi-ncr";
                  const match = cities.find(
                    (c) => c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === next
                  );
                  return {
                    ...f,
                    citySlug: next,
                    cityId: match?.id || "",
                  };
                });
                setCurrentPage(1);
              }}
              className={cn(
                "rounded-lg border px-2.5 py-1 font-medium transition-colors cursor-pointer",
                filters.citySlug === "delhi-ncr"
                  ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 font-semibold"
                  : "border-border/70 bg-card text-muted-foreground hover:border-brand-500/40 hover:text-foreground"
              )}
            >
              Delhi NCR
            </button>
            <button
              type="button"
              onClick={() => {
                setFilters((f) => {
                  const next = f.citySlug === "mumbai" ? "all" : "mumbai";
                  const match = cities.find(
                    (c) => c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === next
                  );
                  return {
                    ...f,
                    citySlug: next,
                    cityId: match?.id || "",
                  };
                });
                setCurrentPage(1);
              }}
              className={cn(
                "rounded-lg border px-2.5 py-1 font-medium transition-colors cursor-pointer",
                filters.citySlug === "mumbai"
                  ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 font-semibold"
                  : "border-border/70 bg-card text-muted-foreground hover:border-brand-500/40 hover:text-foreground"
              )}
            >
              Mumbai
            </button>
            <button
              type="button"
              onClick={() => {
                setFilters((f) => {
                  const next = f.citySlug === "pune" ? "all" : "pune";
                  const match = cities.find(
                    (c) => c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === next
                  );
                  return {
                    ...f,
                    citySlug: next,
                    cityId: match?.id || "",
                  };
                });
                setCurrentPage(1);
              }}
              className={cn(
                "rounded-lg border px-2.5 py-1 font-medium transition-colors cursor-pointer",
                filters.citySlug === "pune"
                  ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 font-semibold"
                  : "border-border/70 bg-card text-muted-foreground hover:border-brand-500/40 hover:text-foreground"
              )}
            >
              Pune
            </button>
            <button
              type="button"
              onClick={() => {
                setFilters((f) => {
                  const next = f.citySlug === "hyderabad" ? "all" : "hyderabad";
                  const match = cities.find(
                    (c) => c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === next
                  );
                  return {
                    ...f,
                    citySlug: next,
                    cityId: match?.id || "",
                  };
                });
                setCurrentPage(1);
              }}
              className={cn(
                "rounded-lg border px-2.5 py-1 font-medium transition-colors cursor-pointer",
                filters.citySlug === "hyderabad"
                  ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 font-semibold"
                  : "border-border/70 bg-card text-muted-foreground hover:border-brand-500/40 hover:text-foreground"
              )}
            >
              Hyderabad
            </button>
            <button
              type="button"
              onClick={() => {
                setFilters((f) => {
                  const next = f.citySlug === "noida" ? "all" : "noida";
                  const match = cities.find(
                    (c) => c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === next
                  );
                  return {
                    ...f,
                    citySlug: next,
                    cityId: match?.id || "",
                  };
                });
                setCurrentPage(1);
              }}
              className={cn(
                "rounded-lg border px-2.5 py-1 font-medium transition-colors cursor-pointer",
                filters.citySlug === "noida"
                  ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 font-semibold"
                  : "border-border/70 bg-card text-muted-foreground hover:border-brand-500/40 hover:text-foreground"
              )}
            >
              Noida
            </button>
            <button
              type="button"
              onClick={() => {
                setFilters((f) => {
                  const next = f.citySlug === "gurgaon" ? "all" : "gurgaon";
                  const match = cities.find(
                    (c) => c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === next
                  );
                  return {
                    ...f,
                    citySlug: next,
                    cityId: match?.id || "",
                  };
                });
                setCurrentPage(1);
              }}
              className={cn(
                "rounded-lg border px-2.5 py-1 font-medium transition-colors cursor-pointer",
                filters.citySlug === "gurgaon"
                  ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 font-semibold"
                  : "border-border/70 bg-card text-muted-foreground hover:border-brand-500/40 hover:text-foreground"
              )}
            >
              Gurgaon
            </button>
          </div>

          {/* Active Filter Tags */}
          {activeTags.length > 0 && (
            <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-border/60 pt-3">
              <span className="text-xs text-muted-foreground font-medium mr-1">
                Active filters:
              </span>
              {activeTags.map((tag) => (
                <span
                  key={tag.id}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand-500/20 bg-brand-50/80 dark:bg-brand-950/30 px-2.5 py-1 text-xs font-medium text-brand-700 dark:text-brand-300"
                >
                  <span>{tag.label}</span>
                  <button
                    type="button"
                    onClick={tag.onRemove}
                    className="rounded-full hover:bg-brand-200/50 dark:hover:bg-brand-800/50 p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}

              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors ml-auto cursor-pointer"
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* Featured Job Categories (6 from API) + Remote Work Mode */}
        {(roleCategories.length > 0 || workModes.length > 0) && (
          <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {roleCategories.slice(0, 6).map((cat) => {
              const lower = cat.name.toLowerCase();
              const Icon = lower.includes("ai") || lower.includes("machine")
                ? Sparkles
                : lower.includes("software") || lower.includes("engineer") || lower.includes("dev")
                  ? Code2
                  : lower.includes("analys") || lower.includes("business")
                    ? BarChart3
                    : lower.includes("design") || lower.includes("ui")
                      ? Palette
                      : lower.includes("product")
                        ? Layers
                        : lower.includes("sales")
                          ? TrendingUp
                          : Briefcase;
              const isActive = filters.categoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setFilters((f) => ({
                      ...f,
                      categoryId: f.categoryId === cat.id ? "" : cat.id,
                      roleId: "",
                      roleSlug: "",
                    }));
                    setCurrentPage(1);
                  }}
                  title={cat.name}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-xl border bg-card px-3 py-2.5 text-left transition-colors cursor-pointer",
                    isActive
                      ? "border-brand-500 bg-brand-50/50 dark:bg-brand-950/30"
                      : "border-border/80 hover:border-brand-500/40"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-slate-600 dark:text-slate-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="truncate text-xs font-semibold text-foreground">
                      {cat.name}
                    </span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                </button>
              );
            })}

            {(() => {
              const remoteMode = workModes.find(
                (w) => w.name.trim().toLowerCase() === "remote"
              );
              if (!remoteMode) return null;
              const isRemoteActive = filters.workModeId === remoteMode.id;
              return (
                <button
                  key={remoteMode.id}
                  type="button"
                  onClick={() => {
                    setFilters((f) => ({
                      ...f,
                      workModeId: f.workModeId === remoteMode.id ? "" : remoteMode.id,
                    }));
                    setCurrentPage(1);
                  }}
                  title={remoteMode.name}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-xl border bg-card px-3 py-2.5 text-left transition-colors cursor-pointer",
                    isRemoteActive
                      ? "border-brand-500 bg-brand-50/50 dark:bg-brand-950/30"
                      : "border-border/80 hover:border-brand-500/40"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-slate-600 dark:text-slate-300">
                      <Home className="h-4 w-4" />
                    </span>
                    <span className="truncate text-xs font-semibold text-foreground">
                      {remoteMode.name}
                    </span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                </button>
              );
            })()}
          </div>
        )}

        {/* Top Bar: Jobs Count + Sort + Mobile Filter Trigger */}
        <div className="mb-4 flex items-center justify-between px-1">
          <div className="flex items-center gap-3">
            <p className="text-[0.9375rem] font-medium text-[#475569] dark:text-slate-400">
              <strong className="font-bold text-slate-900 dark:text-white">
                {totalJobs}
              </strong>{" "}
              {totalJobs === 1 ? "job found" : "jobs found"}
            </p>
            {isLoading && (
              <span className="flex items-center gap-1.5 text-xs font-medium text-brand-600 dark:text-brand-400">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Updating jobs...</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {/* Sort / Ordering Dropdown */}
            <div className="relative flex items-center rounded-xl border border-border/80 bg-card px-3 h-9.5">
              <span className="text-xs text-muted-foreground mr-1.5 whitespace-nowrap">
                Sort by:
              </span>
              <select
                value={filters.ordering}
                onChange={(e) => {
                  setFilters((f) => ({ ...f, ordering: e.target.value }));
                  setCurrentPage(1);
                }}
                className="bg-transparent pr-4 text-xs font-semibold text-foreground focus:outline-none cursor-pointer"
              >
                <option value="-published_at">Newest First</option>
                <option value="published_at">Oldest First</option>
                <option value="-created_at">Recently Created</option>
                <option value="created_at">Oldest Created</option>
              </select>
            </div>

            {/* Mobile Filters Button Trigger */}
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(true)}
              className="lg:hidden inline-flex h-9.5 items-center gap-1.5 rounded-xl border border-border/80 bg-card px-3.5 text-xs font-semibold text-foreground shadow-2xs hover:bg-muted cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-brand-600" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Layout: Left Filters + Middle Jobs List */}
        <div className="grid grid-cols-12 gap-8 items-stretch">
          {/* LEFT SIDEBAR: FILTERS */}
          <div className="col-span-12 lg:col-span-4 xl:col-span-3">
            <JobFiltersSidebar
              filters={filters}
              onChange={(newFilters) => {
                setFilters(newFilters);
                setCurrentPage(1);
              }}
              onReset={handleResetFilters}
              totalJobsCount={totalJobs}
              isMobileDrawerOpen={isMobileDrawerOpen}
              onCloseMobileDrawer={() => setIsMobileDrawerOpen(false)}
              onLocationToggle={setIsLocationExpanded}
            />
          </div>

          {/* MIDDLE SCREEN: JOB LISTINGS */}
          <div ref={streamTopRef} className="col-span-12 lg:col-span-8 xl:col-span-9 flex flex-col gap-5">
            {isLoading ? (
              <div className="grid grid-cols-1 gap-4">
                <JobCardSkeleton count={pageSize} />
              </div>
            ) : jobs.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-4">
                  {jobs.map((job, idx) => (
                    <JobCard key={job.id} job={job} index={idx} />
                  ))}
                </div>

                {/* Enhanced Server-Side Pagination Controls */}
                {totalPages > 1 && (
                  <div className="mt-6 lg:mt-auto flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border/60 pt-6">
                    {/* Left status badge */}
                    <div className="text-xs text-muted-foreground font-medium order-2 sm:order-1">
                      Page <strong className="text-foreground">{currentPage}</strong> of{" "}
                      <strong className="text-foreground">{totalPages}</strong>{" "}
                      <span className="hidden md:inline">({totalJobs} total positions)</span>
                    </div>

                    {/* Pagination Buttons */}
                    <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 order-1 sm:order-2">
                      {/* First Page Button */}
                      <button
                        type="button"
                        disabled={currentPage === 1 || isLoading}
                        onClick={() => handlePageChange(1)}
                        aria-label="First page"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border/70 bg-card text-muted-foreground transition-all hover:border-brand-500/40 hover:text-foreground hover:bg-muted disabled:text-muted-foreground/40 disabled:border-border/50 disabled:cursor-not-allowed shadow-2xs cursor-pointer"
                      >
                        <ChevronsLeft className="h-4 w-4" />
                      </button>

                      {/* Previous Button */}
                      <button
                        type="button"
                        disabled={currentPage === 1 || isLoading}
                        onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                        aria-label="Previous page"
                        className="inline-flex h-9 items-center gap-1 rounded-xl border border-border/70 bg-card px-2.5 sm:px-3 text-xs font-medium text-foreground transition-all hover:border-brand-500/40 hover:bg-muted disabled:text-muted-foreground/40 disabled:border-border/50 disabled:cursor-not-allowed shadow-2xs cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span className="hidden sm:inline">Prev</span>
                      </button>

                      {/* Numbered Buttons */}
                      {Array.from({ length: totalPages }, (_, i) => i + 1)
                        .filter((p) => {
                          if (totalPages <= 7) return true;
                          if (p === 1 || p === totalPages) return true;
                          if (Math.abs(p - currentPage) <= 1) return true;
                          return false;
                        })
                        .map((p, idx, arr) => {
                          const showEllipsisBefore = idx > 0 && p - arr[idx - 1] > 1;
                          return (
                            <div key={p} className="flex items-center gap-1">
                              {showEllipsisBefore && (
                                <span className="px-1 text-xs text-muted-foreground font-mono">
                                  ...
                                </span>
                              )}
                              <button
                                type="button"
                                disabled={isLoading}
                                onClick={() => handlePageChange(p)}
                                aria-current={currentPage === p ? "page" : undefined}
                                className={cn(
                                  "h-9 min-w-[36px] px-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer",
                                  currentPage === p
                                    ? "bg-brand-600 text-white shadow-xs font-bold ring-2 ring-brand-500/20"
                                    : "border border-border/70 bg-card text-muted-foreground hover:text-foreground hover:border-brand-500/40 hover:bg-muted"
                                )}
                              >
                                {p}
                              </button>
                            </div>
                          );
                        })}

                      {/* Next Button */}
                      <button
                        type="button"
                        disabled={currentPage === totalPages || isLoading}
                        onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                        aria-label="Next page"
                        className="inline-flex h-9 items-center gap-1 rounded-xl border border-border/70 bg-card px-2.5 sm:px-3 text-xs font-medium text-foreground transition-all hover:border-brand-500/40 hover:bg-muted disabled:text-muted-foreground/40 disabled:border-border/50 disabled:cursor-not-allowed shadow-2xs cursor-pointer"
                      >
                        <span className="hidden sm:inline">Next</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>

                      {/* Last Page Button */}
                      <button
                        type="button"
                        disabled={currentPage === totalPages || isLoading}
                        onClick={() => handlePageChange(totalPages)}
                        aria-label="Last page"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border/70 bg-card text-muted-foreground transition-all hover:border-brand-500/40 hover:text-foreground hover:bg-muted disabled:text-muted-foreground/40 disabled:border-border/50 disabled:cursor-not-allowed shadow-2xs cursor-pointer"
                      >
                        <ChevronsRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              /* Authentic clean empty state without dummy jobs */
              <div className="rounded-3xl border border-dashed border-border/80 p-12 text-center bg-card/60">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                  <Briefcase className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-base font-bold text-foreground">
                  No matching jobs found
                </h3>
                <p className="mt-1 max-w-sm mx-auto text-xs sm:text-sm text-muted-foreground">
                  We couldn't find any job openings matching your current filter criteria. Try clearing or expanding your filters.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-5 inline-flex items-center rounded-xl bg-brand-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-500 transition-colors shadow-sm cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            )}

          </div>
        </div>

        {/* Interactive Swipe Playground Section */}
        <SwipePlayground />
      </div>

      {/* Full-Width Programmatic SEO Career Hubs */}
      <JobSeoLinks currentRoleSlug={roleSlug} currentCitySlug={citySlug} />

      {/* Footer */}
      <Footer />
    </main>
  );
}
