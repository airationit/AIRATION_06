import { fetchJobs as apiFetchJobs, fetchJobDetail as apiFetchJobDetail } from "@/lib/api/jobs";
import { fetchExperienceRanges, fetchSalaryRanges } from "@/lib/api/masterdata";
import { JobListItem, JobDetail, JobSearchParams } from "@/types/jobs";

export interface Job {
  id: string;
  slug: string;
  title: string;
  company: string;
  companyId?: string;
  companyLogo?: string | null;
  location: string;
  cityId?: string;
  cityName?: string;
  citySlug: string;
  stateId?: string;
  stateName?: string;
  jobRoleId?: string;
  roleName?: string;
  roleSlug: string;
  roleCategoryId?: string;
  roleCategoryName?: string;
  jobTypeId?: string;
  jobType: string;
  workModeId?: string;
  workMode?: string;
  workShiftId?: string;
  workShift?: string;
  experienceId?: string;
  experience: string;
  experienceSlug: string;
  salaryMin?: number;
  salaryMax?: number;
  salaryRange: string;
  openings?: number;
  internshipDurationMonths?: number | null;
  isFree?: boolean;
  skills: string[];
  requiredSkills?: { id: string; name: string }[];
  matchScore: number;
  postedDate: string;
  isVerified: boolean;
  canApply?: boolean;
  viewsCount?: number;
  applicationsCount?: number;
  description?: string;
  responsibilities?: string;
  educationLevel?: string;
  educationSpecialization?: string;
  englishProficiency?: string;
  isWalkIn?: boolean;
  applicationDeadline?: string;
  department?: string;
}

export interface JobsQueryResponse {
  jobs: Job[];
  totalJobs: number;
  page: number;
  totalPages: number;
  activeFilters: {
    role?: string;
    city?: string;
    jobType?: string;
    experience?: string;
  };
}

/**
 * Format salary into clean Indian currency strings
 */
export function formatSalary(
  min?: number | string | null,
  max?: number | string | null,
  currency?: { code?: string } | null
): string {
  const currSymbol = currency?.code === "USD" ? "$" : "₹";
  const numMin = min ? Math.round(Number(min)) : 0;
  const numMax = max ? Math.round(Number(max)) : 0;

  if (!numMin && !numMax) return "";

  const isMonthly = (numMin > 0 && numMin < 150000) || (numMax > 0 && numMax < 150000);
  const period = isMonthly ? "/ mo" : "/ yr";

  const formatSingle = (val: number) => {
    if (isMonthly) {
      if (val >= 1000) {
        return `${currSymbol}${Math.round(val / 1000)}k`;
      }
      return `${currSymbol}${val.toLocaleString("en-IN")}`;
    }
    if (val >= 100000) {
      const inLakhs = (val / 100000).toFixed(val % 100000 === 0 ? 0 : 1);
      return `${currSymbol}${inLakhs}L`;
    }
    return `${currSymbol}${val.toLocaleString("en-IN")}`;
  };

  if (numMin && numMax) {
    return `${formatSingle(numMin)} - ${formatSingle(numMax)} ${period}`;
  }
  if (numMin) return `From ${formatSingle(numMin)} ${period}`;
  return `Up to ${formatSingle(numMax)} ${period}`;
}

/**
 * Clean noisy backend skill labels like "Communication | Soft Skill" -> "Communication"
 */
export function cleanSkillName(name: string): string {
  if (!name) return "";
  return name.replace(/\s*\|\s*.*$/g, "").trim();
}

/**
 * Helper to extract UUID from a SEO slug string
 */
export function extractJobId(slugOrId: string): string {
  if (!slugOrId) return "";
  const match = slugOrId.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
  return match ? match[0] : slugOrId;
}

/**
 * Generate a clean, keyword-rich SEO slug for a job posting
 */
export function generateJobSlug(title: string, company: string, city: string, id: string): string {
  const cleanStr = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const parts = [cleanStr(title), cleanStr(company), cleanStr(city)].filter(Boolean);
  const prefix = parts.join("-");
  return prefix ? `${prefix}-${id}` : id;
}

import { normalizeCitySlug } from "./city-normalizer";

/**
 * Helper to extract a clean City Name & City Slug from location data
 */
