export const EXPERIENCE_FILTERS = [
  { id: "freshers", label: "Fresher", min: 0, max: 0 },
  { id: "exp-0-1", label: "0–1 Year", min: 0, max: 1 },
  { id: "exp-1-2", label: "1–2 Years", min: 1, max: 2 },
  { id: "exp-2-5", label: "2–5 Years", min: 2, max: 5 },
  { id: "exp-5-10", label: "5–10 Years", min: 5, max: 10 },
  { id: "exp-10+", label: "10+ Years", min: 10, max: undefined },
] as const;

export function formatExperienceYears(
  minYears: number | string | null | undefined,
  maxYears: number | string | null | undefined,
): string {
  const toYears = (value: number | string | null | undefined) => {
    if (value == null || (typeof value === "string" && value.trim() === "")) return null;
    const years = Number(value);
    return Number.isFinite(years) && years >= 0 ? years : null;
  };

  const min = toYears(minYears) ?? 0;
  const max = toYears(maxYears);

  const yearLabel = (value: number) => (value === 1 ? "year" : "years");

  if (min === 0 && max === null) return "Open to all";
  if (min === 0 && max === 0) return "Fresher Only";
  if (max === null || max === 0) return `${min}+ ${yearLabel(min)}`;
  if (min > max) return "Invalid experience range";
  if (min === 0) return `Fresher to ${max} ${yearLabel(max)}`;
  if (min === max) return `${min} ${yearLabel(min)}`;
  return `${min}–${max} years`;
}
