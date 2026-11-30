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

interface PlansResponse {
  success: boolean;
  message: string;
  data: SubscriptionPlan[];
}

/* ── API Functions ── */

/**
 * Fetch all public subscription plans from the API.
 * Endpoint: GET /subscription/plans/
 */
export async function getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
  const res = await apiClient<PlansResponse>("/subscription/plans/", {
    revalidate: 3600, // revalidate every hour
  });
  return res.data;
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