export function resolveCityFromLocation(cityNameRaw?: string, locationRaw?: string): { cityName: string; citySlug: string } {
  let cityName = cityNameRaw?.trim() || "";
  const locationStr = locationRaw?.trim() || "";

  if (!cityName && locationStr) {
    const locLower = locationStr.toLowerCase();
    if (locLower.includes("bengaluru") || locLower.includes("bangalore")) {
      cityName = "Bengaluru";
    } else if (locLower.includes("mumbai") || locLower.includes("bombay")) {
      cityName = "Mumbai";
    } else if (locLower.includes("delhi") || locLower.includes("ncr") || locLower.includes("noida") || locLower.includes("gurgaon") || locLower.includes("gurugram")) {
      cityName = "Delhi NCR";
    } else if (locLower.includes("hyderabad")) {
      cityName = "Hyderabad";
    } else if (locLower.includes("pune")) {
      cityName = "Pune";
    } else if (locLower.includes("chennai")) {
      cityName = "Chennai";
    } else if (locLower.includes("kolkata")) {
      cityName = "Kolkata";
    } else if (locLower.includes("ahmedabad")) {
      cityName = "Ahmedabad";
    } else if (locLower.includes("jaipur")) {
      cityName = "Jaipur";
    } else if (locLower.includes("lucknow") || locLower.includes("lko")) {
      cityName = "Lucknow";
    } else if (locLower.includes("remote") || locLower.includes("wfh")) {
      cityName = "Remote";
    } else {
      const parts = locationStr.split(",").map((p) => p.trim());
      cityName = parts.length > 1 ? parts[parts.length - 1] : locationStr;
    }
  }

  const rawSlug = (cityName || "india")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const citySlug = normalizeCitySlug(rawSlug);

  return { cityName, citySlug };
}

/**
 * Normalize backend JobListItem or JobDetail into a clean, uniform UI Job model
 * Strictly maps fields specified in jobs_browse.md
 */
