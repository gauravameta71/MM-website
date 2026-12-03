// Fictional reference data. Dates are calendar dates, not a live client schedule.
export const milestones = [
  { id: "design", project: "Northline", name: "Design approval", baseline: "2027-06-10", previous: "2027-06-14", current: "2027-06-17" },
  { id: "site", project: "Northline", name: "Site readiness", baseline: "2027-06-24", previous: "2027-06-27", current: "2027-06-29" },
  { id: "first-fix", project: "Civic Square", name: "First fix complete", baseline: "2027-07-02", previous: "2027-07-05", current: "2027-07-07" },
  { id: "handover", project: "Harbour", name: "Client handover", baseline: "2027-07-15", previous: "2027-07-22", current: "2027-07-20" },
] as const;
export type Issue = "current" | "previous";
export function daysBetween(from: string, to: string) {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86400000);
}
export function controlRows(project = "All projects", issue: Issue = "current") {
  return milestones.filter(m => project === "All projects" || m.project === project).map(m => ({
    ...m, forecast: m[issue], variance: daysBetween(m.baseline, m[issue]),
    movement: issue === "current" ? daysBetween(m.previous, m.current) : null,
  }));
}
export function shortDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}
export function movementLabel(days: number | null) {
  if (days === null) return "Reference issue";
  if (days === 0) return "No change";
  return `${Math.abs(days)}d ${days > 0 ? "later" : "earlier"}`;
}
