import { apiClient } from "./client";

/* ── Types ── */

export interface PlanFeature {
  key: string;
  value: string | number | boolean | null;
  description: string;
  included: boolean;
  is_unlimited: boolean;
}

export interface PlanValuedFeature {
  key: string;
  value: number;
  description: string;
  included: boolean;
  is_unlimited: boolean;
}

export interface EmployerPlanFeatures {
  features: PlanFeature[];
  valued_features: PlanValuedFeature[];
}

export interface SubscriptionPlan {
  id: string;
  plan_code: string;
  name: string;
  description: string;
  plan_type: "employer" | "candidate";
  billing_cycle: string;
  price: number;
  discounted_price: number;
  discount_percent: number;
  display_price: number;
  display_discounted_price: number;
  display_monthly_price: number;
  duration_label: string;
  currency: string;
  trial_days: number;
  validity_days: number | null;
  first_time_only: boolean;
  gst_inclusive: boolean;
  token_amount: number;
  bonus_token_amount: number;
  bonus_token_expiry_days: number | null;
  profile_unlock_token_cost: number;
  is_recommended: boolean;
  sort_order: number;
  features: EmployerPlanFeatures | PlanFeature[];
  is_active: boolean;
  is_public: boolean;
}

interface RawPlanResponseItem {
  id: string;
  plan_code: string;
  name: string;
  description: string;
  billing_cycle: string;
  validity_days: number | null;
  is_recommended: boolean;
  pricing?: {
    price: number;
    discounted_price: number | null;
    currency: string;
    gst_inclusive: boolean;
  };
  tokens?: {
    base: number;
    bonus: number;
    bonus_expiry_days: number | null;
    profile_unlock_cost: number;
  };
  limits?: {
    shortlist_candidates: number;
    active_jobs: number;
  };
  // Legacy flat fields (optional fallback)
  plan_type?: "employer" | "candidate";
  price?: number;
  discounted_price?: number;
  discount_percent?: number;
  display_price?: number;
  display_discounted_price?: number;
  display_monthly_price?: number;
  duration_label?: string;
  currency?: string;
  trial_days?: number;
  first_time_only?: boolean;
  gst_inclusive?: boolean;
  token_amount?: number;
  bonus_token_amount?: number;
  bonus_token_expiry_days?: number | null;
  profile_unlock_token_cost?: number;
  sort_order?: number;
  features?: EmployerPlanFeatures | PlanFeature[];
  is_active?: boolean;
  is_public?: boolean;
}

interface PlansResponse {
  success: boolean;
  message: string;
  data: RawPlanResponseItem[];
}

export interface EnterprisePlanRequestPayload {
  name: string;
  email: string;
  phone: string;
  company_name: string;
  company_size: string;
  hiring_count: number;
  message?: string;
}

interface EnterprisePlanRequestResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    status: string;
  };
}

/* ── API Functions ── */

function formatDurationLabel(validityDays: number | null): string {
  if (!validityDays) return "1 Month";
  if (validityDays >= 30) {
    const months = Math.round(validityDays / 30);
    return `${months} ${months === 1 ? "Month" : "Months"}`;
  }
  return `${validityDays} Days`;
}

function normalizePlan(raw: RawPlanResponseItem, index: number): SubscriptionPlan {
  const rawPrice = raw.pricing?.price ?? raw.price ?? 0;
  const rawDiscounted = raw.pricing?.discounted_price ?? raw.discounted_price ?? null;
  const displayPrice = raw.display_price ?? Math.round(rawPrice / 100);
  const displayDiscountedPrice =
    raw.display_discounted_price ?? (rawDiscounted != null ? Math.round(rawDiscounted / 100) : 0);

  return {
    id: raw.id,
    plan_code: raw.plan_code,
    name: raw.name,
    description: raw.description,
    plan_type: raw.plan_type ?? (raw.plan_code.startsWith("EMP_") ? "employer" : "candidate"),
    billing_cycle: raw.billing_cycle,
    price: rawPrice,
    discounted_price: rawDiscounted ?? 0,
    discount_percent: raw.discount_percent ?? 0,
    display_price: displayPrice,
    display_discounted_price: displayDiscountedPrice,
    display_monthly_price: raw.display_monthly_price ?? displayPrice,
    duration_label: raw.duration_label ?? formatDurationLabel(raw.validity_days),
    currency: raw.pricing?.currency ?? raw.currency ?? "INR",
    trial_days: raw.trial_days ?? 0,
    validity_days: raw.validity_days,
    first_time_only: raw.first_time_only ?? false,
    gst_inclusive: raw.pricing?.gst_inclusive ?? raw.gst_inclusive ?? false,
    token_amount: raw.tokens?.base ?? raw.token_amount ?? 0,
    bonus_token_amount: raw.tokens?.bonus ?? raw.bonus_token_amount ?? 0,
    bonus_token_expiry_days: raw.tokens?.bonus_expiry_days ?? raw.bonus_token_expiry_days ?? null,
    profile_unlock_token_cost: raw.tokens?.profile_unlock_cost ?? raw.profile_unlock_token_cost ?? 40,
    is_recommended: raw.is_recommended,
    sort_order: raw.sort_order ?? index,
    features:
      raw.features ??
      (raw.limits
        ? {
            features: [],
            valued_features: [
              {
                key: "job_posts_active",
                value: raw.limits.active_jobs,
                description: "Active job postings",
                included: raw.limits.active_jobs > 0,
                is_unlimited: false,
              },
              {
                key: "shortlist_candidates",
                value: raw.limits.shortlist_candidates,
                description: "Candidate shortlists per job",
                included: raw.limits.shortlist_candidates > 0,
                is_unlimited: false,
              },
            ],
          }
        : { features: [], valued_features: [] }),
    is_active: raw.is_active ?? true,
    is_public: raw.is_public ?? true,
  };
}

/**
 * Fetch all public subscription plans from the API.
 * Endpoint: GET /subscription/plans/
 */
export async function getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
  const res = await apiClient<PlansResponse>("/subscription/plans/", {
    revalidate: 3600, // revalidate every hour
  });
  return res.data.map(normalizePlan);
}

/**
 * Fetch only employer plans, sorted by sort_order.
 */
export async function getEmployerPlans(): Promise<SubscriptionPlan[]> {
  const plans = await getSubscriptionPlans();
  return plans
    .filter((p) => p.plan_type === "employer" && p.is_active && p.is_public)
    .sort((a, b) => a.sort_order - b.sort_order);
}

/**
 * Submit a public request for a custom employer plan.
 * Endpoint: POST /api/v1/subscription/enterprise-requests/
 */
export async function submitEnterprisePlanRequest(
  payload: EnterprisePlanRequestPayload
): Promise<EnterprisePlanRequestResponse> {
  return apiClient<EnterprisePlanRequestResponse>(
    "/api/v1/subscription/enterprise-requests/",
    {
      method: "POST",
      body: JSON.stringify(payload),
      revalidate: false,
    }
  );
}
