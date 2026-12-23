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
import type { JobSearchParams } from "@/types/jobs";
import { JobCard } from "./job-card";
import { JobCardSkeleton } from "./job-card-skeleton";
import { JobFiltersSidebar, JobFilterValues } from "./job-filters-sidebar";
import { JobSeoLinks } from "./job-seo-links";
import { useMasterdataStore } from "@/store/masterdata-store";
import { POPULAR_CITIES } from "@/config/jobs-taxonomy";
import { EXPERIENCE_FILTERS } from "@/config/experience-ranges";
import { cn } from "@/lib/utils";
import { Footer, InteractiveDots } from "@/components/shared";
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
  initialCategoryId?: string;
}

const DEFAULT_REMOTE_WORK_MODE_ID = "bf5f80ba-b651-47c0-be52-9978569789d7";

function isRemoteWorkMode(id: string, name = "") {
  const normalizedId = id.toLowerCase();
  const value = `${id} ${name}`.toLowerCase().replace(/[_-]+/g, " ");
  return (
    normalizedId === DEFAULT_REMOTE_WORK_MODE_ID ||
    value.includes("remote") ||
    value.includes("wfh") ||
    value.includes("work from home")
  );
}

function selectedIds(value: string) {
  return value.split(",").filter(Boolean);
}

function removeSelectedId(value: string, id: string) {
  return selectedIds(value).filter((selectedId) => selectedId !== id).join(",");
}

