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
import { fetchCompanies } from "@/lib/api/companies";
import type { CompanyItem } from "@/types/companies";
import { POPULAR_CITIES, POPULAR_JOB_ROLES } from "@/config/jobs-taxonomy";
import { cn } from "@/lib/utils";

export interface JobFilterValues {
  search: string;
  roleId: string;
  roleSlug: string;
  companyIds: string;
  categoryIds: string;
  workModeId: string;
  jobTypeId: string;
  workShiftId: string;
  experienceId: string;
  experienceMinYears: string;
  experienceMaxYears: string;
  salaryRangeId: string;
  minSalary?: string;
  maxSalary?: string;
  cityId: string;
  citySlug: string;
  stateId: string;
  selectedSkillIds: string[];
  isFreeForCandidates?: boolean;
  ordering: string;
}

function selectedIds(value: string) {
  return value.split(",").filter(Boolean);
}

function toggleSelectedId(value: string, id: string) {
  const ids = selectedIds(value);
  return ids.includes(id) ? ids.filter((selectedId) => selectedId !== id).join(",") : [...ids, id].join(",");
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
    states,
  } = useMasterdataStore();

  const [roleSearch, setRoleSearch] = useState("");
  const [citySearch, setCitySearch] = useState("");
  const [companySearch, setCompanySearch] = useState("");
  const [companies, setCompanies] = useState<CompanyItem[]>([]);
  const [showAllRoles, setShowAllRoles] = useState(false);
  const [showAllCities, setShowAllCities] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);

  useEffect(() => {
    let isActive = true;
    const timeout = window.setTimeout(() => {
      void fetchCompanies({ search: companySearch, page: 1, page_size: 100 }).then((response) => {
        if (isActive) setCompanies(response.data || []);
      });
    }, 250);
    return () => {
      isActive = false;
      window.clearTimeout(timeout);
    };
  }, [companySearch]);

  // Accordion toggle states
  const [salaryUnit, setSalaryUnit] = useState<"lpa" | "monthly">("lpa");
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    role: true,
    workMode: true,
    experience: true,
    jobType: true,
    workShift: false,
    salary: true,
    location: true,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    const nextState = !expandedSections[section];
    setExpandedSections((prev) => ({ ...prev, [section]: nextState }));
    if (section === "location" && onLocationToggle) {
      onLocationToggle(nextState);
    }
  };

  // 1. Job Roles list from /masterdata/job-roles/
  const availableRoles = useMemo(() => {
    const rawList =
      jobRoles && jobRoles.length > 0
        ? jobRoles.map((r) => ({
          id: r.id,
          name: r.name,
          slug: r.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        }))
        : POPULAR_JOB_ROLES.map((r) => ({
          id: r.slug,
          name: r.label,
          slug: r.slug,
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

  // 2. Work Modes list from API (/masterdata/work-modes/), with fallback
  const availableWorkModes = useMemo(() => {
    if (workModes && workModes.length > 0) {
      return workModes.map((m) => ({
        id: m.id,
        name: m.name,
        aliases: [m.id, m.name.toLowerCase(), m.name.toLowerCase().replace(/\s+/g, "-")],
      }));
    }
    return [
      {
        id: "585ed3ae-c9eb-4f89-a715-33544efa1c07",
        name: "Work from Office",
        aliases: ["585ed3ae-c9eb-4f89-a715-33544efa1c07", "onsite", "wfo", "mode-onsite", "in-office", "work-from-office", "office"],
      },
      {
        id: "8c974af2-6d8b-49c8-b891-0a5ce9847024",
        name: "Field Job",
        aliases: ["8c974af2-6d8b-49c8-b891-0a5ce9847024", "field", "field-job", "on-field"],
      },
      {
        id: "bf5f80ba-b651-47c0-be52-9978569789d7",
        name: "Work from Home",
        aliases: ["bf5f80ba-b651-47c0-be52-9978569789d7", "remote", "wfh", "mode-remote", "work-from-home", "home"],
      },
    ];
  }, [workModes]);

  // 3. Job Types list from API (/masterdata/job-types/), with fallback
  const availableJobTypes = useMemo(() => {
    if (jobTypes && jobTypes.length > 0) {
      return jobTypes.map((t) => ({
        id: t.id,
        name: t.name,
        aliases: [t.id, t.name.toLowerCase(), t.name.toLowerCase().replace(/\s+/g, "-")],
      }));
    }
    return [
      {
        id: "c2e13590-f69f-4bd4-9545-09cf81daae9e",
        name: "Full Time",
        aliases: ["c2e13590-f69f-4bd4-9545-09cf81daae9e", "full-time", "full", "job-type-ft", "ft"],
      },
      {
        id: "fdde7c2d-88e6-4ecf-9fb5-596ca7f81c69",
        name: "Part Time",
        aliases: ["fdde7c2d-88e6-4ecf-9fb5-596ca7f81c69", "part-time", "part", "job-type-pt", "pt"],
      },
      {
        id: "28ecf748-85c0-4deb-9133-8f24ec85fc11",
        name: "Both (Full-Time/Part-Time)",
        aliases: ["28ecf748-85c0-4deb-9133-8f24ec85fc11", "both", "both-full-time-part-time"],
      },
    ];
  }, [jobTypes]);

  // 4. Work Shifts list from API (/masterdata/work-shifts/), with fallback
  const availableWorkShifts = useMemo(() => {
    if (workShifts && workShifts.length > 0) {
      return workShifts.map((s) => ({
        id: s.id,
        name: s.name,
        aliases: [s.id, s.name.toLowerCase(), s.name.toLowerCase().replace(/\s+/g, "-")],
      }));
    }
    return [
      {
        id: "f7d70b0b-57c0-4014-8002-7d170de4c299",
        name: "Day Shift",
        aliases: ["f7d70b0b-57c0-4014-8002-7d170de4c299", "day", "day-shift", "shift-day"],
      },
      {
        id: "6e9a009a-35af-4bfe-baa9-a77b56ca443b",
        name: "Night Shift",
        aliases: ["6e9a009a-35af-4bfe-baa9-a77b56ca443b", "night", "night-shift", "shift-night"],
      },
      {
        id: "8a5eafb2-daef-4246-9e58-5331a2c94dcd",
        name: "Hybrid",
        aliases: ["8a5eafb2-daef-4246-9e58-5331a2c94dcd", "hybrid", "hybrid-shift", "shift-hybrid", "rotational"],
      },
    ];
  }, [workShifts]);

  // 5. Salary Ranges list from /masterdata/salary-ranges/
  const availableSalaryRanges = useMemo(() => {
    if (salaryRanges && salaryRanges.length > 0) return salaryRanges;
    return [
      { id: "sal-1", label: "Up to ₹25,000 / mo" },
      { id: "sal-2", label: "₹25,000 - ₹50,000 / mo" },
      { id: "sal-3", label: "₹50,000 - ₹1,00,000 / mo" },
      { id: "sal-4", label: "₹1,00,000+ / mo" },
    ];
  }, [salaryRanges]);

  // 6. Cities list from /masterdata/cities/
  const availableCities = useMemo(() => {
    if (cities && cities.length > 0) {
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
        .filter((c) => {
          const key = c.name.toLowerCase().trim();
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
        .map((c) => ({
          id: c.id,
          name: c.name,
          slug: c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        }));
    }
    return POPULAR_CITIES.map((c) => ({
      id: c.slug,
      name: c.name,
      slug: c.slug,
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

  const filteredCompanies = useMemo(() => {
    const query = companySearch.trim().toLowerCase();
    return companies
      .filter((company) => !query || company.company_name.toLowerCase().includes(query))
      .slice(0, 50);
  }, [companies, companySearch]);

  // Count active filters
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    count += selectedIds(filters.roleId).length || Number(Boolean(filters.roleSlug));
    count += selectedIds(filters.categoryIds).length;
    count += selectedIds(filters.companyIds).length;
    count += selectedIds(filters.workModeId).length;
    if (filters.experienceId) count++;
    if (filters.experienceMinYears || filters.experienceMaxYears) count++;
    count += selectedIds(filters.jobTypeId).length;
    count += selectedIds(filters.workShiftId).length;
    if (filters.salaryRangeId || filters.minSalary || filters.maxSalary) count++;
    count += selectedIds(filters.cityId).length || (filters.citySlug && filters.citySlug !== "all" ? selectedIds(filters.citySlug).length : 0);
    count += selectedIds(filters.stateId).length;
    count += filters.selectedSkillIds.length;
    if (filters.isFreeForCandidates !== undefined) count++;
    return count;
  }, [filters]);

  const desktopHeader = (
    <div className="flex items-center justify-between border-b border-border/70 px-5 py-4 shrink-0 bg-card">
      <div className="flex items-center gap-2">
        <h2 className="text-md font-semibold tracking-tight text-foreground">Filters</h2>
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
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground transition-colors cursor-pointer"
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
                const isChecked =
                  selectedIds(filters.cityId).includes(city.id) ||
                  selectedIds(filters.citySlug).includes(city.slug);
                return (
                  <label
                    key={city.id ? `${city.id}-${city.slug}` : city.slug}
                    className="flex items-center gap-2.5 cursor-pointer select-none group/opt py-1"
                  >
                    <div
                      className={cn(
                        "flex h-4 w-4 shrink-0 items-center justify-center rounded-none border transition-all",
                        isChecked
                          ? "border-brand-600 bg-brand-600 text-white"
                          : "border-[#6B7280] group-hover/opt:border-brand-500"
                      )}
                    >
                      {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                    </div>
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={isChecked}
                      onChange={() => {
                        const citySlugs = toggleSelectedId(
                          filters.citySlug === "all" ? "" : filters.citySlug,
                          city.slug,
                        );
                        const cityIds = selectedIds(citySlugs)
                          .map((slug) => availableCities.find((item) => item.slug === slug)?.id)
                          .filter((id): id is string => Boolean(id))
                          .join(",");
                        onChange({
                          ...filters,
                          cityId: cityIds,
                          citySlug: citySlugs || "all",
                        });
                      }}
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
      {/* STATE SECTION */}
      {states.length > 0 && (
        <div className="border-b border-border/70 pb-4">
          <h3 className="mb-2 text-sm font-semibold text-foreground">State</h3>
          <div className="max-h-40 space-y-1.5 overflow-y-auto">
            {states.map((state) => {
              const isChecked = selectedIds(filters.stateId).includes(state.id);
              return (
                <label key={state.id} className="flex cursor-pointer items-center gap-2.5 py-0.5">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onChange({ ...filters, stateId: toggleSelectedId(filters.stateId, state.id) })}
                    className="h-4 w-4 accent-brand-600"
                  />
                  <span className="text-[0.8125rem] font-medium text-filter-text">{state.name}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}
      {/* COMPANY SECTION */}
      {companies.length > 0 && (
        <div className="border-b border-border/70 pb-4">
          <h3 className="mb-2 text-sm font-semibold text-foreground">Company</h3>
          <div className="relative mb-2">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search companies..."
              value={companySearch}
              onChange={(event) => setCompanySearch(event.target.value)}
              className="h-8 w-full rounded-lg border border-border/80 bg-background pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-brand-500 focus:outline-none"
            />
          </div>
          <div className="max-h-40 space-y-1.5 overflow-y-auto">
            {filteredCompanies.map((company) => {
              const isChecked = selectedIds(filters.companyIds).includes(company.id);
              return (
                <label key={company.id} className="flex cursor-pointer items-center gap-2.5 py-0.5">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onChange({ ...filters, companyIds: toggleSelectedId(filters.companyIds, company.id) })}
                    className="h-4 w-4 accent-brand-600"
                  />
                  <span className="truncate text-[0.8125rem] font-medium text-filter-text">{company.company_name}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}
      {/* 2. WORK MODE SECTION */}
      <div className="border-t border-b border-border/70 pt-4 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("workMode")}
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground transition-colors cursor-pointer"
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
              const currentIds = selectedIds(filters.workModeId);
              const current = currentIds.join(",").toLowerCase();
              const isSelected = currentIds.includes(mode.id);
              const storeMode = workModes.find((m) => currentIds.includes(m.id));
              const modeIsRemote = /remote|wfh|work[\s_-]*from[\s_-]*home/i.test(`${mode.id} ${mode.name}`);
              const currentIsRemote = /remote|wfh|work[\s_-]*from[\s_-]*home/i.test(`${current} ${storeMode?.name || ""}`);
              const isChecked = isSelected || (currentIds.length <= 1 && (
                current === mode.id.toLowerCase() ||
                current === mode.name.toLowerCase() ||
                mode.aliases.some((a) => current === a.toLowerCase()) ||
                (storeMode && storeMode.name.toLowerCase() === mode.name.toLowerCase()) ||
                (mode.name === "Field Job" && current.includes("field")) ||
                (modeIsRemote && currentIsRemote) ||
                (mode.name === "Work from Office" && (current.includes("office") || current.includes("site") || current.includes("onsite")))
              ));

              return (
                <label
                  key={mode.id}
                  className="flex items-center gap-3 cursor-pointer select-none group/opt py-1"
                >
                  <div
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded-none border transition-all",
                      isChecked
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-[#6B7280] group-hover/opt:border-brand-500"
                    )}
                  >
                    {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                  </div>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={isChecked}
                    onChange={() => {
                      onChange({ ...filters, workModeId: toggleSelectedId(filters.workModeId, mode.id) });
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
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground transition-colors cursor-pointer"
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
            <div className="grid grid-cols-2 gap-2">
              <label className="space-y-1 text-xs text-muted-foreground">
                <span>Minimum years</span>
                <input type="number" min="0" value={filters.experienceMinYears} onChange={(event) => onChange({ ...filters, experienceMinYears: event.target.value })} className="h-8 w-full rounded-lg border border-border bg-background px-2 text-foreground" />
              </label>
              <label className="space-y-1 text-xs text-muted-foreground">
                <span>Maximum years</span>
                <input type="number" min="0" value={filters.experienceMaxYears} onChange={(event) => onChange({ ...filters, experienceMaxYears: event.target.value })} className="h-8 w-full rounded-lg border border-border bg-background px-2 text-foreground" />
              </label>
            </div>
            {(experienceRanges && experienceRanges.length > 0
              ? experienceRanges
              : [
                { id: "exp-0-1", label: "0-1 yrs (Freshers)", min_experience: 0, max_experience: 1 },
                { id: "exp-1-3", label: "1-3 yrs", min_experience: 1, max_experience: 3 },
                { id: "exp-3-5", label: "3-5 yrs", min_experience: 3, max_experience: 5 },
                { id: "exp-5+", label: "5+ yrs", min_experience: 5, max_experience: 100 },
              ]
            ).map((exp) => {
              const isChecked = filters.experienceId === exp.id;
              return (
                <label
                  key={exp.id}
                  onClick={() => {
                    onChange({
                      ...filters,
                      experienceId: isChecked ? "" : exp.id,
                      experienceMinYears: isChecked ? "" : String(exp.min_experience ?? 0),
                      experienceMaxYears: isChecked ? "" : String(exp.max_experience ?? ""),
                    });
                  }}
                  className="flex items-center gap-2.5 cursor-pointer group py-0.5"
                >
                  <div
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded-none border transition-all",
                      isChecked
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-[#6B7280] bg-card group-hover:border-brand-500/60"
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
          </div>
        )}
      </div>

      {/* 5. SALARY RANGE SECTION */}
      <div className="border-b border-border/70 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("salary")}
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground transition-colors cursor-pointer"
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

        {expandedSections.salary && (() => {
          const isLpa = salaryUnit === "lpa";
          const DEFAULT_SALARY_MIN = isLpa ? 0 : 5000;
          const DEFAULT_SALARY_MAX = isLpa ? 5000000 : 200000;
          const STEP = isLpa ? 100000 : 5000;

          const parsedMin = Number(filters.minSalary);
          const parsedMax = Number(filters.maxSalary);

          const currentMin =
            Number.isFinite(parsedMin) && filters.minSalary !== "" && filters.minSalary !== undefined
              ? Math.min(Math.max(DEFAULT_SALARY_MIN, parsedMin), DEFAULT_SALARY_MAX)
              : DEFAULT_SALARY_MIN;

          const currentMax =
            Number.isFinite(parsedMax) && filters.maxSalary !== "" && filters.maxSalary !== undefined
              ? Math.max(Math.min(DEFAULT_SALARY_MAX, parsedMax), currentMin)
              : DEFAULT_SALARY_MAX;

          const formatSalaryLabel = (val: number, isMax = false) => {
            if (isLpa) {
              const lpa = Math.round((val / 100000) * 10) / 10;
              if (isMax && val >= DEFAULT_SALARY_MAX) return "₹50+ LPA";
              return `₹${lpa} LPA`;
            }
            if (isMax && val >= DEFAULT_SALARY_MAX) return "₹2L+";
            if (val >= 100000) {
              const lakhs = val / 100000;
              return `₹${Number.isInteger(lakhs) ? lakhs : lakhs.toFixed(1)}L`;
            }
            return `₹${Math.round(val / 1000)}k`;
          };

          const span = DEFAULT_SALARY_MAX - DEFAULT_SALARY_MIN;
          const leftPct = ((currentMin - DEFAULT_SALARY_MIN) / span) * 100;
          const rightPct = 100 - ((currentMax - DEFAULT_SALARY_MIN) / span) * 100;

          const updateSalaryRange = (nextMin: number, nextMax: number) => {
            const clampedMin = Math.min(Math.max(DEFAULT_SALARY_MIN, nextMin), DEFAULT_SALARY_MAX);
            const clampedMax = Math.max(Math.min(DEFAULT_SALARY_MAX, nextMax), clampedMin);
            onChange({
              ...filters,
              salaryRangeId: "",
              minSalary: clampedMin <= DEFAULT_SALARY_MIN ? "" : String(clampedMin),
              maxSalary: clampedMax >= DEFAULT_SALARY_MAX ? "" : String(clampedMax),
            });
          };

          const presets = isLpa
            ? [
              { label: "0-3 Lakhs", min: 0, max: 300000 },
              { label: "3-6 Lakhs", min: 300000, max: 600000 },
              { label: "6-10 Lakhs", min: 600000, max: 1000000 },
              { label: "10-15 Lakhs", min: 1000000, max: 1500000 },
            ]
            : [
              { label: "₹5k-₹20k", min: 5000, max: 20000 },
              { label: "₹20k-₹50k", min: 20000, max: 50000 },
              { label: "₹50k-₹1L", min: 50000, max: 100000 },
              { label: "₹1L-₹2L", min: 100000, max: 200000 },
            ];

          return (
            <div className="mt-3 space-y-3.5">
              {/* LPA / Per Month Toggle */}
              <div className="grid grid-cols-2 rounded-xl bg-muted p-1">
                <button
                  type="button"
                  onClick={() => {
                    setSalaryUnit("lpa");
                    onChange({ ...filters, salaryRangeId: "", minSalary: "", maxSalary: "" });
                  }}
                  className={cn(
                    "rounded-lg py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    isLpa
                      ? "bg-card text-foreground shadow-2xs"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  LPA
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSalaryUnit("monthly");
                    onChange({ ...filters, salaryRangeId: "", minSalary: "", maxSalary: "" });
                  }}
                  className={cn(
                    "rounded-lg py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    !isLpa
                      ? "bg-card text-foreground shadow-2xs"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  Per Month
                </button>
              </div>

              {/* Horizontal Dual Range Slider */}
              <div className="pt-2 space-y-2.5">
                <div className="relative h-1.5 w-full rounded-full bg-muted">
                  <div
                    className="absolute top-0 bottom-0 rounded-full bg-[#0F172A]"
                    style={{ left: `${leftPct}%`, right: `${rightPct}%` }}
                  />
                  <input
                    type="range"
                    min={DEFAULT_SALARY_MIN}
                    max={DEFAULT_SALARY_MAX}
                    step={STEP}
                    value={currentMin}
                    aria-label="Minimum salary"
                    onChange={(e) => updateSalaryRange(Number(e.target.value), currentMax)}
                    className="pointer-events-none absolute inset-0 h-1.5 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[#0F172A] [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:cursor-pointer"
                  />
                  <input
                    type="range"
                    min={DEFAULT_SALARY_MIN}
                    max={DEFAULT_SALARY_MAX}
                    step={STEP}
                    value={currentMax}
                    aria-label="Maximum salary"
                    onChange={(e) => updateSalaryRange(currentMin, Number(e.target.value))}
                    className="pointer-events-none absolute inset-0 h-1.5 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[#0F172A] [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between text-[0.8125rem] font-medium text-filter-text">
                  <span>{formatSalaryLabel(currentMin)}</span>
                  <span>{formatSalaryLabel(currentMax, true)}</span>
                </div>
              </div>

              {/* API Salary Ranges Checkboxes */}
              <div className="space-y-2 pt-0.5">
                {availableSalaryRanges.map((sal) => {
                  const isChecked =
                    filters.salaryRangeId === sal.id || filters.salaryRangeId === sal.label;
                  return (
                    <label
                      key={sal.id}
                      className="flex items-center gap-3 cursor-pointer select-none group/opt py-0.5"
                    >
                      <div
                        className={cn(
                          "flex h-4 w-4 shrink-0 items-center justify-center rounded-none border transition-all",
                          isChecked
                            ? "border-[#0F172A] bg-[#0F172A] text-white"
                            : "border-[#6B7280] bg-card group-hover/opt:border-[#0F172A]"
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
                              minSalary: "",
                              maxSalary: "",
                              salaryRangeId: "",
                            });
                            return;
                          }
                          // Resolve min/max from API object or label (e.g. "₹30k–₹50k", "₹1L–₹1.5L", "₹2L+")
                          const parseLabelAmount = (part: string): number | undefined => {
                            const match = part.match(/([\d.]+)\s*(k|l)?/i);
                            if (!match) return undefined;
                            const num = Number(match[1]);
                            if (!Number.isFinite(num)) return undefined;
                            const unit = (match[2] || "").toLowerCase();
                            if (unit === "l") return Math.round(num * 100000);
                            if (unit === "k") return Math.round(num * 1000);
                            return Math.round(num);
                          };
                          const salRecord = sal as {
                            min_salary?: number | string | null;
                            max_salary?: number | string | null;
                            label: string;
                          };
                          let nextMin =
                            salRecord.min_salary != null ? Number(salRecord.min_salary) : undefined;
                          let nextMax =
                            salRecord.max_salary != null ? Number(salRecord.max_salary) : undefined;
                          if (nextMin === undefined && nextMax === undefined && salRecord.label) {
                            const parts = salRecord.label.split(/[-–—]/).map((p) => p.trim());
                            if (parts.length >= 2) {
                              nextMin = parseLabelAmount(parts[0]);
                              nextMax = parseLabelAmount(parts[1]);
                            } else if (parts.length === 1) {
                              nextMin = parseLabelAmount(parts[0]);
                            }
                          }
                          onChange({
                            ...filters,
                            salaryRangeId: sal.id,
                            minSalary:
                              nextMin !== undefined && nextMin > DEFAULT_SALARY_MIN
                                ? String(nextMin)
                                : "",
                            maxSalary:
                              nextMax !== undefined && nextMax < DEFAULT_SALARY_MAX
                                ? String(nextMax)
                                : "",
                          });
                        }}
                      />
                      <span
                        className={cn(
                          "text-[0.8125rem] font-medium transition-colors",
                          isChecked
                            ? "font-semibold text-foreground"
                            : "text-filter-text group-hover/opt:text-foreground"
                        )}
                      >
                        {sal.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })()}
      </div>

      {/* JOB CATEGORIES SECTION */}
      <div className="border-b border-border/70 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("category")}
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground transition-colors cursor-pointer"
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
              const isChecked = selectedIds(filters.categoryIds).includes(cat.id);
              return (
                <label
                  key={cat.id}
                  onClick={() => {
                    onChange({
                      ...filters,
                      categoryIds: toggleSelectedId(filters.categoryIds, cat.id),
                    });
                  }}
                  className="flex items-center gap-2.5 cursor-pointer group py-0.5"
                >
                  <div
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded-none border transition-all",
                      isChecked
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-[#6B7280] bg-card group-hover:border-brand-500/60"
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

      <div className="border-b border-border/70 pb-4">
        <label htmlFor="free-application-filter" className="mb-2 block text-sm font-semibold text-foreground">Application cost</label>
        <select
          id="free-application-filter"
          value={filters.isFreeForCandidates === undefined ? "any" : String(filters.isFreeForCandidates)}
          onChange={(event) => onChange({
            ...filters,
            isFreeForCandidates: event.target.value === "any" ? undefined : event.target.value === "true",
          })}
          className="h-9 w-full rounded-lg border border-border bg-background px-2 text-sm text-foreground"
        >
          <option value="any">Any application cost</option>
          <option value="true">Free to apply</option>
          <option value="false">Paid application</option>
        </select>
      </div>

      {/* 1. JOB ROLE SECTION */}
      <div className="border-b border-border/70 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("role")}
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground transition-colors cursor-pointer"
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
                  selectedIds(filters.roleId).includes(role.id) ||
                  filters.roleSlug === role.slug ||
                  filters.roleId === role.slug;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => {
                      onChange({
                        ...filters,
                        roleId: toggleSelectedId(filters.roleId, role.id),
                        roleSlug: "",
                      });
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
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground transition-colors cursor-pointer"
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
              const currentIds = selectedIds(filters.jobTypeId);
              const current = currentIds.join(",").toLowerCase();
              const storeType = jobTypes.find((t) => currentIds.includes(t.id));
              const isChecked = currentIds.includes(type.id) || (currentIds.length <= 1 && (
                current === type.id.toLowerCase() ||
                current === type.name.toLowerCase() ||
                type.aliases.some((a) => current === a.toLowerCase()) ||
                (storeType && storeType.name.toLowerCase() === type.name.toLowerCase()) ||
                (type.name === "Full Time" && (current.includes("full") || current === "full-time")) ||
                (type.name === "Part Time" && (current.includes("part") || current === "part-time")) ||
                (type.name.includes("Both") && (current.includes("both") || current === "both"))
              ));

              return (
                <label
                  key={type.id}
                  className="flex items-center gap-3 cursor-pointer select-none group/opt py-1"
                >
                  <div
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded-none border transition-all",
                      isChecked
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-[#6B7280] group-hover/opt:border-brand-500"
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
                        onChange({ ...filters, jobTypeId: toggleSelectedId(filters.jobTypeId, type.id) });
                      } else {
                        let typeId = type.id;
                        if (type.id === "full-time") {
                          const t = jobTypes.find(
                            (x) =>
                              x.name.toLowerCase().includes("full") ||
                              x.id.toLowerCase().includes("full")
                          );
                          typeId = t ? t.id : "full-time";
                        } else if (type.id === "part-time") {
                          const t = jobTypes.find(
                            (x) =>
                              x.name.toLowerCase().includes("part") ||
                              x.id.toLowerCase().includes("part")
                          );
                          typeId = t ? t.id : "part-time";
                        } else if (type.id === "both") {
                          typeId = "both";
                        }

                        onChange({
                          ...filters,
                          jobTypeId: toggleSelectedId(filters.jobTypeId, typeId),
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
          className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-foreground transition-colors cursor-pointer"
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
              const currentIds = selectedIds(filters.workShiftId);
              const current = currentIds.join(",").toLowerCase();
              const storeShift = workShifts.find((s) => currentIds.includes(s.id));
              const isChecked = currentIds.includes(shift.id) || (currentIds.length <= 1 && (
                current === shift.id.toLowerCase() ||
                current === shift.name.toLowerCase() ||
                shift.aliases.some((a) => current === a.toLowerCase()) ||
                (storeShift && storeShift.name.toLowerCase() === shift.name.toLowerCase()) ||
                (shift.name === "Day Shift" && current.includes("day")) ||
                (shift.name === "Night Shift" && current.includes("night")) ||
                (shift.name === "Hybrid" && (current.includes("hybrid") || filters.workModeId === "8a5eafb2-daef-4246-9e58-5331a2c94dcd" || filters.workModeId?.toLowerCase() === "hybrid"))
              ));

              return (
                <label
                  key={shift.id}
                  className="flex items-center gap-3 cursor-pointer select-none group/opt py-1"
                >
                  <div
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded-none border transition-all",
                      isChecked
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-[#6B7280] group-hover/opt:border-brand-500"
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
                        onChange({ ...filters, workShiftId: toggleSelectedId(filters.workShiftId, shift.id) });
                      } else {
                        let shiftId = shift.id;
                        if (shift.id === "day") {
                          const s = workShifts.find(
                            (x) =>
                              x.name.toLowerCase().includes("day") ||
                              x.id.toLowerCase().includes("day")
                          );
                          shiftId = s ? s.id : "day";
                        } else if (shift.id === "night") {
                          const s = workShifts.find(
                            (x) =>
                              x.name.toLowerCase().includes("night") ||
                              x.id.toLowerCase().includes("night")
                          );
                          shiftId = s ? s.id : "night";
                        } else if (shift.id === "hybrid") {
                          const s = workShifts.find(
                            (x) =>
                              x.name.toLowerCase().includes("hybrid") ||
                              x.name.toLowerCase().includes("rotational") ||
                              x.id.toLowerCase().includes("hybrid")
                          );
                          shiftId = s ? s.id : "hybrid";
                        }

                        onChange({
                          ...filters,
                          workShiftId: toggleSelectedId(filters.workShiftId, shiftId),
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
      {/* Desktop Sidebar */}
      <aside
        className="hidden lg:flex flex-col w-full overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_4px_24px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)]"
      >
        {desktopHeader}
        <div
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