export function normalizeJobItem(raw: JobListItem | JobDetail): Job {
  const { cityName, citySlug } = resolveCityFromLocation(raw.city?.name, raw.location);
  const stateName = typeof raw.state === "object" ? raw.state?.name : "";
  const locationStr = raw.location?.trim()
    ? raw.location.trim()
    : [cityName, stateName].filter(Boolean).join(", ");

  const roleName = raw.job_role?.name || raw.title;
  const roleSlug = roleName ? roleName.toLowerCase().replace(/[^a-z0-9]+/g, "-") : "";

  const rawSkills = [
    ...(raw.required_skills?.map((s) => s.name) || []),
    ...(raw.custom_skills || []),
  ].filter(Boolean);

  const cleanedSkills = Array.from(
    new Set(rawSkills.map(cleanSkillName).filter(Boolean))
  );

  // Experience level resolution
  const expObj = raw.experience_level as { id?: string; label?: string; name?: string } | null;
  const rawLabel = (expObj?.label || expObj?.name || "").replace(/[\uFFFD\u2013\u2014]/g, "-").trim();
  const minExp =
    typeof raw.experience_min_years === "number" && Number.isFinite(raw.experience_min_years) && raw.experience_min_years >= 0
      ? raw.experience_min_years
      : undefined;
  const maxExp =
    typeof raw.experience_max_years === "number" && Number.isFinite(raw.experience_max_years) && raw.experience_max_years >= 0
      ? raw.experience_max_years
      : undefined;

  let numericExpLabel = "";
  if (minExp === 0 && maxExp === 0) {
    numericExpLabel = "Fresher Only";
  } else if (minExp === 0 && maxExp !== undefined && maxExp > 0) {
    numericExpLabel = `0–${maxExp} years`;
  } else if (minExp !== undefined && minExp > 0) {
    if (maxExp === undefined || maxExp === 0 || maxExp < minExp) {
      numericExpLabel = `${minExp}+ years`;
    } else {
      numericExpLabel = `${minExp}–${maxExp} years`;
    }
  } else if (minExp === undefined && maxExp !== undefined && maxExp > 0) {
    numericExpLabel = `Up to ${maxExp} years`;
  } else {
    numericExpLabel = "Open to all";
  }
  const expLabel = rawLabel || numericExpLabel;
  let expSlug = "";
  if (expLabel && expLabel.toLowerCase() !== "open to all") {
    const expLower = expLabel.toLowerCase();
    if (expLower.includes("0-1") || expLower.includes("0-2") || expLower.includes("fresher") || expLower.includes("entry")) {
      expSlug = "freshers";
    } else if (expLower.includes("1-3") || expLower.includes("2-5") || expLower.includes("mid")) {
      expSlug = "mid-level";
    } else if (expLower.includes("5+") || expLower.includes("senior") || expLower.includes("lead")) {
      expSlug = "senior-level";
    }
  }

  const matchScore = typeof raw.compatibility_score === "number" ? raw.compatibility_score : 0;

  // Generate SEO-friendly slug
  const seoSlug = raw.slug || generateJobSlug(raw.title, raw.company_name || "", cityName || locationStr, raw.id);

  return {
    id: raw.id,
    slug: seoSlug,
    title: raw.title,
    company: raw.company_name || (raw as any).company?.company_name || "",
    companyId: (raw as any).company_id || (raw as any).company?.id,
    companyLogo: raw.company_logo || (raw as any).company?.company_logo,
    location: locationStr,
    cityId: raw.city?.id,
    cityName: cityName,
    citySlug,
    stateId: raw.state?.id,
    stateName: stateName || undefined,
    jobRoleId: raw.job_role?.id,
    roleName,
    roleSlug,
    roleCategoryId: raw.role_category?.id,
    roleCategoryName: raw.role_category?.name,
    jobTypeId: raw.job_type?.id,
    jobType: raw.job_type?.name || "",
    workModeId: raw.work_mode?.id,
    workMode: raw.work_mode?.name || "",
    workShiftId: raw.work_shift?.id,
    workShift: raw.work_shift?.name,
    experienceId: expObj?.id,
    experience: expLabel,
    experienceSlug: expSlug,
    salaryMin: raw.salary_min != null ? Number(raw.salary_min) : undefined,
    salaryMax: raw.salary_max != null ? Number(raw.salary_max) : undefined,
    salaryRange: formatSalary(raw.salary_min, raw.salary_max, raw.currency),
    openings: raw.number_of_openings ?? undefined,
    isFree: raw.is_free_for_candidates,
    skills: cleanedSkills,
    requiredSkills: raw.required_skills || [],
    matchScore,
    postedDate: raw.published_at || raw.created_at || "",
    internshipDurationMonths: raw.internship_duration_months ?? null,
    isVerified: Boolean(
      raw.badge_active ??
      raw.is_verified ??
      raw.isVerified
    ),
    canApply: raw.can_apply,
    viewsCount: raw.views_count,
    applicationsCount: raw.applications_count,
    description: "description" in raw ? raw.description : undefined,
    responsibilities: "responsibilities" in raw ? raw.responsibilities : undefined,
    educationLevel:
      "education_level" in raw && raw.education_level
        ? typeof raw.education_level === "object"
          ? raw.education_level.name
          : String(raw.education_level)
        : undefined,
    educationSpecialization: "education_specialization" in raw ? raw.education_specialization || undefined : undefined,
    englishProficiency: "english_proficiency" in raw ? raw.english_proficiency || undefined : undefined,
    isWalkIn: "is_walk_in" in raw ? Boolean(raw.is_walk_in) : false,
    applicationDeadline: "application_deadline" in raw ? raw.application_deadline || undefined : undefined,
    department: raw.role_category?.name || raw.job_role?.name || undefined,
  };
}

/**
 * Public Job fetching adapter querying the live Hirance API directly
 */
