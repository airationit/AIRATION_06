export const EXPERIENCE_FILTERS = [
  { id: "freshers", label: "Fresher", min: 0, max: 0 },
  { id: "exp-0-1", label: "0–1 Year", min: 0, max: 1 },
  { id: "exp-1-2", label: "1–2 Years", min: 1, max: 2 },
  { id: "exp-2-5", label: "2–5 Years", min: 2, max: 5 },
  { id: "exp-5-10", label: "5–10 Years", min: 5, max: 10 },
  { id: "exp-10+", label: "10+ Years", min: 10, max: undefined },
] as const;

export function formatExperienceYears(minimum: unknown, maximum: unknown): string {
  const min = typeof minimum === "number" && Number.isFinite(minimum) && minimum >= 0 ? minimum : undefined;
  const max = typeof maximum === "number" && Number.isFinite(maximum) && maximum >= 0 ? maximum : undefined;

  if (min === 0 && max === 0) return "Fresher Only";
  if (min === 0 && max !== undefined) return `Fresher to ${max} ${max === 1 ? "year" : "years"}`;
  if (min !== undefined && min > 0) {
    if (max === undefined || max === 0 || max < min) return `${min}+ years`;
    if (min === max) return `${min} ${min === 1 ? "year" : "years"}`;
    return `${min}–${max} years`;
  }
  if (max !== undefined && max > 0) return `Up to ${max} ${max === 1 ? "year" : "years"}`;
  return "Open to all";
}