function toNonNegativeNumber(value: string) {
  const parsed = Number(value);
  return value && Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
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
  initialCategoryId = "",
}: JobsContentProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>("All Questions");
  const [showMoreFilters, setShowMoreFilters] = useState(false);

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
    salaryRanges,
  } = useMasterdataStore();

  // Stable refs so executeSearch doesn't recreate when masterdata loads
  const salaryRangesRef = useRef(salaryRanges);
  useEffect(() => { salaryRangesRef.current = salaryRanges; }, [salaryRanges]);

  useEffect(() => {
    loadMasterdata();
  }, [loadMasterdata]);

  // Server-side paginated jobs state
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [totalJobs, setTotalJobs] = useState<number>(initialTotalJobs);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 10;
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
    categoryIds: initialCategoryId,
    workModeId: workModeSlug || "",
    jobTypeId: jobTypeSlug || "",
    workShiftId: workShiftSlug || "",
    experienceId: experienceSlug || "",
    experienceMinYears: "",
    experienceMaxYears: "",
    salaryRangeId: "",
    salaryPeriod: "yearly",
    minSalary: "",
    maxSalary: "",
    cityId: "",
    citySlug: citySlug || "all",
    ordering: "-published_at",
  });

  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortDropdownRef = useRef<HTMLDivElement>(null);
  const [isExperienceOpen, setIsExperienceOpen] = useState(false);
  const experienceDropdownRef = useRef<HTMLDivElement>(null);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const locationDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isSortOpen && !isExperienceOpen && !isLocationOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
      if (
        experienceDropdownRef.current &&
        !experienceDropdownRef.current.contains(event.target as Node)
      ) {
        setIsExperienceOpen(false);
      }
      if (
        locationDropdownRef.current &&
        !locationDropdownRef.current.contains(event.target as Node)
      ) {
        setIsLocationOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSortOpen(false);
        setIsExperienceOpen(false);
        setIsLocationOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isSortOpen, isExperienceOpen, isLocationOpen]);

  const experienceOptions = [
    { value: "", label: "All Experience" },
    ...EXPERIENCE_FILTERS.map((exp) => ({ value: exp.id, label: exp.label })),
    ...(filters.experienceId &&
      !EXPERIENCE_FILTERS.some((exp) => exp.id === filters.experienceId) &&
      !["exp-0-1", "exp-1-3", "exp-3-5", "exp-5+"].includes(filters.experienceId)
      ? [{ value: filters.experienceId, label: filters.experienceId.replace(/[-_]/g, " ") }]
      : []),
  ];
  const activeExperienceLabel =
    experienceOptions.find((opt) => opt.value === filters.experienceId)?.label || "All Experience";

  const sortOptions = [
    { value: "-published_at", label: "Newest First" },
    { value: "published_at", label: "Oldest First" },
    { value: "-salary_min", label: "Highest Salary" },
    { value: "salary_min", label: "Lowest Salary" },
  ];
  const activeSortLabel =
    sortOptions.find((opt) => opt.value === filters.ordering)?.label || "Newest First";

  const remoteWorkModeId =
    workModes.find((mode) => isRemoteWorkMode(mode.id, mode.name))?.id ||
    DEFAULT_REMOTE_WORK_MODE_ID;
  const selectedCitySlugs =
    filters.citySlug && filters.citySlug !== "all"
      ? filters.citySlug.split(",").filter(Boolean)
      : [];
  const locationOptions =
    cities.length > 0
      ? cities.map((city) => ({
        slug: city.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name: city.name,
      }))
      : POPULAR_CITIES;
  const selectedLocationLabel = selectedCitySlugs
    .map(
      (slug) =>
        locationOptions.find((city) => city.slug === slug)?.name ||
        (slug === "delhi-ncr"
          ? "Delhi NCR"
          : slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, " "))
    )
    .join(", ");
  const showSelectedLocationOption =
    selectedCitySlugs.length > 1 ||
    (selectedCitySlugs.length === 1 &&
      !locationOptions.some((city) => city.slug === selectedCitySlugs[0]));

  const prevPropsRef = useRef({ roleSlug, citySlug, experienceSlug, workModeSlug, jobTypeSlug, workShiftSlug, initialSearch, initialCategoryId });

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
      prev.initialSearch !== initialSearch ||
      prev.initialCategoryId !== initialCategoryId
    ) {
      prevPropsRef.current = { roleSlug, citySlug, experienceSlug, workModeSlug, jobTypeSlug, workShiftSlug, initialSearch, initialCategoryId };
      setFilters((f) => ({
        ...f,
        citySlug: citySlug || "all",
        roleSlug: roleSlug || "",
        categoryIds: initialCategoryId,
        experienceId: experienceSlug || "",
        workModeId: workModeSlug || "",
        jobTypeId: jobTypeSlug || "",
        workShiftId: workShiftSlug || "",
        search: initialSearch || "",
      }));
      setCurrentPage(1);
    }
  }, [citySlug, roleSlug, experienceSlug, workModeSlug, jobTypeSlug, workShiftSlug, initialSearch, initialCategoryId]);

  // Synchronize slug-based filters with masterdata store once loaded
  useEffect(() => {
    if (!workModeSlug && !jobTypeSlug && !workShiftSlug && !experienceSlug) return;

    setFilters((prev) => {
      let updatedModeId = prev.workModeId;
      let updatedTypeId = prev.jobTypeId;
      let updatedShiftId = prev.workShiftId;
      let updatedExpId = prev.experienceId;

      if (experienceSlug) {
        const direct = EXPERIENCE_FILTERS.find((x) => x.id === experienceSlug);
        if (direct) {
          updatedExpId = direct.id;
        } else if (experienceSlug === "freshers" || experienceSlug.includes("fresher")) {
          const e = EXPERIENCE_FILTERS.find((x) => x.id === "freshers");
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
  }, [workModeSlug, jobTypeSlug, workShiftSlug, experienceSlug, workModes, jobTypes, workShifts]);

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
        const salObj = activeFilters.salaryRangeId
          ? salaryRangesRef.current.find((s) => s.id === activeFilters.salaryRangeId)
          : undefined;

        let resolvedMinSalary =
          salObj?.min_salary != null && Number(salObj.min_salary) > 0
            ? Math.round(Number(salObj.min_salary))
            : undefined;
        let resolvedMaxSalary =
          salObj?.max_salary != null && Number(salObj.max_salary) > 0
            ? Math.round(Number(salObj.max_salary))
            : undefined;

        // Fallback for default UI IDs if masterdata is still syncing
        if (activeFilters.salaryRangeId && resolvedMinSalary === undefined && resolvedMaxSalary === undefined) {
          if (activeFilters.salaryRangeId === "sal-1") resolvedMaxSalary = 25000;
          else if (activeFilters.salaryRangeId === "sal-2") { resolvedMinSalary = 25000; resolvedMaxSalary = 50000; }
          else if (activeFilters.salaryRangeId === "sal-3") { resolvedMinSalary = 50000; resolvedMaxSalary = 100000; }
          else if (activeFilters.salaryRangeId === "sal-4") { resolvedMinSalary = 100000; }
        }

        if (activeFilters.minSalary) {
          const parsedMin = Number(activeFilters.minSalary);
          if (!Number.isNaN(parsedMin) && parsedMin >= 0) resolvedMinSalary = parsedMin;
        }
        if (activeFilters.maxSalary) {
          const parsedMax = Number(activeFilters.maxSalary);
          if (!Number.isNaN(parsedMax) && parsedMax >= 0) resolvedMaxSalary = parsedMax;
        }

        const res = await getJobs({
          roleSlug: activeFilters.roleSlug,
          roleId: activeFilters.roleId,
          categoryId: activeFilters.categoryIds,
          citySlug: activeFilters.citySlug,
          cityId: activeFilters.cityId,
          experienceSlug: activeFilters.experienceId,
          experienceMinYears: toNonNegativeNumber(activeFilters.experienceMinYears),
          experienceMaxYears: toNonNegativeNumber(activeFilters.experienceMaxYears),
          salaryRangeId: activeFilters.salaryRangeId,
          minSalary: resolvedMinSalary,
          maxSalary: resolvedMaxSalary,
          jobTypeId: activeFilters.jobTypeId,
          workModeId: activeFilters.workModeId,
          workShiftId: activeFilters.workShiftId,
          salaryPeriod: activeFilters.salaryPeriod,
          search: activeFilters.search,
          ordering: activeFilters.ordering as JobSearchParams["ordering"],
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
    JSON.stringify({ page: 1, search: initialSearch || "", roleSlug, roleId: "", categoryIds: initialCategoryId, citySlug: citySlug || "all", cityId: "", experienceSlug: experienceSlug || "", experienceMinYears: "", experienceMaxYears: "", workModeSlug: workModeSlug || "", jobTypeSlug: jobTypeSlug || "", workShiftSlug: workShiftSlug || "", minSalary: "", maxSalary: "", salaryPeriod: "yearly", ordering: "-published_at" })
  );

  // Trigger server-side fetch on page or filter changes (debounced for search text)
  useEffect(() => {
    const currentKey = JSON.stringify({
      page: currentPage,
      search: filters.search,
      roleSlug: filters.roleSlug,
      roleId: filters.roleId,
      categoryIds: filters.categoryIds,
      citySlug: filters.citySlug,
      cityId: filters.cityId,
      experienceSlug: filters.experienceId,
      experienceMinYears: filters.experienceMinYears,
      experienceMaxYears: filters.experienceMaxYears,
      workModeSlug: filters.workModeId,
      jobTypeSlug: filters.jobTypeId,
      workShiftSlug: filters.workShiftId,
      minSalary: filters.minSalary || "",
      maxSalary: filters.maxSalary || "",
      salaryPeriod: filters.salaryPeriod,
      ordering: filters.ordering,
    });

    // Restore initial server-rendered jobs if state returns to the initial snapshot
    if (currentKey === initialStateKey.current) {
      setJobs(initialJobs);
      setTotalJobs(initialTotalJobs);
      setTotalPages(Math.max(1, Math.ceil(initialTotalJobs / pageSize)));
      return;
    }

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
      categoryIds: "",
      workModeId: "",
      jobTypeId: "",
      workShiftId: "",
      experienceId: "",
      experienceMinYears: "",
      experienceMaxYears: "",
      salaryRangeId: "",
      salaryPeriod: "yearly",
      minSalary: "",
      maxSalary: "",
      cityId: "",
      citySlug: "all",
      ordering: "-published_at",
    });
    setCurrentPage(1);
  };

  // Active filter label tags for quick dismissal
  const activeTags = useMemo(() => {
    const tags: { id: string; label: string; onRemove: () => void }[] = [];

    if (filters.search) {
      tags.push({
        id: "search",
        label: `"${filters.search}"`,
        onRemove: () => setFilters((f) => ({ ...f, search: "" })),
      });
    }

    selectedIds(filters.roleId).forEach((id) => {
      const role = jobRoles.find((item) => item.id === id);
      tags.push({ id: `role-${id}`, label: role?.name || id, onRemove: () => setFilters((f) => ({ ...f, roleId: removeSelectedId(f.roleId, id) })) });
    });
    if (filters.roleSlug && !filters.roleId) {
      tags.push({ id: "role-slug", label: filters.roleSlug.replace(/-/g, " "), onRemove: () => setFilters((f) => ({ ...f, roleSlug: "" })) });
    }
    selectedIds(filters.categoryIds).forEach((id) => {
      const category = roleCategories.find((item) => item.id === id);
      tags.push({ id: `category-${id}`, label: category?.name || id, onRemove: () => setFilters((f) => ({ ...f, categoryIds: removeSelectedId(f.categoryIds, id) })) });
    });
    selectedIds(filters.workModeId).forEach((id) => {
      const mode = workModes.find((item) => item.id === id);
      const label = isRemoteWorkMode(id, mode?.name) ? "Remote" : mode?.name || id;
      tags.push({ id: `mode-${id}`, label, onRemove: () => setFilters((f) => ({ ...f, workModeId: removeSelectedId(f.workModeId, id) })) });
    });
    selectedIds(filters.jobTypeId).forEach((id) => {
      const type = jobTypes.find((item) => item.id === id);
      tags.push({ id: `type-${id}`, label: type?.name || id, onRemove: () => setFilters((f) => ({ ...f, jobTypeId: removeSelectedId(f.jobTypeId, id) })) });
    });
    selectedIds(filters.workShiftId).forEach((id) => {
      const shift = workShifts.find((item) => item.id === id);
      tags.push({ id: `shift-${id}`, label: shift?.name || id, onRemove: () => setFilters((f) => ({ ...f, workShiftId: removeSelectedId(f.workShiftId, id) })) });
    });

    if (filters.experienceId && !filters.experienceMinYears && !filters.experienceMaxYears) {
      const expLabels = selectedIds(filters.experienceId).map(
        (id) => EXPERIENCE_FILTERS.find((e) => e.id === id)?.label || id
      );
      tags.push({
        id: "exp",
        label: expLabels.join(", "),
        onRemove: () => setFilters((f) => ({ ...f, experienceId: "", experienceMinYears: "", experienceMaxYears: "" })),
      });
    }
    if (filters.experienceMinYears || filters.experienceMaxYears) {
      const min = filters.experienceMinYears ? `${filters.experienceMinYears}+ yrs` : "Any";
      const max = filters.experienceMaxYears ? `Up to ${filters.experienceMaxYears} yrs` : "Any";
      tags.push({ id: "experience-range", label: `${min} · ${max}`, onRemove: () => setFilters((f) => ({ ...f, experienceId: "", experienceMinYears: "", experienceMaxYears: "" })) });
    }
    if (filters.salaryRangeId || filters.minSalary || filters.maxSalary) {
      const fallbackLabels: Record<string, string> = {
        "sal-1": "Up to ₹25,000 / mo",
        "sal-2": "₹25,000 - ₹50,000 / mo",
        "sal-3": "₹50,000 - ₹1,00,000 / mo",
        "sal-4": "₹1,00,000+ / mo",
      };
      const salLabels = selectedIds(filters.salaryRangeId).map((id) => {
        const salObj = salaryRanges.find((s) => s.id === id || s.label === id);
        return salObj?.label || fallbackLabels[id] || id;
      });
      const salaryBounds = [
        filters.minSalary
          ? filters.salaryPeriod === "yearly"
            ? `₹${filters.minSalary} LPA`
            : `₹${Number(filters.minSalary).toLocaleString("en-IN")} / mo`
          : "",
        filters.maxSalary
          ? filters.salaryPeriod === "yearly"
            ? `₹${filters.maxSalary} LPA`
            : `₹${Number(filters.maxSalary).toLocaleString("en-IN")} / mo`
          : "",
      ].filter(Boolean);
      tags.push({
        id: "salary",
        label: `${filters.salaryPeriod === "yearly" ? "Annual: " : "Monthly: "}${
          salLabels.length > 0
            ? salLabels.join(", ")
            : salaryBounds.length === 2
              ? `${salaryBounds[0]} – ${salaryBounds[1]}`
              : salaryBounds[0]
                ? `From ${salaryBounds[0]}`
                : `Up to ${salaryBounds[1]}`}`,
        onRemove: () =>
          setFilters((f) => ({ ...f, salaryRangeId: "", minSalary: "", maxSalary: "" })),
      });
    }

    selectedIds(filters.citySlug === "all" ? "" : filters.citySlug).forEach((slug, index) => {
      const cityId = selectedIds(filters.cityId)[index] || "";
      const city = cities.find((candidate) => candidate.id === cityId || candidate.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === slug);
      const label = city?.name || (slug === "delhi-ncr" ? "Delhi NCR" : slug.replace(/-/g, " "));
      tags.push({ id: `city-${slug}`, label, onRemove: () => setFilters((f) => ({ ...f, cityId: cityId ? removeSelectedId(f.cityId, cityId) : f.cityId, citySlug: removeSelectedId(f.citySlug === "all" ? "" : f.citySlug, slug) || "all" })) });
    });

    return tags;
  }, [
    filters,
    jobs,
    jobRoles,
    roleCategories,
    cities,
    workModes,
    jobTypes,
    workShifts,
    salaryRanges,
  ]);

  return (
    <main className="relative flex min-h-dvh flex-col overflow-x-clip bg-background font-montserrat dark:bg-background pt-6 sm:pt-8 transition-colors">
      {/* Unified interactive dot canvas matching homescreen page */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <InteractiveDots />
      </div>

      {/* Subtle ambient lighting consistent with site design */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-[10%] h-96 w-152 -translate-x-1/2 rounded-full bg-brand-400/10 blur-[130px]" />
        <div className="absolute right-[-8%] top-[30%] h-80 w-[24rem] rounded-full bg-sky-300/10 blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl pb-0">
        {/* PAGE HERO / TITLE HEADER */}
        <div className="mt-6 mb-6 sm:mt-8 sm:mb-8 text-center">
          <h1 className="font-montserrat text-3xl sm:text-heading font-semibold tracking-tight text-foreground">
            <span className="text-gradient-n">Swipe</span>{" "} Right On Your Next Job
          </h1>
          <p className="mt-2.5 text-lg font-medium text-muted-foreground">
            Search jobs here. Get the Hirance app to see your match score and swipe to apply
          </p>
        </div>

        {/* FULL-WIDTH PROFESSIONAL SEARCH SECTION OVER FILTERS & CARDS */}
        <div className="relative z-20 mb-8 rounded-2xl border border-border/70 bg-card dark:bg-card/40 p-4 sm:p-5 backdrop-blur-xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCurrentPage(1);
            }}
            className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5"
          >
            {/* 1. Keyword / Title / Skill Search Input */}
            <div className="relative flex-1 min-w-55">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Job title, skills, company, or keywords..."
                value={filters.search}
                onChange={(e) => {
                  setFilters((f) => ({ ...f, search: e.target.value }));
                  setCurrentPage(1);
                }}
                className="h-11 sm:h-12 w-full rounded-xl border border-border/80 bg-card pl-10 pr-9 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all"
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
            <div ref={locationDropdownRef} className="relative w-full md:w-56 lg:w-64">
              {(() => {
                const locationOptions = [
                  { value: "all", label: "All Locations" },
                  ...(cities && cities.length > 0
                    ? cities.map((c) => ({
                      value: c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                      label: c.name,
                      key: c.id,
                    }))
                    : POPULAR_CITIES.map((c) => ({
                      value: c.slug,
                      label: c.name,
                      key: c.slug,
                    }))),
                  ...(showSelectedLocationOption
                    ? [
                      {
                        value: filters.citySlug,
                        label: selectedLocationLabel,
                        key: `selected-${filters.citySlug}`,
                      },
                    ]
                    : []),
                ];
                const currentCityValue = filters.citySlug || "all";
                const activeLocationLabel =
                  locationOptions.find((opt) => opt.value === currentCityValue)?.label ||
                  "All Locations";

                return (
                  <>
                    <button
                      type="button"
                      onClick={() => setIsLocationOpen((prev) => !prev)}
                      aria-haspopup="listbox"
                      aria-expanded={isLocationOpen}
                      className="flex h-11 sm:h-12 w-full items-center justify-between rounded-xl border border-border/80 bg-card pl-3.5 pr-3 text-xs sm:text-sm font-medium text-foreground focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all cursor-pointer"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
                        <span className="truncate">{activeLocationLabel}</span>
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
                          isLocationOpen && "rotate-180"
                        )}
                      />
                    </button>

                    {isLocationOpen && (
                      <div
                        role="listbox"
                        aria-label="Filter by location"
                        className="absolute left-0 top-full z-30 mt-1.5 w-full overflow-hidden rounded-2xl border border-border/80 bg-card shadow-lg"
                      >
                        <div
                          data-lenis-prevent
                          className="max-h-72 overflow-y-auto overscroll-contain p-1.5"
                        >
                          {locationOptions.map((option) => {
                            const isSelected = currentCityValue === option.value;
                            return (
                              <button
                                key={"key" in option ? option.key : option.value}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => {
                                  const val = option.value;
                                  const cityObj = cities.find(
                                    (c) =>
                                      c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === val ||
                                      c.id === val
                                  );
                                  setFilters((f) => ({
                                    ...f,
                                    citySlug: val,
                                    cityId: cityObj?.id || "",
                                  }));
                                  setCurrentPage(1);
                                  setIsLocationOpen(false);
                                }}
                                className={cn(
                                  "flex w-full items-center rounded-xl px-3 py-2 text-left text-xs sm:text-sm transition-colors cursor-pointer",
                                  isSelected
                                    ? "bg-muted font-semibold text-foreground"
                                    : "font-medium text-foreground/90 hover:bg-muted/60"
                                )}
                              >
                                {option.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>

            {/* 3. Experience Level Select */}
            <div ref={experienceDropdownRef} className="relative w-full md:w-48 lg:w-52">
              <button
                type="button"
                onClick={() => setIsExperienceOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={isExperienceOpen}
                className="flex h-11 sm:h-12 w-full items-center justify-between rounded-xl border border-border/80 bg-card pl-3.5 pr-3 text-xs sm:text-sm font-medium text-foreground focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all cursor-pointer"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Briefcase className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <span className="truncate">{activeExperienceLabel}</span>
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
                    isExperienceOpen && "rotate-180"
                  )}
                />
              </button>

              {isExperienceOpen && (
                <div
                  role="listbox"
                  aria-label="Filter by experience"
                  className="absolute left-0 top-full z-30 mt-1.5 w-full rounded-2xl border border-border/80 bg-card p-1.5 shadow-lg"
                >
                  {experienceOptions.map((option) => {
                    const isSelected = filters.experienceId === option.value;
                    return (
                      <button
                        key={option.value || "all"}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setFilters((f) => ({ ...f, experienceId: option.value }));
                          setCurrentPage(1);
                          setIsExperienceOpen(false);
                        }}
                        className={cn(
                          "flex w-full items-center rounded-xl px-3 py-2 text-left text-xs sm:text-sm transition-colors cursor-pointer",
                          isSelected
                            ? "bg-muted font-semibold text-foreground"
                            : "font-medium text-foreground/90 hover:bg-muted/60"
                        )}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 4. Professional Search Button on Right */}
            <button
              type="submit"
              className="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 sm:px-8 text-[0.84375rem] font-bold text-white shadow-sm transition-all hover:bg-brand-500 hover:shadow-md active:scale-98 cursor-pointer shrink-0"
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
                  workModeId: isRemoteWorkMode(
                    f.workModeId,
                    workModes.find((mode) => mode.id === f.workModeId)?.name
                  )
                    ? ""
                    : remoteWorkModeId,
                }));
                setCurrentPage(1);
              }}
              className={cn(
                "rounded-lg border px-2.5 py-1 font-medium transition-colors cursor-pointer",
                isRemoteWorkMode(
                  filters.workModeId,
                  workModes.find((mode) => mode.id === filters.workModeId)?.name
                )
                  ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 font-semibold"
                  : "border-border/70 bg-card text-muted-foreground hover:border-brand-500/40 hover:text-foreground"
              )}
            >
              Remote (WFH)
            </button>
            <button
              type="button"
              onClick={() => {
                const targetId = "freshers";
                if (!targetId) return;
                setFilters((f) => ({
                  ...f,
                  experienceId: f.experienceId === targetId ? "" : targetId,
                }));
                setCurrentPage(1);
              }}
              className={cn(
                "rounded-lg border px-2.5 py-1 font-medium transition-colors cursor-pointer",
                filters.experienceId === "freshers"
                  ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 font-semibold"
                  : "border-border/70 bg-card text-muted-foreground hover:border-brand-500/40 hover:text-foreground"
              )}
            >
              Freshers
            </button>
            {[
              { label: "Bengaluru", slug: "bengaluru" },
              { label: "Lucknow", slug: "lucknow" },
              { label: "Delhi", slug: "delhi" },
              { label: "Mumbai", slug: "mumbai" },
              { label: "Pune", slug: "pune" },
              { label: "Hyderabad", slug: "hyderabad" },
              { label: "Noida", slug: "noida" },
              { label: "Gurugram", slug: "gurugram" },
            ].map(({ label, slug }) => {
              const selectedSlugs =
                filters.citySlug && filters.citySlug !== "all"
                  ? filters.citySlug.split(",").filter(Boolean)
                  : [];
              const isSelected = selectedSlugs.includes(slug);
              return (
                <button
                  key={slug}
                  type="button"
                  onClick={() => {
                    setFilters((f) => {
                      const current =
                        f.citySlug && f.citySlug !== "all"
                          ? f.citySlug.split(",").filter(Boolean)
                          : [];
                      const nextSlugs = current.includes(slug)
                        ? current.filter((s) => s !== slug)
                        : [...current, slug];
                      const nextCitySlug = nextSlugs.length > 0 ? nextSlugs.join(",") : "all";
                      const matchedIds = nextSlugs
                        .map((s) =>
                          cities.find(
                            (c) => c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === s
                          )?.id
                        )
                        .filter(Boolean);
                      return {
                        ...f,
                        citySlug: nextCitySlug,
                        cityId: matchedIds.length === 1 ? matchedIds[0]! : "",
                      };
                    });
                    setCurrentPage(1);
                  }}
                  className={cn(
                    "rounded-lg border px-2.5 py-1 font-medium transition-colors cursor-pointer",
                    isSelected
                      ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 font-semibold"
                      : "border-border/70 bg-card text-muted-foreground hover:border-brand-500/40 hover:text-foreground"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>

        </div>

        {/* Featured Job Categories (6 from API) + Remote Work Mode */}
        {(roleCategories.length > 0 || workModes.length > 0) && (
          <div className="mb-6 mx-auto grid w-full max-w-314.25 grid-cols-2 gap-2.5 rounded-[12px] pt-1 pr-1.75 pb-1 pl-2.25 sm:grid-cols-4 lg:flex lg:min-h-12 lg:items-center lg:justify-between lg:gap-2">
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
              const isActive = selectedIds(filters.categoryIds).includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setFilters((f) => ({
                      ...f,
                      categoryIds: isActive
                        ? removeSelectedId(f.categoryIds, cat.id)
                        : [...selectedIds(f.categoryIds), cat.id].join(","),
                    }));
                    setCurrentPage(1);
                  }}
                  title={cat.name}
                  style={
                    isActive
                      ? {
                        backgroundImage:
                          "linear-gradient(var(--card), var(--card)), linear-gradient(90deg, #205DDA 0%, #227D93 50%, #249756 100%)",
                        backgroundOrigin: "border-box",
                        backgroundClip: "padding-box, border-box",
                      }
                      : undefined
                  }
                  className={cn(
                    "flex h-13.5 w-full items-center justify-between gap-2 rounded-xl border-[1.5px] px-2.5 py-1.5 text-left transition-all cursor-pointer hover:shadow-xs lg:flex-1 lg:min-w-0",
                    isActive
                      ? "border-transparent text-foreground font-semibold"
                      : "border-border bg-card text-foreground hover:border-brand-300"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                        isActive
                          ? "bg-[linear-gradient(135deg,#104BAC_0%,#1A9153_100%)] text-white"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="truncate text-xs font-semibold text-foreground">
                      {cat.name}
                    </span>
                  </div>
                </button>
              );
            })}

            {(() => {
              const remoteMode = workModes.find((w) => {
                const lower = w.name.trim().toLowerCase();
                return lower.includes("remote") || lower.includes("home") || lower.includes("wfh");
              });
              if (!remoteMode) return null;
              const isRemoteActive = selectedIds(filters.workModeId).includes(remoteMode.id);
              return (
                <button
                  key={remoteMode.id}
                  type="button"
                  onClick={() => {
                    setFilters((f) => ({
                      ...f,
                      workModeId: selectedIds(f.workModeId).includes(remoteMode.id)
                        ? removeSelectedId(f.workModeId, remoteMode.id)
                        : [...selectedIds(f.workModeId), remoteMode.id].join(","),
                    }));
                    setCurrentPage(1);
                  }}
                  title={remoteMode.name}
                  style={
                    isRemoteActive
                      ? {
                        backgroundImage:
                          "linear-gradient(var(--card), var(--card)), linear-gradient(90deg, #205DDA 0%, #227D93 50%, #249756 100%)",
                        backgroundOrigin: "border-box",
                        backgroundClip: "padding-box, border-box",
                      }
                      : undefined
                  }
                  className={cn(
                    "flex h-13.5 w-full items-center justify-between gap-2 rounded-xl border-[1.5px] px-2.5 py-1.5 text-left transition-all cursor-pointer hover:shadow-xs lg:flex-1 lg:min-w-0",
                    isRemoteActive
                      ? "border-transparent text-foreground font-semibold"
                      : "border-border bg-card text-foreground hover:border-brand-300"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                        isRemoteActive
                          ? "bg-[linear-gradient(135deg,#104BAC_0%,#1A9153_100%)] text-white"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      <Home className="h-4 w-4" />
                    </span>
                    <span
                      className={cn(
                        "truncate text-xs font-semibold",
                        isRemoteActive ? "text-brand-700 dark:text-brand-300" : "text-foreground"
                      )}
                    >
                      Remote
                    </span>
                  </div>
                </button>
              );
            })()}
          </div>
        )}

        {/* Top Bar: Jobs Count + Sort + Mobile Filter Trigger */}
        <div className="mb-2 flex flex-col-reverse items-start gap-4 sm:mb-4 sm:flex-row sm:items-center sm:justify-between px-1">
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
            <div ref={sortDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setIsSortOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={isSortOpen}
                className="flex h-9.5 items-center gap-1.5 rounded-xl border border-border/80 bg-card px-3 text-xs transition-colors hover:border-border cursor-pointer"
              >
                <span className="text-muted-foreground whitespace-nowrap">Sort by:</span>
                <span className="font-semibold text-foreground whitespace-nowrap">
                  {activeSortLabel}
                </span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 text-muted-foreground transition-transform",
                    isSortOpen && "rotate-180"
                  )}
                />
              </button>

              {isSortOpen && (
                <div
                  role="listbox"
                  aria-label="Sort jobs by"
                  className="absolute right-0 top-full z-30 mt-1.5 w-48 rounded-2xl border border-border/80 bg-card p-1.5 shadow-lg"
                >
                  {sortOptions.map((option) => {
                    const isSelected = filters.ordering === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setFilters((f) => ({ ...f, ordering: option.value }));
                          setCurrentPage(1);
                          setIsSortOpen(false);
                        }}
                        className={cn(
                          "flex w-full items-center rounded-xl px-3 py-2 text-left text-xs transition-colors cursor-pointer",
                          isSelected
                            ? "bg-muted font-semibold text-foreground"
                            : "font-medium text-foreground/90 hover:bg-muted/60"
                        )}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Mobile Filters Button Trigger */}
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(true)}
              className="lg:hidden inline-flex h-9.5 items-center gap-1.5 rounded-xl border border-border/80 bg-card px-3.5 text-xs font-semibold text-foreground shadow-2xs hover:bg-muted cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-success-700" />
              <span>Filters</span>
              {activeTags.length > 0 && (
                <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-foreground/70">
                  <span>[</span>
                  <span className="font-mono font-black text-foreground/80 blur-sm">{activeTags.length}</span>
                  <span>]</span>
                </span>
              )}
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
            {activeTags.length > 0 && (
              <div role="group" aria-label="Active filters" className="flex flex-wrap items-center gap-2">
                {activeTags.slice(0, 4).map((tag) => (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={tag.onRemove}
                    aria-label={`Remove ${tag.label} filter`}
                    className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-800 transition-colors hover:border-brand-300 hover:bg-brand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-brand-800 dark:bg-brand-950/40 dark:text-brand-200 dark:hover:bg-brand-900/50"
                  >
                    <span className="truncate">{tag.label}</span>
                    <X aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  </button>
                ))}

                {activeTags.length > 4 && (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowMoreFilters((isOpen) => !isOpen)}
                      aria-expanded={showMoreFilters}
                      aria-controls="more-active-filters"
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-brand-300 bg-brand-50 px-3 text-xs font-semibold text-brand-800 transition-colors hover:bg-brand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-brand-700 dark:bg-brand-950/40 dark:text-brand-200 dark:hover:bg-brand-900/50"
                    >
                      +{activeTags.length - 4} more
                      <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", showMoreFilters && "rotate-180")} />
                    </button>

                    {showMoreFilters && (
                      <div
                        id="more-active-filters"
                        role="group"
                        aria-label="More active filters"
                        className="absolute left-0 top-full z-20 mt-2 flex min-w-64 max-w-[min(24rem,calc(100vw-2rem))] flex-wrap gap-2 rounded-xl border border-border bg-card p-3 shadow-lg"
                      >
                        {activeTags.slice(4).map((tag) => (
                          <button
                            key={tag.id}
                            type="button"
                            onClick={() => {
                              tag.onRemove();
                              if (activeTags.length <= 5) setShowMoreFilters(false);
                            }}
                            aria-label={`Remove ${tag.label} filter`}
                            className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-800 transition-colors hover:border-brand-300 hover:bg-brand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-brand-800 dark:bg-brand-950/40 dark:text-brand-200 dark:hover:bg-brand-900/50"
                          >
                            <span className="truncate">{tag.label}</span>
                            <X aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {isLoading ? (
              <div className="grid grid-cols-1 gap-4">
                <JobCardSkeleton count={pageSize} />
              </div>
            ) : jobs.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-4">
                  {[...jobs]
                    .sort((a, b) => {
                      if (filters.search?.trim()) return 0;
                      if (filters.ordering === "-salary_min") {
                        const aHas = a.salaryMin != null && a.salaryMin > 0;
                        const bHas = b.salaryMin != null && b.salaryMin > 0;
                        if (aHas && !bHas) return -1;
                        if (!aHas && bHas) return 1;
                        if (!aHas && !bHas) return 0;
                        return (b.salaryMin ?? 0) - (a.salaryMin ?? 0);
                      }
                      if (filters.ordering === "salary_min") {
                        const aHas = a.salaryMin != null && a.salaryMin > 0;
                        const bHas = b.salaryMin != null && b.salaryMin > 0;
                        if (aHas && !bHas) return -1;
                        if (!aHas && bHas) return 1;
                        if (!aHas && !bHas) return 0;
                        return (a.salaryMin ?? 0) - (b.salaryMin ?? 0);
                      }
                      const aDate = new Date(a.postedDate || 0).getTime();
                      const bDate = new Date(b.postedDate || 0).getTime();
                      if (filters.ordering === "published_at" || filters.ordering === "created_at") {
                        return aDate - bDate;
                      }
                      return bDate - aDate;
                    })
                    .map((job, idx) => (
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
                                  "h-9 min-w-9 px-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer",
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
              <div className="space-y-6">
                <div className="rounded-3xl border border-dashed border-border/80 p-5 text-center bg-card">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.5 6.5C8.5 5.096 8.5 4.393 8.837 3.889C8.98296 3.67053 9.17053 3.48296 9.389 3.337C9.893 3 10.596 3 12 3C13.404 3 14.107 3 14.611 3.337C14.8295 3.48296 15.017 3.67053 15.163 3.889C15.5 4.393 15.5 5.096 15.5 6.5M2 12.5H22M22 13.5V14C22 17.3 22 18.95 20.975 19.975C19.95 21 18.3 21 15 21H9C5.7 21 4.05 21 3.025 19.975C2 18.95 2 17.3 2 14V13.5C2 10.2 2 8.55 3.025 7.525C4.05 6.5 5.7 6.5 9 6.5H15C18.3 6.5 19.95 6.5 20.975 7.525C22 8.55 22 10.2 22 13.5Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" /><path d="M10 12.5V13.5C10 13.965 10 14.197 10.051 14.388C10.1192 14.6421 10.253 14.8739 10.4391 15.0599C10.6251 15.246 10.8569 15.3798 11.111 15.448C11.302 15.5 11.535 15.5 12 15.5C12.465 15.5 12.697 15.5 12.888 15.449C13.1421 15.3808 13.3739 15.247 13.5599 15.0609C13.746 14.8749 13.8798 14.6431 13.948 14.389C14 14.198 14 13.965 14 13.5V12.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" /></svg>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    No matching jobs found
                  </h3>
                  <p className="mt-1 max-w-md mx-auto text-xs sm:text-sm text-muted-foreground">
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

                {initialJobs.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-base font-semibold text-foreground">
                        Browse Similar Jobs
                      </h3>
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-500 dark:text-brand-400 cursor-pointer"
                      >
                        <span>View all</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="space-y-4">
                      {initialJobs.slice(0, 9).map((job) => (
                        <JobCard key={job.id} job={job} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>

        {/* Interactive Swipe Playground Section */}
        <SwipePlayground keepPadding={false} />
      </div>

      {/* Full-Width Programmatic SEO Career Hubs */}
      <JobSeoLinks currentRoleSlug={roleSlug} currentCitySlug={citySlug} />

      {/* Footer */}
      <Footer />
    </main>
  );
}