export async function getJobs(params: {
  roleSlug?: string;
  roleId?: string;
  categoryId?: string;
  companyId?: string;
  citySlug?: string;
  cityId?: string;
  stateId?: string;
  experienceSlug?: string;
  experienceId?: string;
  experienceMinYears?: number;
  experienceMaxYears?: number;
  jobType?: string;
  jobTypeId?: string;
  workMode?: string;
  workModeId?: string;
  workShift?: string;
  workShiftId?: string;
  salaryRangeId?: string;
  minSalary?: number;
  maxSalary?: number;
  skills?: string;
  isFreeForCandidates?: boolean;
  search?: string;
  page?: number;
  limit?: number;
  ordering?: JobSearchParams["ordering"];
}): Promise<JobsQueryResponse> {
  const page = params.page || 1;
  const limit = params.limit || 12;

  try {
    let effectiveCityId = params.cityId;
    let citySearchText = "";

    // 1. Precise City Resolution: If citySlug is specified but cityId is missing, inspect live public jobs to resolve city ID
    if (params.citySlug && params.citySlug !== "all" && !effectiveCityId) {
      const allJobsRes = await apiFetchJobs({ page_size: 100 }, { revalidate: 60 });
      if (allJobsRes && Array.isArray(allJobsRes.data)) {
        for (const rawJob of allJobsRes.data) {
          const titleLower = (rawJob.title || "").toLowerCase().trim();
          if (titleLower === "new" || titleLower === "test" || titleLower === "demo" || titleLower.length < 2) {
            continue;
          }
          const { citySlug: itemSlug } = resolveCityFromLocation(rawJob.city?.name, rawJob.location);
          if (itemSlug === params.citySlug && rawJob.city?.id) {
            effectiveCityId = rawJob.city.id;
            break;
          }
        }
      }
      if (!effectiveCityId) {
        citySearchText = params.citySlug.replace(/-/g, " ");
      }
    }

    const searchTerms = [
      params.search,
      params.roleSlug ? params.roleSlug.replace(/-/g, " ") : undefined,
      citySearchText || undefined,
    ]
      .filter(Boolean)
      .join(" ");

    let effectiveExpId = params.experienceId;
    if (!effectiveExpId && params.experienceSlug) {
      try {
        const ranges = await fetchExperienceRanges();
        const matched = ranges.find(
          (r) =>
            r.id === params.experienceSlug ||
            (params.experienceSlug === "freshers" &&
              (r.label.toLowerCase().includes("fresher") || Number(r.min_experience) === 0))
        );
        if (matched) effectiveExpId = matched.id;
      } catch {
        // Fallback silently if masterdata fetch fails
      }
    }

    // Resolve min_salary and max_salary amounts from salaryRangeId if not directly supplied
    let resolvedMinSalary = params.minSalary;
    let resolvedMaxSalary = params.maxSalary;

    if (params.salaryRangeId && (resolvedMinSalary === undefined || resolvedMaxSalary === undefined)) {
      try {
        const ranges = await fetchSalaryRanges();
        const matched = ranges.find((r) => r.id === params.salaryRangeId || r.label === params.salaryRangeId);
        if (matched) {
          if (matched.min_salary != null && Number(matched.min_salary) > 0) {
            resolvedMinSalary = Math.round(Number(matched.min_salary));
          }
          if (matched.max_salary != null && Number(matched.max_salary) > 0) {
            resolvedMaxSalary = Math.round(Number(matched.max_salary));
          }
        }
      } catch {
        // Fallback silently if masterdata fetch fails
      }

      if (resolvedMinSalary === undefined && resolvedMaxSalary === undefined) {
        if (params.salaryRangeId === "sal-1") resolvedMaxSalary = 25000;
        else if (params.salaryRangeId === "sal-2") { resolvedMinSalary = 25000; resolvedMaxSalary = 50000; }
        else if (params.salaryRangeId === "sal-3") { resolvedMinSalary = 50000; resolvedMaxSalary = 100000; }
        else if (params.salaryRangeId === "sal-4") { resolvedMinSalary = 100000; }
      }
    }

    const apiParams: JobSearchParams = {
      page,
      page_size: limit,
      company_id: params.companyId || undefined,
      category_id: params.categoryId || undefined,
      job_role: params.roleId || undefined,
      city: effectiveCityId || undefined,
      state: params.stateId || undefined,
      job_type: params.jobTypeId || params.jobType || undefined,
      work_mode: params.workModeId || params.workMode || undefined,
      work_shift: params.workShiftId || params.workShift || undefined,
      experience_level: effectiveExpId || undefined,
      experience_min_years: params.experienceMinYears,
      experience_max_years: params.experienceMaxYears,
      min_salary: resolvedMinSalary != null ? Math.round(Number(resolvedMinSalary)) : undefined,
      max_salary: resolvedMaxSalary != null ? Math.round(Number(resolvedMaxSalary)) : undefined,
      skills: params.skills || undefined,
      is_free_for_candidates: params.isFreeForCandidates,
      search: searchTerms || undefined,
      ordering:
        params.ordering && params.ordering !== "relevance"
          ? params.ordering
          : searchTerms
          ? "relevance"
          : "-published_at",
    };

    const response = await apiFetchJobs(apiParams, { revalidate: 60 });

    if (response && response.success && Array.isArray(response.data) && response.data.length > 0) {
      const validRawJobs = response.data.filter((rawJob) => {
        const titleLower = (rawJob.title || "").toLowerCase().trim();
        return titleLower !== "new" && titleLower !== "test" && titleLower !== "demo" && titleLower.length >= 2;
      });

      if (validRawJobs.length > 0) {
        const normalizedJobs = validRawJobs.map(normalizeJobItem);
        const totalCount = response.pagination?.count || normalizedJobs.length;
        const totalPages = response.pagination?.total_pages || Math.max(1, Math.ceil(totalCount / limit));

        return {
          jobs: normalizedJobs,
          totalJobs: totalCount,
          page: response.pagination?.current_page ?? page,
          totalPages,
          activeFilters: {
            role: params.roleSlug,
            city: params.citySlug,
            jobType: params.jobType,
            experience: params.experienceSlug,
          },
        };
      }
    }

    // 2. Comprehensive Fallback for City Slugs (handles both city relation & location text matches)
    if (params.citySlug && params.citySlug !== "all") {
      const allJobsRes = await apiFetchJobs({ page_size: 100 }, { revalidate: 60 });
      if (allJobsRes && Array.isArray(allJobsRes.data)) {
        const matchingRawJobs = allJobsRes.data.filter((rawJob) => {
          const titleLower = (rawJob.title || "").toLowerCase().trim();
          if (titleLower === "new" || titleLower === "test" || titleLower === "demo" || titleLower.length < 2) {
            return false;
          }
          const { citySlug: itemSlug } = resolveCityFromLocation(rawJob.city?.name, rawJob.location);
          return itemSlug === params.citySlug;
        });

        if (matchingRawJobs.length > 0) {
          const normalized = matchingRawJobs.map(normalizeJobItem);
          const startIdx = (page - 1) * limit;
          const paginated = normalized.slice(startIdx, startIdx + limit);
          return {
            jobs: paginated,
            totalJobs: normalized.length,
            page,
            totalPages: Math.max(1, Math.ceil(normalized.length / limit)),
            activeFilters: {
              role: params.roleSlug,
              city: params.citySlug,
              jobType: params.jobType,
              experience: params.experienceSlug,
            },
          };
        }
      }
    }
  } catch (error) {
    console.error("Live jobs API error:", error);
  }

  return {
    jobs: [],
    totalJobs: 0,
    page: 1,
    totalPages: 1,
    activeFilters: {
      role: params.roleSlug,
      city: params.citySlug,
      jobType: params.jobType,
      experience: params.experienceSlug,
    },
  };
}

