export type Period = "This month" | "Last month";
export const projects = [
  {
    id: "PR-104",
    name: "Northline",
    type: "Portal development",
    status: "In review",
    current: 42800,
    previous: 36100,
    progress: 78,
  },
  {
    id: "PR-108",
    name: "Civic Square",
    type: "Reporting workspace",
    status: "In progress",
    current: 31500,
    previous: 28400,
    progress: 54,
  },
  {
    id: "PR-112",
    name: "Harbour",
    type: "Workflow integration",
    status: "Delivered",
    current: 24700,
    previous: 21500,
    progress: 100,
  },
];
export function reportSummary(filter: string, period: Period) {
  const rows = projects.filter(
    (p) => filter === "All projects" || p.name === filter,
  );
  const value = rows.reduce(
    (sum, p) => sum + (period === "This month" ? p.current : p.previous),
    0,
  );
  return {
    rows,
    value,
    count: rows.length,
    progress: rows.length
      ? Math.round(rows.reduce((sum, p) => sum + p.progress, 0) / rows.length)
      : 0,
  };
}
export function validateBatch(hasIssue: boolean) {
  return hasIssue
    ? {
        ok: false,
        accepted: 0,
        message: "Duplicate record found. Previous accepted data retained.",
      }
    : {
        ok: true,
        accepted: 128,
        message: "128 sample records validated. Report updated.",
      };
}
export const money = (amount: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(amount);
