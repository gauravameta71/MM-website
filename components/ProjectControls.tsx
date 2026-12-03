"use client";
import Link from "next/link";
import { useState } from "react";
import { controlRows, shortDate, movementLabel, type Issue } from "@/lib/project-controls";

export function ReportingPack() {
  const row = controlRows().find(m => m.id === "site")!;
  return <aside className="reporting-pack" aria-label="Illustrative reporting pack">
    <div className="pack-top"><span>Illustrative reporting pack</span><span>Issue 04</span></div>
    <div className="pack-title"><span>PROJECT CONTROLS</span><h2>What changed.<br />What needs attention.</h2><p>Northline · Weekly update · 11 Jun 2027</p></div>
    <div className="pack-milestone"><span>Milestone</span><strong>{row.name}</strong></div>
    <dl className="pack-dates"><div><dt>Baseline</dt><dd>{shortDate(row.baseline)}</dd></div><div><dt>Forecast</dt><dd>{shortDate(row.forecast)}</dd></div><div><dt>Since last issue</dt><dd>+2 days</dd></div></dl>
    <div className="pack-track" aria-hidden="true"><i /><b /></div>
    <p className="pack-observation">5 days later than baseline.<br /><strong>2 days later than the previous forecast.</strong></p>
    <div className="pack-bottom"><span>Fictional project · Calendar days</span><Link href="#reporting">Explore the report <span aria-hidden="true">↗</span></Link></div>
  </aside>;
}

export function ProjectControls() {
  const [issue, setIssue] = useState<Issue>("current");
  const [project, setProject] = useState("All projects");
  const rows = controlRows(project, issue);
  return <div className="demo-content controls-demo">
    <div className="demo-heading"><div><h3>Weekly project controls</h3><p>Compare the forecast with baseline and the previous issue.</p></div></div>
    <p className="demo-instruction">Switch reporting issues or select a project to see which milestones moved.</p>
    <div className="controls-filters"><label>Reporting issue<select value={issue} onChange={e => setIssue(e.target.value as Issue)}><option value="current">Issue 04 · 11 Jun 2027</option><option value="previous">Issue 03 · 4 Jun 2027</option></select></label><label>Project<select value={project} onChange={e => setProject(e.target.value)}>{["All projects", "Northline", "Civic Square", "Harbour"].map(p => <option key={p}>{p}</option>)}</select></label></div>
    <div className="metric-row controls-metrics" aria-live="polite"><div><span>Largest baseline variance</span><strong>+{Math.max(...rows.map(m => m.variance))}<em>d</em></strong><small>Calendar days later</small></div><div><span>Moved later since last issue</span><strong>{issue === "current" ? rows.filter(m => (m.movement ?? 0) > 0).length : "—"}</strong><small>{issue === "current" ? "Milestones needing attention" : "Reference issue · no prior comparison"}</small></div><div><span>Forecast improved</span><strong>{issue === "current" ? rows.filter(m => (m.movement ?? 0) < 0).length : "—"}</strong><small>Still checked against baseline</small></div></div>
    <div className="milestone-list" aria-live="polite">{rows.map(m => <div className="milestone-row" key={m.id}><div><span>{m.project}</span><strong>{m.name}</strong></div><div className="milestone-visual"><div className="milestone-track" aria-hidden="true"><span className="baseline-dot" /><span className="forecast-dot" style={{ left: `${20 + m.variance * 8}%` }} /></div><span>Baseline {shortDate(m.baseline)} <b>Forecast {shortDate(m.forecast)}</b></span></div><strong className={m.movement !== null && m.movement < 0 ? "movement-recovered" : "movement-later"}>{movementLabel(m.movement)}</strong></div>)}</div>
    <p className="controls-legend"><span>○ Baseline</span><span>● Forecast</span><span>All variances use calendar days.</span></p>
    <details className="sample-table-details"><summary>Inspect milestone dates and variances</summary><div className="demo-table-wrap"><table className="demo-table"><caption className="sr-only">Fictional project controls, {issue === "current" ? "issue 04" : "issue 03"}</caption><thead><tr><th>Milestone</th><th>Baseline</th><th>Forecast</th><th>Baseline variance</th><th>Since last issue</th></tr></thead><tbody>{rows.map(m => <tr key={m.id}><td>{m.project} · {m.name}</td><td>{shortDate(m.baseline)}</td><td>{shortDate(m.forecast)}</td><td>+{m.variance}d</td><td>{movementLabel(m.movement)}</td></tr>)}</tbody></table></div></details>
    <Link className="sample-brief-link" href="/contact/?service=data-reporting#delivery-brief">Discuss a reporting requirement ↗</Link>
  </div>;
}