/**
 * Fetch a single job detail by ID or Slug strictly from live API
 */
export async function getJobById(slugOrId: string): Promise<Job | null> {
  const cleanId = extractJobId(slugOrId);
  console.log('[getJobById] Input:', slugOrId);
  console.log('[getJobById] Extracted ID:', cleanId);
  
  if (!cleanId) {
    console.error('[getJobById] No valid ID extracted from:', slugOrId);
    return null;
  }

  try {
    console.log('[getJobById] Fetching job detail for ID:', cleanId);
    const detail = await apiFetchJobDetail(cleanId, { revalidate: 120 });
    console.log('[getJobById] API Response:', detail ? 'Job found' : 'No job data');
    
    if (detail) {
      const normalized = normalizeJobItem(detail);
      console.log('[getJobById] Normalized job:', normalized?.title || 'Unknown');
      return normalized;
    }
  } catch (error) {
    console.error(`[getJobById] Error for ${cleanId}:`, error);
  }

  console.warn('[getJobById] Returning null for:', cleanId);
  return null;
}

/**
 * Fetch 2-3 related jobs by role or city to show in the sidebar
 */
export async function getRelatedJobs(currentJob: Job, limit: number = 3): Promise<Job[]> {
  try {
    let matches: Job[] = [];

    // 1. Try matching role + city
    if (currentJob.jobRoleId || currentJob.cityId) {
      const res = await getJobs({
        roleId: currentJob.jobRoleId,
        cityId: currentJob.cityId,
        limit: limit + 2,
      });
      matches = res.jobs.filter((j) => j.id !== currentJob.id);
    }

    if (matches.length >= limit) {
      return matches.slice(0, limit);
    }

    // 2. Fallback by role only (if roleId is available)
    if (currentJob.jobRoleId) {
      const fallbackRes = await getJobs({
        roleId: currentJob.jobRoleId,
        limit: limit + 2,
      });
      const roleMatches = fallbackRes.jobs.filter(
        (j) => j.id !== currentJob.id && !matches.some((m) => m.id === j.id)
      );
      matches = [...matches, ...roleMatches];
    }

    if (matches.length >= limit) {
      return matches.slice(0, limit);
    }

    // 3. Fallback to general/usual active jobs if no role-specific jobs found
    const generalRes = await getJobs({
      limit: limit + 4,
    });
    const generalMatches = generalRes.jobs.filter(
      (j) => j.id !== currentJob.id && !matches.some((m) => m.id === j.id)
    );
    matches = [...matches, ...generalMatches];

    return matches.slice(0, limit);
  } catch (error) {
    console.error("getRelatedJobs error:", error);
    return [];
  }
}

