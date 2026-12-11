import {
  fetchJobs as apiFetchJobs,
  fetchJobDetail as apiFetchJobDetail,
  fetchPublicJobs,
  fetchPublicJobDetail,
} from "@/lib/api/jobs";
import {
  fetchCities,
  fetchExperienceRanges,
  fetchJobRoles,
  fetchJobTypes,
  fetchRoleCategories,
  fetchWorkModes,
  fetchWorkShifts,
} from "@/lib/api/masterdata";
import {
  JobListItem,
  JobDetail,
  JobSearchParams,
  PublicJobDetail,
  PublicJobListItem,
} from "@/types/jobs";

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
  const expLabel = rawLabel || "Open to All";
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

function formatPublicExperience(minYears: number | null, maxYears: number | null): string {
  if (minYears == null && maxYears == null) return "Open to All";
  if (minYears === 0 && maxYears != null && maxYears <= 1) return "Fresher";
  if (minYears != null && maxYears != null) return `${minYears}-${maxYears} Yrs`;
  if (minYears != null) return `${minYears}+ Yrs`;
  return `Up to ${maxYears} Yrs`;
}

function getExperienceSlug(minYears: number | null, maxYears: number | null): string {
  if (minYears === 0 && maxYears != null && maxYears <= 1) return "freshers";
  if (minYears != null && minYears >= 5) return "senior-level";
  if (minYears != null && minYears >= 1) return "mid-level";
  return "";
}

function normalizePublicListItem(raw: PublicJobListItem): Job {
  const { cityName, citySlug } = resolveCityFromLocation(undefined, raw.location);
  const salaryMin = raw.salary.min == null ? undefined : Number(raw.salary.min);
  const salaryMax = raw.salary.max == null ? undefined : Number(raw.salary.max);

  return {
    id: raw.id,
    slug: raw.slug,
    title: raw.title,
    company: raw.company_name || "",
    companyLogo: raw.company_logo || null,
    location: raw.location || "",
    cityName,
    citySlug,
    roleName: raw.title,
    roleSlug: raw.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    jobType: "",
    experience: formatPublicExperience(raw.experience.min_years, raw.experience.max_years),
    experienceSlug: getExperienceSlug(raw.experience.min_years, raw.experience.max_years),
    salaryMin,
    salaryMax,
    salaryRange: formatSalary(salaryMin, salaryMax, { code: raw.salary.currency || undefined }),
    skills: [...raw.skills.required, ...raw.skills.additional, ...raw.skills.custom],
    matchScore: 0,
    postedDate: raw.published_at || "",
    isVerified: false,
  };
}

