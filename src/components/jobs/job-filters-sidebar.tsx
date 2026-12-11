"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import {
  Search,
  RotateCcw,
  Check,
  ChevronDown,
  X,
  SlidersHorizontal,
  Briefcase,
  Building2,
  Clock,
  Sun,
  IndianRupee,
  MapPin,
} from "lucide-react";
import { useMasterdataStore } from "@/store/masterdata-store";
import { cn } from "@/lib/utils";

export interface JobFilterValues {
  search: string;
  roleId: string;
  roleSlug: string;
  categoryId: string;
  workModeId: string;
  jobTypeId: string;
  workShiftId: string;
  experienceId: string;
  minSalary?: number;
  maxSalary?: number;
  cityId: string;
  citySlug: string;
  stateId: string;
  selectedSkillIds: string[];
  isFreeForCandidates?: boolean;
  ordering: string;
}

interface JobFiltersSidebarProps {
  filters: JobFilterValues;
  onChange: (newFilters: JobFilterValues) => void;
  onReset: () => void;
  totalJobsCount?: number;
  isMobileDrawerOpen?: boolean;
  onCloseMobileDrawer?: () => void;
  onLocationToggle?: (isExpanded: boolean) => void;
}

export function JobFiltersSidebar({
  filters,
  onChange,
  onReset,
  totalJobsCount,
  isMobileDrawerOpen,
  onCloseMobileDrawer,
  onLocationToggle,
}: JobFiltersSidebarProps) {
  const {
    jobRoles,
    roleCategories,
    workModes,
    jobTypes,
    workShifts,
    salaryRanges,
    experienceRanges,
    cities,
  } = useMasterdataStore();

  const [roleSearch, setRoleSearch] = useState("");
  const [citySearch, setCitySearch] = useState("");
  const [showAllRoles, setShowAllRoles] = useState(false);
  const [showAllCities, setShowAllCities] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [salaryDraftMin, setSalaryDraftMin] = useState<number | undefined>(filters.minSalary);
  const [salaryDraftMax, setSalaryDraftMax] = useState<number | undefined>(filters.maxSalary);

  // Accordion toggle states
  const [expandedSections, setExpandedSections] = useState({
    category: false,
    role: false,
    workMode: true,
    experience: true,
    jobType: false,
    workShift: false,
    salary: false,
    location: true,
  });

  const asideRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Isolate scrolling: scrolling over the filter sidebar only scrolls this section up & down, never the page/right section
  useEffect(() => {
    const asideEl = asideRef.current;
    if (!asideEl) return;

    let isHovered = false;

    const onMouseEnter = () => {
      isHovered = true;
    };
    const onMouseLeave = () => {
      isHovered = false;
    };

    const onGlobalWheel = (e: WheelEvent) => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const target = e.target as HTMLElement | null;
      const isOverAside = isHovered || (target ? asideEl.contains(target) : false);

      if (isOverAside) {
        // Stop the window/page and right-side job cards from scrolling completely
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();

        // Check if cursor is over an inner list with its own scroll (e.g. roles search or cities list)
        const nestedScrollable = target?.closest?.(
          ".max-h-56, .max-h-52"
        ) as HTMLElement | null;

        // Normalize delta for physical Windows mouse wheels (deltaMode 1 = lines) vs trackpads (deltaMode 0 = pixels)
        let delta = e.deltaY;
        if (e.deltaMode === 1) {
          delta *= 36;
        } else if (e.deltaMode === 2) {
          delta *= container.clientHeight;
        }

        if (delta === 0) return;

        let targetEl: HTMLElement = container;
        if (nestedScrollable && nestedScrollable.scrollHeight > nestedScrollable.clientHeight) {
          const canScrollNested =
            delta > 0
              ? nestedScrollable.scrollTop + nestedScrollable.clientHeight < nestedScrollable.scrollHeight - 1
              : nestedScrollable.scrollTop > 0;
          if (canScrollNested) {
            targetEl = nestedScrollable;
          }
        }

        targetEl.scrollBy({ top: delta, behavior: "auto" });
      }
    };

    asideEl.addEventListener("mouseenter", onMouseEnter);
    asideEl.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("wheel", onGlobalWheel, { passive: false, capture: true });

    return () => {
      asideEl.removeEventListener("mouseenter", onMouseEnter);
      asideEl.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("wheel", onGlobalWheel, { capture: true });
    };
  }, []);

  const toggleSection = (section: keyof typeof expandedSections) => {
    const nextState = !expandedSections[section];
    setExpandedSections((prev) => ({ ...prev, [section]: nextState }));
    if (section === "location" && onLocationToggle) {
      onLocationToggle(nextState);
    }
  };

  // 1. Job Roles list from /masterdata/job-roles/
  const availableRoles = useMemo(() => {
    const rawList = jobRoles.map((r) => ({
          id: r.id,
          name: r.name,
          slug: r.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        }));

    const seen = new Set<string>();
    return rawList.filter((r) => {
      if (!r.slug || seen.has(r.slug)) return false;
      seen.add(r.slug);
      return true;
    });
  }, [jobRoles]);

  const filteredRoles = useMemo(() => {
    let list = availableRoles;
    if (roleSearch.trim()) {
      const q = roleSearch.toLowerCase();
      list = list.filter((r) => r.name.toLowerCase().includes(q));
    }
    return showAllRoles ? list : list.slice(0, 4);
  }, [availableRoles, roleSearch, showAllRoles]);

  // Work mode, type, and shift values come from their masterdata endpoints.
  const availableWorkModes = useMemo(() => {
    return workModes.map((mode) => ({ ...mode, aliases: [mode.id, mode.name.toLowerCase()] }));
  }, [workModes]);

  const availableJobTypes = useMemo(() => {
    return jobTypes.map((type) => ({ ...type, aliases: [type.id, type.name.toLowerCase()] }));
  }, [jobTypes]);

  const availableWorkShifts = useMemo(() => {
    return workShifts.map((shift) => ({ ...shift, aliases: [shift.id, shift.name.toLowerCase()] }));
  }, [workShifts]);

  const salaryDomainMax = useMemo(
    () => Math.max(0, ...salaryRanges.flatMap((range) => [range.min_salary, range.max_salary]).map(Number).filter(Number.isFinite)),
    [salaryRanges]
  );
  const salarySliderMin = Math.min(salaryDraftMin ?? 0, salaryDomainMax);
  const salarySliderMax = Math.max(
    salarySliderMin,
    Math.min(salaryDraftMax ?? salaryDomainMax, salaryDomainMax)
  );
  const salaryMinPercent = salaryDomainMax > 0 ? (salarySliderMin / salaryDomainMax) * 100 : 0;
  const salaryMaxPercent = salaryDomainMax > 0 ? (salarySliderMax / salaryDomainMax) * 100 : 100;

  useEffect(() => {
    setSalaryDraftMin(filters.minSalary);
    setSalaryDraftMax(filters.maxSalary);
  }, [filters.minSalary, filters.maxSalary]);

  const formatSalaryValue = (value: number | undefined) => {
    if (value === undefined) return "Any";
    const currency = salaryRanges[0]?.currency;
    const code = currency?.code || "INR";
    try {
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: code,
        maximumFractionDigits: 0,
      }).format(value);
    } catch {
      return `${code} ${value.toLocaleString("en-IN")}`;
    }
  };

  // 6. Cities list from /masterdata/cities/
  const availableCities = useMemo(() => {
    const topPriority = ["bangalore", "bengaluru", "lucknow", "delhi-ncr", "delhi", "mumbai", "pune", "hyderabad", "noida", "gurgaon"];
    const sorted = [...cities].sort((a, b) => {
      const aSlug = a.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const bSlug = b.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const aIdx = topPriority.indexOf(aSlug);
      const bIdx = topPriority.indexOf(bSlug);
      if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
      if (aIdx !== -1) return -1;
      if (bIdx !== -1) return 1;
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return a.name.localeCompare(b.name);
    });
    const seen = new Set<string>();
    return sorted
      .filter((city) => {
        const key = city.name.toLowerCase().trim();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .map((city) => ({
        id: city.id,
        name: city.name,
        slug: city.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      }));
  }, [cities]);

  const filteredCities = useMemo(() => {
    let list = availableCities;
    if (citySearch.trim()) {
      const q = citySearch.toLowerCase();
      list = list.filter((c) => c.name.toLowerCase().includes(q));
    }
    return showAllCities ? list : list.slice(0, 4);
  }, [availableCities, citySearch, showAllCities]);

  // Count active filters
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.roleId || filters.roleSlug || filters.categoryId) count++;
    if (filters.workModeId) count++;
    if (filters.experienceId) count++;
    if (filters.jobTypeId) count++;
    if (filters.workShiftId) count++;
    if (filters.minSalary !== undefined || filters.maxSalary !== undefined) count++;
    if (filters.cityId || (filters.citySlug && filters.citySlug !== "all")) count++;
    return count;
  }, [filters]);

  const desktopHeader = (
    <div className="flex shrink-0 items-center justify-between bg-card px-5 py-3">
      <div className="flex items-center gap-2">
        <h2 className="text-sm font-semibold tracking-tight text-foreground">All Filters</h2>
        {activeFiltersCount > 0 && (
          <span className="flex h-5 min-w-5 px-1.5 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
            {activeFiltersCount}
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={onReset}
        className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
      >
        Clear all
      </button>
    </div>
  );

  const filterSections = (
    <div className="space-y-4">

      {/* 6. LOCATION / CITY SECTION */}
      <div className="pb-1">
        <button
          type="button"
          onClick={() => toggleSection("location")}
          aria-expanded={expandedSections.location}
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground hover:text-brand-600 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            Location
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform duration-200",
              expandedSections.location && "rotate-180"
            )}
          />
        </button>

        {expandedSections.location && (
          <div className="mt-3 space-y-2.5">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search city..."
                value={citySearch}
                onChange={(e) => setCitySearch(e.target.value)}
                className="h-8 w-full rounded-lg border border-border/80 bg-background pl-8 pr-3 text-xs text-[#475569] placeholder:text-muted-foreground/60 focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5 pr-1 max-h-52 overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:rgba(156,163,175,0.4)_transparent]">
              {filteredCities.map((city) => {
                const isChecked = filters.citySlug === city.slug || filters.cityId === city.id;
                return (
                  <label
                    key={city.id ? `${city.id}-${city.slug}` : city.slug}
                    className="flex items-center gap-2.5 cursor-pointer select-none group/opt py-1"
                  >
                    <div
                      className={cn(
                        "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all",
                        isChecked
                          ? "border-brand-600 bg-brand-600 text-white"
                          : "border-muted-foreground/40 group-hover/opt:border-brand-500"
                      )}
                    >
                      {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                    </div>
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={isChecked}
                      onChange={() =>
                        onChange({
                          ...filters,
                          cityId: isChecked ? "" : city.id,
                          citySlug: isChecked ? "all" : city.slug,
                        })
                      }
                    />
                    <span
                      className={cn(
                        "text-[0.8125rem] font-medium transition-colors",
                        isChecked
                          ? "font-bold text-brand-600 dark:text-brand-400"
                          : "text-filter-text group-hover/opt:text-foreground"
                      )}
                    >
                      {city.name}
                    </span>
                  </label>
                );
              })}
            </div>

            {availableCities.length > 4 && !citySearch && (
              <button
                type="button"
                onClick={() => setShowAllCities(!showAllCities)}
                className="text-[0.8125rem] font-semibold text-[#2563EB] hover:text-blue-700 pt-1 block cursor-pointer"
              >
                {showAllCities ? "Show less" : "View More"}
              </button>
            )}
          </div>
        )}
      </div>
      {/* 2. WORK MODE SECTION */}
      <div className="border-t border-b border-border/70 pt-4 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("workMode")}
          aria-expanded={expandedSections.workMode}
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground hover:text-brand-600 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            Work Mode
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform duration-200",
              expandedSections.workMode && "rotate-180"
            )}
          />
        </button>

        {expandedSections.workMode && (
          <div className="mt-3 space-y-2">
            {availableWorkModes.map((mode) => {
              const current = (filters.workModeId || "").toLowerCase();
              const storeMode = workModes.find((m) => m.id.toLowerCase() === current);
              const isChecked =
                current === mode.id.toLowerCase() ||
                current === mode.name.toLowerCase() ||
                current === mode.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") ||
                mode.aliases.some((a) => current === a.toLowerCase()) ||
                (storeMode && storeMode.name.toLowerCase() === mode.name.toLowerCase());

              return (
                <label
                  key={mode.id}
                  className="flex items-center gap-3 cursor-pointer select-none group/opt py-1"
                >
                  <div
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all",
                      isChecked
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-muted-foreground/40 group-hover/opt:border-brand-500"
                    )}
                  >
                    {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                  </div>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={isChecked}
                    onChange={() => {
                      if (isChecked) {
                        onChange({
                          ...filters,
                          workModeId: "",
                        });
                      } else {
                        onChange({
                          ...filters,
                          workModeId: mode.id,
                        });
                      }
                    }}
                  />
                  <span
                    className={cn(
                      "text-xs sm:text-[13px] font-medium transition-colors",
                      isChecked
                        ? "font-bold text-brand-600 dark:text-brand-400"
                        : "text-filter-text group-hover/opt:text-foreground"
                    )}
                  >
                    {mode.name}
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* EXPERIENCE SECTION */}
      <div className="border-b border-border/70 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("experience")}
          aria-expanded={expandedSections.experience}
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground hover:text-brand-600 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <span>Experience</span>
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform duration-200",
              expandedSections.experience && "rotate-180"
            )}
          />
        </button>

        {expandedSections.experience && (
          <div className="mt-2.5 space-y-2">
            {experienceRanges.map((exp) => {
              const isChecked = filters.experienceId === exp.id;
              return (
                <label
                  key={exp.id}
                  onClick={() => {
                    onChange({
                      ...filters,
                      experienceId: isChecked ? "" : exp.id,
                    });
                  }}
                  className="flex items-center gap-2.5 cursor-pointer group py-0.5"
                >
                  <div
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all",
                      isChecked
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-[#6B7280] bg-background group-hover:border-brand-500/60"
                    )}
                  >
                    {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                  </div>
                  <span
                    className={cn(
                      "text-[0.8125rem] font-medium transition-colors",
                      isChecked
                        ? "font-semibold text-foreground"
                        : "text-filter-text group-hover:text-foreground"
                    )}
                  >
                    {exp.label}
                  </span>
                </label>
              );
            })}
            {experienceRanges.length === 0 && (
              <p className="text-xs text-muted-foreground">Experience options are not available right now.</p>
            )}
          </div>
        )}
      </div>

      {/* 5. SALARY RANGE SECTION */}
      <div className="border-b border-border/70 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("salary")}
          aria-expanded={expandedSections.salary}
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground hover:text-brand-600 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            Salary Range
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform duration-200",
              expandedSections.salary && "rotate-180"
            )}
          />
        </button>

        {expandedSections.salary && (
          <div className="mt-3 space-y-4">
            {salaryDomainMax > 0 ? (
              <>
                <p className="text-xs text-muted-foreground">
                  Choose a salary range. Available range: {formatSalaryValue(0)} – {formatSalaryValue(salaryDomainMax)}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <label className="space-y-1.5 text-xs font-medium text-muted-foreground">
                    Minimum
                    <input
                      type="number"
                      min={0}
                      max={salaryDomainMax}
                      step={1}
                      value={salaryDraftMin ?? ""}
                      onChange={(event) => setSalaryDraftMin(event.target.value === "" ? undefined : Math.max(0, Math.min(salaryDomainMax, Number(event.target.value))))}
                      placeholder="Any"
                      className="h-9 w-full rounded-lg border border-border bg-background px-2.5 text-sm text-foreground outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    />
                  </label>
                  <label className="space-y-1.5 text-xs font-medium text-muted-foreground">
                    Maximum
                    <input
                      type="number"
                      min={0}
                      max={salaryDomainMax}
                      step={1}
                      value={salaryDraftMax ?? ""}
                      onChange={(event) => setSalaryDraftMax(event.target.value === "" ? undefined : Math.max(0, Math.min(salaryDomainMax, Number(event.target.value))))}
                      placeholder="Any"
                      className="h-9 w-full rounded-lg border border-border bg-background px-2.5 text-sm text-foreground outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    />
                  </label>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between gap-3 text-xs text-muted-foreground">
                    <span>Min: {formatSalaryValue(salaryDraftMin)}</span>
                    <span>Max: {formatSalaryValue(salaryDraftMax)}</span>
                  </div>
                  <div className="relative h-7 touch-none">
                    <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-muted" />
                    <div
                      className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-brand-600"
                      style={{ left: `${salaryMinPercent}%`, right: `${100 - salaryMaxPercent}%` }}
                    />
                    <input
                      type="range"
                      min={0}
                      max={salaryDomainMax}
                      step={Math.max(1, Math.round(salaryDomainMax / 1000))}
                      value={salarySliderMin}
                      aria-label="Minimum salary"
                      onChange={(event) => {
                        const nextMin = Number(event.target.value);
                        setSalaryDraftMin(nextMin);
                        if (salaryDraftMax !== undefined && salaryDraftMax < nextMin) setSalaryDraftMax(nextMin);
                      }}
                      className="pointer-events-none absolute inset-0 z-20 h-7 w-full appearance-none bg-transparent [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:mt-[-5px] [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-brand-600 [&::-webkit-slider-thumb]:bg-background [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-brand-600 [&::-moz-range-thumb]:bg-background"
                    />
                    <input
                      type="range"
                      min={0}
                      max={salaryDomainMax}
                      step={Math.max(1, Math.round(salaryDomainMax / 1000))}
                      value={salarySliderMax}
                      aria-label="Maximum salary"
                      onChange={(event) => {
                        const nextMax = Number(event.target.value);
                        setSalaryDraftMax(nextMax);
                        if (salaryDraftMin !== undefined && salaryDraftMin > nextMax) setSalaryDraftMin(nextMax);
                      }}
                      className="pointer-events-none absolute inset-0 z-30 h-7 w-full appearance-none bg-transparent [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:mt-[-5px] [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-brand-600 [&::-webkit-slider-thumb]:bg-background [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-brand-600 [&::-moz-range-thumb]:bg-background"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSalaryDraftMin(undefined);
                      setSalaryDraftMax(undefined);
                      onChange({ ...filters, minSalary: undefined, maxSalary: undefined });
                    }}
                    className="text-xs font-medium text-muted-foreground hover:text-foreground"
                  >
                    Clear salary
                  </button>
                  <button
                    type="button"
                    onClick={() => onChange({
                      ...filters,
                      minSalary: salaryDraftMin != null && salaryDraftMin > 0 ? Math.round(salaryDraftMin) : undefined,
                      maxSalary: salaryDraftMax != null ? Math.round(salaryDraftMax) : undefined,
                    })}
                    disabled={salaryDraftMin != null && salaryDraftMax != null && salaryDraftMin > salaryDraftMax}
                    className="rounded-lg bg-brand-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Apply salary
                  </button>
                </div>
              </>
            ) : (
              <p className="text-xs text-muted-foreground">Salary ranges are not available right now.</p>
            )}
          </div>
        )}
      </div>

      {/* JOB CATEGORIES SECTION */}
      <div className="border-b border-border/70 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("category")}
          aria-expanded={expandedSections.category}
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground hover:text-brand-600 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <span>Job Categories</span>
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform duration-200",
              expandedSections.category && "rotate-180"
            )}
          />
        </button>

        {expandedSections.category && (
          <div className="mt-2.5 space-y-2">
            {(showAllCategories
              ? roleCategories
              : roleCategories.slice(0, 5)
            ).map((cat) => {
              const isChecked = filters.categoryId === cat.id;
              return (
                <label
                  key={cat.id}
                  onClick={() => {
                    onChange({
                      ...filters,
                      categoryId: isChecked ? "" : cat.id,
                    });
                  }}
                  className="flex items-center gap-2.5 cursor-pointer group py-0.5"
                >
                  <div
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all",
                      isChecked
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-[#6B7280] bg-background group-hover:border-brand-500/60"
                    )}
                  >
                    {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                  </div>
                  <span
                    className={cn(
                      "text-[0.8125rem] font-medium transition-colors truncate",
                      isChecked
                        ? "font-semibold text-filter-text"
                        : "text-filter-text group-hover:text-foreground"
                    )}
                  >
                    {cat.name}
                  </span>
                </label>
              );
            })}
            {roleCategories.length > 5 && (
              <button
                type="button"
                onClick={() => setShowAllCategories((prev) => !prev)}
                className="text-[0.8125rem] font-semibold text-[#2563EB] hover:text-blue-700 cursor-pointer pt-1"
              >
                {showAllCategories ? "Show less" : "View More"}
              </button>
            )}
          </div>
        )}
      </div>

      {/* 1. JOB ROLE SECTION */}
      <div className="border-b border-border/70 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("role")}
          aria-expanded={expandedSections.role}
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground hover:text-brand-600 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            Job Role
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform duration-200",
              expandedSections.role && "rotate-180"
            )}
          />
        </button>

        {expandedSections.role && (
          <div className="mt-3 space-y-2.5">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search job roles..."
                value={roleSearch}
                onChange={(e) => setRoleSearch(e.target.value)}
                className="h-8 w-full rounded-lg border border-border/80 bg-background pl-8 pr-3 text-xs text-[#475569] placeholder:text-muted-foreground/60 focus:border-brand-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1 pr-1 max-h-56 overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:rgba(156,163,175,0.4)_transparent]">
              {filteredRoles.map((role) => {
                const isSelected =
                  filters.roleId === role.id ||
                  filters.roleSlug === role.slug ||
                  filters.roleId === role.slug;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => {
                      if (isSelected) {
                        onChange({ ...filters, roleId: "", roleSlug: "" });
                      } else {
                        onChange({ ...filters, roleId: role.id, roleSlug: role.slug });
                      }
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[0.8125rem] font-medium transition-all cursor-pointer",
                      isSelected
                        ? "bg-brand-50 font-bold text-brand-700 dark:bg-brand-950/40 dark:text-brand-300"
                        : "text-filter-text hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <span className="truncate">{role.name}</span>
                    {isSelected && <Check className="h-3.5 w-3.5 text-brand-600 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {availableRoles.length > 4 && !roleSearch && (
              <button
                type="button"
                onClick={() => setShowAllRoles(!showAllRoles)}
                className="text-[0.8125rem] font-semibold text-[#2563EB] hover:text-blue-700 pt-1 block cursor-pointer"
              >
                {showAllRoles ? "Show less" : "View More"}
              </button>
            )}
          </div>
        )}
      </div>

      {/* 3. JOB TYPE SECTION */}
      <div className="border-b border-border/70 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("jobType")}
          aria-expanded={expandedSections.jobType}
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground hover:text-brand-600 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            Job Type
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform duration-200",
              expandedSections.jobType && "rotate-180"
            )}
          />
        </button>

        {expandedSections.jobType && (
          <div className="mt-3 space-y-2">
            {availableJobTypes.map((type) => {
              const current = (filters.jobTypeId || "").toLowerCase();
              const storeType = jobTypes.find((t) => t.id.toLowerCase() === current);
              const isChecked =
                current === type.id.toLowerCase() ||
                current === type.name.toLowerCase() ||
                type.aliases.some((a) => current === a.toLowerCase()) ||
                (storeType && storeType.name.toLowerCase() === type.name.toLowerCase()) ||
                current === type.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

              return (
                <label
                  key={type.id}
                  className="flex items-center gap-3 cursor-pointer select-none group/opt py-1"
                >
                  <div
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all",
                      isChecked
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-muted-foreground/40 group-hover/opt:border-brand-500"
                    )}
                  >
                    {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                  </div>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={isChecked}
                    onChange={() => {
                      if (isChecked) {
                        onChange({
                          ...filters,
                          jobTypeId: "",
                        });
                      } else {
                        onChange({
                          ...filters,
                          jobTypeId: type.id,
                        });
                      }
                    }}
                  />
                  <span
                    className={cn(
                      "text-xs sm:text-[13px] font-medium transition-colors",
                      isChecked
                        ? "font-bold text-brand-600 dark:text-brand-400"
                        : "text-filter-text group-hover/opt:text-foreground"
                    )}
                  >
                    {type.name}
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. WORK SHIFT SECTION */}
      <div className="border-b border-border/70 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("workShift")}
          aria-expanded={expandedSections.workShift}
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground hover:text-brand-600 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            Work Shift
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform duration-200",
              expandedSections.workShift && "rotate-180"
            )}
          />
        </button>

        {expandedSections.workShift && (
          <div className="mt-3 space-y-2">
            {availableWorkShifts.map((shift) => {
              const current = (filters.workShiftId || "").toLowerCase();
              const storeShift = workShifts.find((s) => s.id.toLowerCase() === current);
              const isChecked =
                current === shift.id.toLowerCase() ||
                current === shift.name.toLowerCase() ||
                shift.aliases.some((a) => current === a.toLowerCase()) ||
                (storeShift && storeShift.name.toLowerCase() === shift.name.toLowerCase()) ||
                current === shift.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

              return (
                <label
                  key={shift.id}
                  className="flex items-center gap-3 cursor-pointer select-none group/opt py-1"
                >
                  <div
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all",
                      isChecked
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-muted-foreground/40 group-hover/opt:border-brand-500"
                    )}
                  >
                    {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                  </div>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={isChecked}
                    onChange={() => {
                      if (isChecked) {
                        onChange({
                          ...filters,
                          workShiftId: "",
                        });
                      } else {
                        onChange({
                          ...filters,
                          workShiftId: shift.id,
                        });
                      }
                    }}
                  />
                  <span
                    className={cn(
                      "text-xs sm:text-[13px] font-medium transition-colors",
                      isChecked
                        ? "font-bold text-brand-600 dark:text-brand-400"
                        : "text-filter-text group-hover/opt:text-foreground"
                    )}
                  >
                    {shift.name}
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        ref={asideRef}
        className="hidden lg:flex flex-col w-full overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_4px_24px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)]"
      >
        {desktopHeader}
        <div
          ref={scrollContainerRef}
          className="px-5 py-4 space-y-4 pb-6"
        >
          {filterSections}
        </div>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {isMobileDrawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobileDrawer}
          />

          {/* Drawer sheet */}
          <div className="relative ml-auto flex h-full w-full max-w-xs flex-col bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-4 shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-base font-bold text-foreground">Filter Jobs</span>
                {activeFiltersCount > 0 && (
                  <span className="flex h-5 min-w-5 px-1.5 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
                    {activeFiltersCount}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {activeFiltersCount > 0 && (
                  <button
                    type="button"
                    onClick={onReset}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onCloseMobileDrawer}
                  className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 pb-8">
              {filterSections}
            </div>

            {/* Mobile Drawer Apply Action Button */}
            <div className="p-4 border-t border-border bg-card shrink-0">
              <button
                type="button"
                onClick={onCloseMobileDrawer}
                className="w-full rounded-xl bg-brand-600 py-2.5 text-sm font-bold text-white shadow-md hover:bg-brand-500 cursor-pointer"
              >
                Apply Filters {totalJobsCount !== undefined ? `(${totalJobsCount})` : ""}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
