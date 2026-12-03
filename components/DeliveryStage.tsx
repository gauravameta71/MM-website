"use client";
import { useEffect, useState } from "react";
import {
  ChartNoAxesCombined,
  Code2,
  Workflow,
  Check,
  FileText,
  ShieldCheck,
  Layers3,
  ChevronDown,
  Play,
  RotateCcw,
  CircleAlert,
  CircleCheck,
  Folder,
  FileSpreadsheet,
  Database,
  Send,
  LockKeyhole,
  MoreHorizontal,
} from "lucide-react";
import {
  money,
  projects,
  reportSummary,
  validateBatch,
  type Period,
} from "@/lib/demo";

const tabs = [
  { id: "software", label: "Software", icon: Code2 },
  { id: "data", label: "Data & reporting", icon: ChartNoAxesCombined },
  { id: "automation", label: "Automation", icon: Workflow },
] as const;
export type DeliveryTab = (typeof tabs)[number]["id"];
export function DeliveryStage({
  compact = false,
  activeTab,
  showNavigation = true,
}: {
  compact?: boolean;
  activeTab?: DeliveryTab;
  showNavigation?: boolean;
}) {
  const [internalTab, setTab] = useState<DeliveryTab>("data");
  const tab = activeTab ?? internalTab;
  return (
    <div className={`delivery-stage ${compact ? "stage-compact" : ""}`}>
      {showNavigation && (
        <div
          className="stage-tab-bar"
          role="tablist"
          aria-label="Explore illustrative capabilities"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              id={`stage-tab-${t.id}`}
              role="tab"
              aria-selected={tab === t.id}
              aria-controls={`stage-panel-${t.id}`}
              tabIndex={tab === t.id ? 0 : -1}
              onClick={() => setTab(t.id)}
              onKeyDown={(e) => {
                if (
                  ["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)
                ) {
                  e.preventDefault();
                  const i = tabs.findIndex((t) => t.id === tab);
                  const n =
                    e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? 2
                        : (i + (e.key === "ArrowRight" ? 1 : -1) + 3) % 3;
                  setTab(tabs[n].id);
                  document.getElementById(`stage-tab-${tabs[n].id}`)?.focus();
                }
              }}
            >
              <t.icon size={15} />
              {t.label}
            </button>
          ))}
          <span className="stage-sample">Interactive demonstration</span>
        </div>
      )}
      <div className="workspace-frame">
        <aside className="workspace-sidebar" aria-label="Demonstration context">
          <div className="workspace-brand">
            <div className="workspace-initial">P</div>
            <span>
              Partner workspace<small>Delivery environment</small>
            </span>
            <ChevronDown size={12} />
          </div>
          <div className="sidebar-label">WORKSPACE</div>
          <div className="sidebar-item selected">
            <Layers3 size={14} />
            Overview
          </div>
          <div className="sidebar-item">
            <Folder size={14} />
            Projects<span>3</span>
          </div>
          <div className="sidebar-item">
            <FileText size={14} />
            Documents
          </div>
          <div className="sidebar-item">
            <ShieldCheck size={14} />
            Review & handover
          </div>
          <div className="workspace-bottom">
            <LockKeyhole size={14} />
            <span>
              Your brand.
              <br />
              Your client relationship.
            </span>
          </div>
        </aside>
        <div
          className="workspace-main"
          id={`stage-panel-${tab}`}
          role={showNavigation ? "tabpanel" : "region"}
          aria-labelledby={
            showNavigation ? `stage-tab-${tab}` : undefined
          }
          aria-label={showNavigation ? undefined : `${tabs.find(t => t.id === tab)?.label} demonstration`}
          tabIndex={0}
        >
          <div className="workspace-topline">
            <span>
              Workspace <span>/</span>{" "}
              {tab === "data"
                ? "Reporting"
                : tab === "software"
                  ? "Project requests"
                  : "Data workflow"}
            </span>
            <span className="sample-label">Sample data</span>
          </div>
          {tab === "data" ? (
            <Reporting />
          ) : tab === "software" ? (
            <Software />
          ) : (
            <Automation />
          )}
        </div>
      </div>
      <div className="stage-caption">
        <span>
          <LockKeyhole size={12} /> Designed for delivery under your brand
        </span>
        <span>Interactive sample · Fictional data</span>
      </div>
    </div>
  );
}
function Reporting() {
  const [filter, setFilter] = useState("All projects");
  const [period, setPeriod] = useState<Period>("This month");
  const s = reportSummary(filter, period);
  return (
    <div className="demo-content">
      <div className="demo-heading">
        <div>
          <h3>Project overview</h3>
          <p>A clear view across your projects.</p>
        </div>
        <label className="demo-select">
          <span className="sr-only">Reporting period</span>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as Period)}
          >
            <option>This month</option>
            <option>Last month</option>
          </select>
          <ChevronDown size={13} />
        </label>
      </div>
      <div className="metric-row">
        <div>
          <span>Portfolio value</span>
          <strong>{money(s.value)}</strong>
          <small>Based on selected sample projects</small>
        </div>
        <div>
          <span>Projects in view</span>
          <strong>{String(s.count).padStart(2, "0")}</strong>
          <small>
            {filter === "All projects" ? "Across the workspace" : filter}
          </small>
        </div>
        <div>
          <span>Delivery progress</span>
          <strong>
            {s.progress}
            <em>%</em>
          </strong>
          <small>Average sample completion</small>
        </div>
      </div>
      <div className="demo-chart">
        <div className="chart-header">
          <span>Project value</span>
          <label className="demo-select">
            <span className="sr-only">Filter sample projects</span>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option>All projects</option>
              {projects.map((p) => (
                <option key={p.id}>{p.name}</option>
              ))}
            </select>
            <ChevronDown size={12} />
          </label>
        </div>
        <div className="bar-chart" aria-label="Sample project values">
          {projects.map((p, i) => {
            const value = period === "This month" ? p.current : p.previous;
            return (
              <button
                key={p.id}
                className={`bar-group ${filter !== "All projects" && filter !== p.name ? "dim" : ""}`}
                onClick={() =>
                  setFilter(filter === p.name ? "All projects" : p.name)
                }
                aria-label={`${p.name}, ${money(value)}. ${filter === p.name ? "Show all projects" : "Filter to this project"}`}
              >
                <span className="bar-value">{money(value)}</span>
                <span className="bar-track">
                  <span
                    className={`chart-bar bar-${i}`}
                    style={{ height: `${(value / 50000) * 100}%` }}
                  />
                </span>
                <span className="bar-label">{p.name}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="demo-table-wrap">
        <table className="demo-table">
          <caption className="sr-only">Selected illustrative projects</caption>
          <thead>
            <tr>
              <th>Project</th>
              <th>Status</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            {s.rows.map((p) => (
              <tr key={p.id}>
                <td>
                  <span className="project-square">{p.name[0]}</span>
                  {p.name}
                </td>
                <td>
                  <span
                    className={`status-tag ${p.status === "Delivered" ? "complete" : ""}`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="mono">
                  {money(period === "This month" ? p.current : p.previous)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
function Software() {
  const [selected, setSelected] = useState(projects[0]);
  const [showChecks, setShowChecks] = useState(false);
  return (
    <div className="demo-content">
      <div className="demo-heading">
        <div>
          <h3>Your delivery workspace</h3>
          <p>Requests, decisions and the next step.</p>
        </div>
        <span className="demo-badge">Partner portal</span>
      </div>
      <div className="portal-layout">
        <div className="request-list">
          <div className="list-title">
            Project requests <span>3</span>
          </div>
          {projects.map((p) => (
            <button
              key={p.id}
              className={`request-item ${selected.id === p.id ? "selected" : ""}`}
              aria-pressed={selected.id === p.id}
              onClick={() => {
                setSelected(p);
                setShowChecks(false);
              }}
            >
              <span className="request-icon">
                <Code2 size={17} />
              </span>
              <span>
                <small>{p.id}</small>
                <strong>{p.name}</strong>
                <span>{p.type}</span>
              </span>
              <span
                className={`request-status ${p.status === "Delivered" ? "is-complete" : ""}`}
                aria-label={p.status}
              />
            </button>
          ))}
          <div className="portal-note">
            <LockKeyhole size={14} />
            <span>
              Branding and communication
              <br />
              defined with your partner.
            </span>
          </div>
        </div>
        <div className="request-detail">
          <div className="request-detail-top">
            <span className="eyebrow">{selected.id}</span>
            <MoreHorizontal size={18} />
          </div>
          <h4>{selected.name}</h4>
          <p>{selected.type}</p>
          <span className="status-tag">{selected.status}</span>
          <div className="detail-progress">
            <span>
              Sample delivery progress <strong>{selected.progress}%</strong>
            </span>
            <div>
              <i style={{ width: `${selected.progress}%` }} />
            </div>
          </div>
          <div className="detail-file">
            <FileText size={19} />
            <span>
              Scope & acceptance<small>Agreed project requirements</small>
            </span>
            <Check size={14} />
          </div>
          <button
            className="demo-action"
            aria-expanded={showChecks}
            onClick={() => setShowChecks(!showChecks)}
          >
            {showChecks ? "Hide handover checklist" : "View handover checklist"}
          </button>
          {showChecks && (
            <ul className="demo-checks">
              <li>
                <Check size={13} />
                Source and editable files
              </li>
              <li>
                <Check size={13} />
                Acceptance evidence
              </li>
              <li>
                <Check size={13} />
                Operating instructions
              </li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
function DataPipeline() {
  const [hasIssue, setHasIssue] = useState(false);
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(-1);
  const [result, setResult] = useState<ReturnType<typeof validateBatch> | null>(
    null,
  );
  const [accepted, setAccepted] = useState(96);
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => {
      if (hasIssue && step === 1) {
        setResult(validateBatch(true));
        setRunning(false);
      } else if (step >= 3) {
        const r = validateBatch(false);
        setResult(r);
        setAccepted(r.accepted);
        setRunning(false);
      } else setStep((s) => s + 1);
    }, 420);
    return () => clearTimeout(timer);
  }, [running, step, hasIssue]);
  const stages = [
    { icon: FileSpreadsheet, label: "Source batch", sub: "3 sample files" },
    { icon: ShieldCheck, label: "Validate", sub: "Keys & control totals" },
    { icon: Database, label: "Prepare", sub: "Checked reporting data" },
    { icon: ChartNoAxesCombined, label: "Publish", sub: "Refresh the report" },
  ];
  return (
    <div className="demo-content">
      <div className="demo-heading">
        <div>
          <h3>A controlled path to updated data.</h3>
          <p>Check first. Publish when ready.</p>
        </div>
        <span className="demo-badge">Sample workflow</span>
      </div>
      <div className="pipeline">
        {stages.map((s, i) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className={`pipeline-node ${step >= i ? "passed" : ""} ${running && step === i ? "processing" : ""} ${result && !result.ok && i === 1 ? "failed" : ""}`}
            >
              <span className="pipeline-icon">
                <Icon size={22} />
                {step > i && !(result && !result.ok) && (
                  <Check className="pipeline-check" size={11} />
                )}
              </span>
              <strong>{s.label}</strong>
              <small>{s.sub}</small>
            </div>
          );
        })}
      </div>
      <div className="pipeline-controls">
        <label>
          <input
            type="checkbox"
            checked={hasIssue}
            disabled={running}
            onChange={(e) => {
              setHasIssue(e.target.checked);
              setResult(null);
              setStep(-1);
            }}
          />
          Include an invalid sample record
        </label>
        <button
          className="demo-action"
          disabled={running}
          onClick={() => {
            setStep(0);
            setResult(null);
            setRunning(true);
          }}
        >
          {running ? (
            <span className="mini-spinner" />
          ) : result ? (
            <RotateCcw size={13} />
          ) : (
            <Play size={13} />
          )}{" "}
          {running
            ? "Processing sample…"
            : result
              ? "Run again"
              : "Run sample batch"}
        </button>
      </div>
      <div
        className={`run-result ${result ? (result.ok ? "success" : "error") : ""}`}
        role="status"
        aria-live="polite"
      >
        {result ? (
          <>
            {result.ok ? <CircleCheck size={17} /> : <CircleAlert size={17} />}
            <span>{result.message}</span>
          </>
        ) : (
          <>
            <Workflow size={17} />
            <span>
              {running
                ? `Processing step ${step + 1} of 4…`
                : "Run the sample to see validation and failure handling."}
            </span>
          </>
        )}
      </div>
      <div className="pipeline-foot">
        <span>
          Accepted sample records<strong>{accepted}</strong>
        </span>
        <span>
          Publication rule<strong>Valid batches only</strong>
        </span>
        <span>
          Failure handling<strong>Retain last accepted data</strong>
        </span>
      </div>
    </div>
  );
}

function Automation() {
  const [mode, setMode] = useState<"batch" | "document">("batch");
  return (
    <div>
      <div
        className="automation-mode"
        role="group"
        aria-label="Choose automation example"
      >
        <button
          aria-pressed={mode === "batch"}
          onClick={() => setMode("batch")}
        >
          Data workflow
        </button>
        <button
          aria-pressed={mode === "document"}
          onClick={() => setMode("document")}
        >
          Document workflow
        </button>
      </div>
      {mode === "batch" ? <DataPipeline /> : <DocumentWorkflow />}
    </div>
  );
}
function DocumentWorkflow() {
  const [extracted, setExtracted] = useState(false);
  const [selected, setSelected] = useState("amount");
  const [confirmed, setConfirmed] = useState(false);
  const fields = [
    { key: "supplier", label: "Supplier", value: "Harbour Studio" },
    { key: "reference", label: "Reference", value: "INV-204" },
    { key: "date", label: "Document date", value: "28 Nov 2026" },
    { key: "amount", label: "Total", value: "£1,250.00" },
  ];
  return (
    <div className="demo-content document-demo">
      <div className="demo-heading">
        <div>
          <h3>From document to structured information.</h3>
          <p>Extract. Trace to source. Review.</p>
        </div>
      </div>
      <div className="document-workspace">
        <div className="sample-document">
          <div className="document-letterhead">
            <span>
              HARBOUR
              <br />
              STUDIO
            </span>
            <span>Invoice</span>
          </div>
          <p className="document-context">Project services · Sample document</p>
          {fields.map((f) => (
            <button
              className={`document-source-line ${extracted && selected === f.key ? "highlighted" : ""}`}
              key={f.key}
              onClick={() => setSelected(f.key)}
              aria-label={`Highlight source ${f.label}`}
            >
              <span>{f.label}</span>
              <strong>{f.value}</strong>
            </button>
          ))}
          <div className="document-paper-note">
            Fictional data for demonstration
          </div>
        </div>
        <div className="extraction-results">
          <span className="eyebrow">STRUCTURED FIELDS</span>
          {extracted ? (
            <>
              <div className="extracted-fields">
                {fields.map((f) => (
                  <button
                    key={f.key}
                    aria-pressed={selected === f.key}
                    onClick={() => setSelected(f.key)}
                  >
                    <span>{f.label}</span>
                    <strong>{f.value}</strong>
                  </button>
                ))}
              </div>
              <p className="source-hint">
                Select a field to locate its source.
              </p>
              <button
                className="demo-action"
                onClick={() => setConfirmed(!confirmed)}
              >
                {confirmed ? "Reopen sample review" : "Confirm sample fields"}
              </button>
            </>
          ) : (
            <div className="extraction-empty">
              <span>
                Source information,
                <br />
                ready for a clearer workflow.
              </span>
              <button
                className="demo-action"
                onClick={() => setExtracted(true)}
              >
                Extract sample fields
              </button>
            </div>
          )}
          <div className="document-review-state" role="status">
            {confirmed
              ? "Sample review confirmed."
              : extracted
                ? "Fields prepared for review."
                : "Waiting for sample extraction."}
          </div>
        </div>
      </div>
    </div>
  );
}