function normalizePublicDetail(raw: PublicJobDetail): Job {
  const { cityName, citySlug } = resolveCityFromLocation(undefined, raw.location);
  const salaryMin = raw.salary_min == null ? undefined : Number(raw.salary_min);
  const salaryMax = raw.salary_max == null ? undefined : Number(raw.salary_max);
  const educationLevel = typeof raw.education_level === "string"
    ? raw.education_level
    : raw.education_level?.level || raw.education_level?.name || "";
  const requiredSkills = raw.required_skills || [];
  const skills = [
    ...requiredSkills.map((skill) => skill.name),
    ...(raw.additional_skills || []).map((skill) => skill.name),
    ...(raw.custom_skills || []),
  ];

  return {
    id: raw.id,
    slug: raw.slug,
    title: raw.title,
    company: raw.company_name || raw.company?.company_name || "",
    companyId: raw.company?.id,
    companyLogo: raw.company_logo || raw.company?.company_logo || null,
    location: raw.location || "",
    cityName,
    citySlug,
    jobRoleId: raw.job_role?.id,
    roleName: raw.job_role?.name || raw.title,
    roleSlug: (raw.job_role?.name || raw.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    roleCategoryId: raw.role_category?.id,
    roleCategoryName: raw.role_category?.name,
    jobTypeId: raw.job_type?.id,
    jobType: raw.job_type?.name || "",
    workModeId: raw.work_mode?.id,
    workMode: raw.work_mode?.name || "",
    workShiftId: raw.work_shift?.id,
    workShift: raw.work_shift?.name,
    experience: formatPublicExperience(raw.experience_min_years, raw.experience_max_years),
    experienceSlug: getExperienceSlug(raw.experience_min_years, raw.experience_max_years),
    salaryMin,
    salaryMax,
    salaryRange: formatSalary(salaryMin, salaryMax, raw.currency),
    openings: raw.number_of_openings,
    isFree: raw.is_free_for_candidates,
    skills,
    requiredSkills,
    matchScore: raw.compatibility_score || 0,
    postedDate: raw.published_at || raw.created_at || "",
    isVerified: Boolean(raw.badge_active),
    canApply: raw.can_apply,
    viewsCount: raw.views_count,
    applicationsCount: raw.applications_count,
    description: raw.description || "",
    responsibilities: raw.responsibilities || undefined,
    educationLevel: educationLevel || undefined,
    educationSpecialization: raw.education_specialization || undefined,
    englishProficiency: raw.english_proficiency || undefined,
    isWalkIn: Boolean(raw.is_walk_in),
    applicationDeadline: raw.application_deadline || undefined,
    department: raw.role_category?.name || raw.job_role?.name || undefined,
  };
}

/**
 * Public Job fetching adapter querying the live Hirance API directly
 */
export async function getJobs(params: {
  categoryId?: string;
  roleSlug?: string;
  roleId?: string;
  citySlug?: string;
  cityId?: string;
  stateId?: string;
  experienceSlug?: string;
  experienceId?: string;
  jobType?: string;
  jobTypeId?: string;
  workMode?: string;
  workModeId?: string;
  workShift?: string;
  workShiftId?: string;
  minSalary?: number;
  maxSalary?: number;
  skills?: string;
  isFreeForCandidates?: boolean;
  search?: string;
  page?: number;
  limit?: number;
  ordering?: string;
}): Promise<JobsQueryResponse> {
  const page = Math.max(1, params.page || 1);
  const limit = Math.min(100, Math.max(1, params.limit || 12));
  const toSlug = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const isUuid = (value?: string): value is string =>
    Boolean(value && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value));

  try {
    const needsRoles = Boolean(params.roleSlug || (params.roleId && !isUuid(params.roleId)));
    const needsCategories = Boolean(params.categoryId && !isUuid(params.categoryId));
    const needsCities = Boolean((params.citySlug && params.citySlug !== "all" && !params.cityId) || (params.cityId && !isUuid(params.cityId)));
    const needsModes = Boolean((params.workMode && !isUuid(params.workMode)) || (params.workModeId && !isUuid(params.workModeId)));
    const needsTypes = Boolean((params.jobType && !isUuid(params.jobType)) || (params.jobTypeId && !isUuid(params.jobTypeId)));
    const needsShifts = Boolean((params.workShift && !isUuid(params.workShift)) || (params.workShiftId && !isUuid(params.workShiftId)));
    const needsExperiences = Boolean(params.experienceId || params.experienceSlug);
    const [roles, categories, cities, modes, types, shifts, experienceRanges] = await Promise.all([
      needsRoles ? fetchJobRoles() : Promise.resolve([]),
      needsCategories ? fetchRoleCategories() : Promise.resolve([]),
      needsCities ? fetchCities() : Promise.resolve([]),
      needsModes ? fetchWorkModes() : Promise.resolve([]),
      needsTypes ? fetchJobTypes() : Promise.resolve([]),
      needsShifts ? fetchWorkShifts() : Promise.resolve([]),
      needsExperiences ? fetchExperienceRanges() : Promise.resolve([]),
    ]);

    const resolveOptionId = <T extends { id: string; name: string }>(
      options: T[],
      value: string | undefined,
      matches: (option: T) => boolean
    ) => options.find((option) => option.id === value || toSlug(option.name) === toSlug(value || "") || matches(option))?.id;

    const searchTerms = [params.search?.trim()].filter((term): term is string => Boolean(term));
    let roleId = isUuid(params.roleId) ? params.roleId : undefined;
    const roleValue = roleId ? undefined : params.roleId || params.roleSlug;
    if (roleValue) {
      roleId = resolveOptionId(roles, roleValue, () => false);
      if (!isUuid(roleId)) searchTerms.push(roleValue.replace(/-/g, " "));
    }

    let categoryId = isUuid(params.categoryId) ? params.categoryId : undefined;
    if (!categoryId && params.categoryId) {
      categoryId = resolveOptionId(categories, params.categoryId, () => false);
    }

    let cityId = isUuid(params.cityId) ? params.cityId : undefined;
    const cityValue = cityId ? undefined : params.citySlug && params.citySlug !== "all" ? params.citySlug : params.cityId;
    if (cityValue) {
      cityId = cities.find((city) => toSlug(city.name) === toSlug(cityValue))?.id;
      if (!isUuid(cityId)) searchTerms.push(cityValue.replace(/-/g, " "));
    }

    const workModeValue = params.workModeId || params.workMode;
    let workModeId = isUuid(workModeValue) ? workModeValue : undefined;
    if (!workModeId && workModeValue) {
      const modeValue = toSlug(workModeValue).replace(/-jobs$/, "");
      workModeId = resolveOptionId(modes, modeValue, (mode) =>
        (modeValue.includes("remote") || modeValue.includes("home"))
          ? /remote|home/i.test(mode.name)
          : modeValue.includes("field")
            ? /field/i.test(mode.name)
            : modeValue.includes("office") || modeValue.includes("onsite")
              ? /office|onsite|on-site/i.test(mode.name)
              : false
      );
    }

    const jobTypeValue = params.jobTypeId || params.jobType;
    let jobTypeId = isUuid(jobTypeValue) ? jobTypeValue : undefined;
    if (!jobTypeId && jobTypeValue) {
      const typeValue = toSlug(jobTypeValue).replace(/-jobs$/, "");
      jobTypeId = resolveOptionId(types, typeValue, (type) => typeValue.includes(toSlug(type.name)));
    }

    const workShiftValue = params.workShiftId || params.workShift;
    let workShiftId = isUuid(workShiftValue) ? workShiftValue : undefined;
    if (!workShiftId && workShiftValue) {
      const shiftValue = toSlug(workShiftValue).replace(/-jobs$/, "");
      workShiftId = resolveOptionId(shifts, shiftValue, (shift) => shiftValue.includes(toSlug(shift.name)));
    }

    const experienceValue = params.experienceId || params.experienceSlug;
    const experienceRange = experienceRanges.find((range) =>
      range.id === experienceValue ||
      toSlug(range.label) === toSlug(experienceValue || "") ||
      ((experienceValue === "freshers" || experienceValue?.includes("fresher")) &&
        (range.label.toLowerCase().includes("fresher") || Number(range.min_experience) === 0))
    );
    const experienceMin = experienceRange
      ? Number(experienceRange.min_experience)
      : experienceValue && isUuid(experienceValue)
        ? undefined
        : experienceValue === "freshers" || experienceValue?.includes("fresher")
          ? 0
          : undefined;
    const experienceMax = experienceRange
      ? Number(experienceRange.max_experience)
      : experienceValue === "freshers" || experienceValue?.includes("fresher")
        ? 1
        : undefined;

    let minSalary = params.minSalary;
    let maxSalary = params.maxSalary;

    const validSkillIds = (params.skills || "").split(",").map((id) => id.trim()).filter(isUuid);
    const allowedOrdering = new Set(["published_at", "-published_at", "created_at", "-created_at"]);
    const ordering = params.ordering && allowedOrdering.has(params.ordering)
      ? params.ordering as "published_at" | "-published_at" | "created_at" | "-created_at"
      : "-published_at";

    const response = await fetchPublicJobs({
      category_id: isUuid(categoryId) ? categoryId : undefined,
      job_role: isUuid(roleId) ? roleId : undefined,
      city: isUuid(cityId) ? cityId : undefined,
      state: isUuid(params.stateId) ? params.stateId : undefined,
      job_type: isUuid(jobTypeId) ? jobTypeId : undefined,
      work_mode: isUuid(workModeId) ? workModeId : undefined,
      work_shift: isUuid(workShiftId) ? workShiftId : undefined,
      experience_min_years: experienceMin,
      experience_max_years: experienceMax,
      min_salary: minSalary != null ? Math.round(Number(minSalary)) : undefined,
      max_salary: maxSalary != null ? Math.round(Number(maxSalary)) : undefined,
      skills: validSkillIds.length ? validSkillIds.join(",") : undefined,
      is_free_for_candidates: params.isFreeForCandidates ? true : undefined,
      search: searchTerms.length ? searchTerms.join(" ") : undefined,
      ordering,
      page,
      page_size: limit,
    }, { revalidate: 60 });

    const jobs = response.data.map(normalizePublicListItem);
    const totalJobs = response.pagination?.count ?? jobs.length;
    return {
      jobs,
      totalJobs,
      page: response.pagination?.current_page ?? page,
      totalPages: response.pagination?.total_pages ?? Math.max(1, Math.ceil(totalJobs / limit)),
      activeFilters: {
        role: params.roleSlug,
        city: params.citySlug,
        jobType: params.jobType,
        experience: params.experienceSlug,
      },
    };
  } catch (error) {
    console.error("Public jobs API error:", error);
    return {
      jobs: [],
      totalJobs: 0,
      page,
      totalPages: 1,
      activeFilters: {
        role: params.roleSlug,
        city: params.citySlug,
        jobType: params.jobType,
        experience: params.experienceSlug,
      },
    };
  }
}

