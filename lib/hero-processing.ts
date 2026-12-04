// Deterministic fictional source data. Every displayed total comes from these rows.
export type SourceRow = { id: string; week: number; hours: number; source: "xlsx" | "csv" };
const uniqueRows: SourceRow[] = Array.from({ length: 96 },(_,index) => ({
  id: `REC-${String(index + 1).padStart(3,"0")}`,
  week: Math.floor(index / 10),
  hours: 2 + index % 5 + Math.floor(index / 10),
  source: index < 48 ? "xlsx" : "csv",
}));
export const sampleRows: SourceRow[] = [...uniqueRows];
for (const [position,index] of [[18,4],[43,23],[69,51],[94,74]]) sampleRows.splice(position,0,{ ...uniqueRows[index] });

export function reconcileRows(rows: readonly SourceRow[]) {
  const seen = new Set<string>();
  const buckets = Array<number>(10).fill(0);
  let hours = 0;
  let duplicates = 0;
  for (const row of rows) {
    if (seen.has(row.id)) { duplicates++; continue; }
    seen.add(row.id); hours += row.hours; buckets[row.week] += row.hours;
  }
  return { accepted: seen.size, duplicates, hours, buckets };
}
export const completedReport = reconcileRows(sampleRows);
export const PROCESSING_CYCLE = 24000;
export const PROCESSING_COMPLETE_AT = 19200;
const clamp = (value: number) => Math.max(0,Math.min(1,value));
export type ProcessingStage = "request" | "import" | "validate" | "reconcile" | "model" | "route" | "review" | "dispatch" | "commit" | "complete";
const stages: [number,ProcessingStage][] = [[0,"request"],[3200,"import"],[4400,"validate"],[9400,"reconcile"],[11200,"model"],[12600,"route"],[13800,"review"],[16200,"dispatch"],[17200,"commit"],[19200,"complete"]];

export function processingFrame(elapsed: number) {
  const safe = Math.max(0,elapsed);
  const time = safe % PROCESSING_CYCLE;
  const run = 41 + Math.floor(safe / PROCESSING_CYCLE);
  const stage = [...stages].reverse().find(([start]) => time >= start)![1];
  const processed = Math.floor(clamp((time - 4400) / 5000) * sampleRows.length);
  const report = reconcileRows(sampleRows.slice(0,processed));
  const ready = time >= 12600;
  const approved = time >= 16200;
  const reportWritten = time >= 17600;
  const portalWritten = time >= 18600;
  const complete = time >= PROCESSING_COMPLETE_AT;
  const reportState = time < 3200 ? "Waiting for files" : time < 4400 ? "Opening sources" : time < 9400 ? "Checking records" : time < 11200 ? "Reconciling totals" : !ready ? "Building model" : "Model ready";
  const appStatus = time < 3200 ? "New request" : time < 12600 ? "In delivery" : !approved ? "In review" : !complete ? "Publishing" : "Delivered";
  const appEvent = time < 1600 ? "Request captured" : time < 3200 ? "Scope and access confirmed" : time < 12600 ? "Source files linked to reporting" : !approved ? "Working output sent for review" : !complete ? "Approval recorded · Preparing handover" : "Delivery pack ready for handover";
  const reportEvent = time < 4400 ? "Two source files queued" : time < 9400 ? `READ ${String(processed).padStart(3,"0")} / 100 · key check` : time < 11200 ? "100 = 96 accepted + 4 duplicates" : !ready ? "GROUP BY week · SUM(hours)" : "Control total reconciled · Model ready";
  const automationEvent = time < 12600 ? "Waiting for a validated reporting model" : time < 13800 ? "Payload validated · Review requested" : !approved ? "Publication paused for reviewer approval" : time < 17600 ? "POST reporting/update · awaiting receipt" : time < 18600 ? "200 report accepted · updating portal" : !complete ? "200 portal accepted · writing audit record" : "Run complete · 2 acknowledgements recorded";
  return {
    time,run,stage,processed,report,ready,approved,reportWritten,portalWritten,complete,
    typed: Math.floor(clamp((time - 300) / 1900) * "Weekly progress reporting".length),
    appStatus,appEvent,reportState,reportEvent,automationEvent,
    appTab: time < 12600 ? 0 : !complete ? 1 : 2,
    xlsxProgress: clamp(processed / 50), csvProgress: clamp((processed - 50) / 50),
    trendProgress: clamp((time - 11200) / 1400),
    ingressProgress: clamp((time - 12600) / 800),
    reviewProgress: clamp((time - 13400) / 400),
    publishProgress: clamp((time - 16200) / 1000),
    cycleProgress: clamp(time / PROCESSING_COMPLETE_AT),
  };
}
export type ProcessingFrame = ReturnType<typeof processingFrame>;
