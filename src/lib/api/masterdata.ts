import { apiClient } from "./client";
import { ApiResponse } from "@/types/api";
import {
  Currency,
  SalaryRange,
  Country,
  State,
  City,
  ExperienceRange,
  EducationLevel,
  JobType,
  WorkMode,
  WorkShift,
  Industry,
  SkillCategory,
  Skill,
  RoleCategory,
  JobRole,
} from "@/types/masterdata";

/**
 * Fetch all supported currencies
 */
export async function fetchCurrencies(): Promise<Currency[]> {
  try {
    const res = await apiClient<ApiResponse<Currency[]>>("/masterdata/currencies/", {
      revalidate: 86400, // 24 hours
    });
    return res.data || [];
  } catch (error) {
    console.error("fetchCurrencies error:", error);
    return [
      { id: "curr-inr", code: "INR", name: "Indian Rupee" },
      { id: "curr-usd", code: "USD", name: "US Dollar" },
    ];
  }
}

/**
 * Fetch salary ranges
 */
export async function fetchSalaryRanges(): Promise<SalaryRange[]> {
  try {
    const res = await apiClient<ApiResponse<SalaryRange[]>>("/masterdata/salary-ranges/", {
      revalidate: 86400,
    });
    return res.data || [];
  } catch (error) {
    console.error("fetchSalaryRanges error:", error);
    return [];
  }
}

/**
 * Fetch countries
 */
export async function fetchCountries(): Promise<Country[]> {
  try {
    const res = await apiClient<ApiResponse<Country[]>>("/masterdata/countries/", {
      revalidate: 86400,
    });
    return res.data || [];
  } catch (error) {
    console.error("fetchCountries error:", error);
    return [{ id: "country-in", name: "India" }];
  }
}

/**
 * Fetch states (optionally filtered by country_id)
 */
export async function fetchStates(countryId?: string): Promise<State[]> {
  try {
    const res = await apiClient<ApiResponse<State[]>>("/masterdata/states/", {
      params: countryId ? { country_id: countryId } : undefined,
      revalidate: 86400,
    });
    return res.data || [];
  } catch (error) {
    console.error("fetchStates error:", error);
    return [];
  }
}

/**
 * Fetch cities (optionally filtered by state_id)
 */
export async function fetchCities(stateId?: string): Promise<City[]> {
  try {
    const res = await apiClient<ApiResponse<City[]>>("/masterdata/cities/", {
      params: stateId ? { state_id: stateId } : undefined,
      revalidate: 86400,
    });
    return res.data || [];
  } catch (error) {
    console.warn("fetchCities error:", error);
    return [];
  }
}

/**
 * Fetch experience ranges
 */
export async function fetchExperienceRanges(): Promise<ExperienceRange[]> {
  try {
    const res = await apiClient<ApiResponse<ExperienceRange[]>>("/masterdata/experience-ranges/", {
      revalidate: 86400,
    });
    return res.data || [];
  } catch (error) {
    console.error("fetchExperienceRanges error:", error);
    return [];
  }
}

/**
 * Fetch education levels
 */
export async function fetchEducationList(): Promise<EducationLevel[]> {
  try {
    const res = await apiClient<ApiResponse<EducationLevel[]>>("/masterdata/education_list/", {
      revalidate: 86400,
    });
    return res.data || [];
  } catch (error) {
    console.error("fetchEducationList error:", error);
    return [];
  }
}

/**
 * Fetch job types (Full-Time, Part-Time, Remote, Internship, etc.)
 */
export async function fetchJobTypes(): Promise<JobType[]> {
  try {
    const res = await apiClient<ApiResponse<JobType[]>>("/masterdata/job-types/", {
      revalidate: 86400,
    });
    return res.data || [];
  } catch (error) {
    console.error("fetchJobTypes error:", error);
    return [];
  }
}

/**
 * Fetch work modes (On-site, Hybrid, Remote)
 */
export async function fetchWorkModes(): Promise<WorkMode[]> {
  try {
    const res = await apiClient<ApiResponse<WorkMode[]>>("/masterdata/work-modes/", {
      revalidate: 86400,
    });
    return res.data || [];
  } catch (error) {
    console.error("fetchWorkModes error:", error);
    return [];
  }
}

/**
 * Fetch work shifts
 */
export async function fetchWorkShifts(): Promise<WorkShift[]> {
  try {
    const res = await apiClient<ApiResponse<WorkShift[]>>("/masterdata/work-shifts/", {
      revalidate: 86400,
    });
    return res.data || [];
  } catch (error) {
    console.error("fetchWorkShifts error:", error);
    return [];
  }
}

/**
 * Fetch industries
 */
export async function fetchIndustries(): Promise<Industry[]> {
  try {
    const res = await apiClient<ApiResponse<Industry[]>>("/masterdata/industries/", {
      revalidate: 86400,
    });
    return res.data || [];
  } catch (error) {
    console.error("fetchIndustries error:", error);
    return [];
  }
}

/**
 * Fetch skill categories
 */
export async function fetchSkillCategories(): Promise<SkillCategory[]> {
  try {
    const res = await apiClient<ApiResponse<SkillCategory[]>>("/masterdata/skill-categories/", {
      revalidate: 86400,
    });
    return res.data || [];
  } catch (error) {
    console.error("fetchSkillCategories error:", error);
    return [];
  }
}

/**
 * Fetch skills (optionally filtered by category_id)
 */
export async function fetchSkills(categoryId?: string): Promise<Skill[]> {
  try {
    const res = await apiClient<ApiResponse<Skill[]>>("/masterdata/skills/", {
      params: categoryId ? { category_id: categoryId } : undefined,
      revalidate: 86400,
    });
    return res.data || [];
  } catch (error) {
    console.error("fetchSkills error:", error);
    return [];
  }
}

/**
 * Fetch recommended skills for a job role
 */
export async function fetchRecommendedSkills(roleId: string): Promise<Skill[]> {
  try {
    const res = await apiClient<ApiResponse<Skill[]>>("/masterdata/recommended-skills/", {
      params: { role_id: roleId },
      revalidate: 86400,
    });
    return res.data || [];
  } catch (error) {
    console.error("fetchRecommendedSkills error:", error);
    return [];
  }
}

/**
 * Fetch role categories
 */
export async function fetchRoleCategories(): Promise<RoleCategory[]> {
  try {
    const res = await apiClient<ApiResponse<RoleCategory[]>>("/masterdata/role-categories/", {
      revalidate: 86400,
    });
    return res.data || [];
  } catch (error) {
    console.error("fetchRoleCategories error:", error);
    return [];
  }
}

/**
 * Fetch job roles (optionally filtered by category_id)
 */
export async function fetchJobRoles(categoryId?: string): Promise<JobRole[]> {
  try {
    const res = await apiClient<ApiResponse<JobRole[]>>("/masterdata/job-roles/", {
      params: categoryId ? { category_id: categoryId } : undefined,
      revalidate: 86400,
    });
    return res.data || [];
  } catch (error) {
    console.error("fetchJobRoles error:", error);
    return [];
  }
}