/**
 * Fetch a single job detail by ID or Slug strictly from live API
 */
export async function getJobById(slugOrId: string): Promise<Job | null> {
  if (!slugOrId) return null;

  const publicDetail = await fetchPublicJobDetail(slugOrId, { revalidate: 120 });
  if (publicDetail) return normalizePublicDetail(publicDetail);

  const cleanId = extractJobId(slugOrId);
  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cleanId);
  if (isUuid) {
    const legacyDetail = await apiFetchJobDetail(cleanId, { revalidate: 120 });
    if (legacyDetail) return normalizeJobItem(legacyDetail);
  }

  // Older job links may end with an 8-character ID suffix instead of the
  // exact public slug. Resolve that alias against public cards, then fetch the
  // full record using its UUID.
  const shortId = slugOrId.match(/([0-9a-f]{8})$/i)?.[1]?.toLowerCase();
  if (!shortId) return null;

  const searchSlug = slugOrId.replace(/-[0-9a-f]{8}$/i, "");
  const slugParts = searchSlug.split("-").filter(Boolean);
  const searchQueries = Array.from(new Set([
    slugParts.join(" "),
    slugParts.slice(-2).join(" "),
    slugParts.slice(-3).join(" "),
  ].filter((query) => query.length >= 3)));
  if (searchQueries.length === 0) return null;

  const [latestJobs, ...searchResults] = await Promise.all([
    fetchPublicJobs({ page: 1, page_size: 100 }, { revalidate: 60 }),
    ...searchQueries.map((search) =>
      fetchPublicJobs({ search, page: 1, page_size: 100 }, { revalidate: 60 })
    ),
  ]);
  const matchingJobsById = new Map<string, PublicJobListItem>();
  for (const job of [...latestJobs.data, ...searchResults.flatMap((result) => result.data)]) {
    matchingJobsById.set(job.id, job);
  }
  const matchingJobs = Array.from(matchingJobsById.values());
  const requestedTokens = searchSlug.toLowerCase().split(/[^a-z0-9]+/).filter((token) => token.length > 1);
  const scoreMatch = (job: PublicJobListItem) => {
    const cardText = `${job.slug} ${job.company_name} ${job.title}`.toLowerCase();
    return requestedTokens.filter((token) => cardText.includes(token)).length;
  };
  const exactSlugMatch = matchingJobs.find((job) => job.slug.toLowerCase() === slugOrId.toLowerCase());
  const shortIdMatch = shortId
    ? matchingJobs.find((job) => job.id.replace(/-/g, "").toLowerCase().includes(shortId))
    : undefined;
  const rankedMatches = matchingJobs
    .map((job) => ({ job, score: scoreMatch(job) }))
    .filter((match) => match.score >= 2)
    .sort((a, b) => b.score - a.score);
  const bestMatchIsUnique = rankedMatches.length > 0 &&
    (rankedMatches.length === 1 || rankedMatches[0].score > rankedMatches[1].score);
  const matchingJob = exactSlugMatch || shortIdMatch || (bestMatchIsUnique ? rankedMatches[0].job : undefined);
  if (!matchingJob) return null;

  const detailById = await apiFetchJobDetail(matchingJob.id, { revalidate: 120 });
  if (detailById) return normalizeJobItem(detailById);

  const detailByCanonicalSlug = await fetchPublicJobDetail(matchingJob.slug, { revalidate: 120 });
  return detailByCanonicalSlug
    ? normalizePublicDetail(detailByCanonicalSlug)
    : normalizePublicListItem(matchingJob);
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

