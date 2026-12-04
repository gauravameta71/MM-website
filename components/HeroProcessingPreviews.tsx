"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, FileCheck2, FileSpreadsheet, FolderCheck, LockKeyhole, Play, Send } from "lucide-react";
import Link from "./TransitionLink";
import { completedReport, processingFrame, type ProcessingFrame } from "@/lib/hero-processing";

const formatter = new Intl.NumberFormat("en-GB");
const number = (value: number) => formatter.format(value);
const clock = (time: number) => `00:${String(Math.floor(time / 1000)).padStart(2,"0")}`;
const maximum = Math.max(...completedReport.buckets);
const trend = completedReport.buckets.map((value,index) => `${index * 100 / 9},${100 - value / maximum * 100}`).join(" ");

function useProcessingTimeline(playing: boolean, reduced: boolean, replay: number) {
  const elapsed = useRef(0);
  const [time,setTime] = useState(0);
  useEffect(() => { elapsed.current = 0; setTime(0); },[replay]);
  useEffect(() => {
    if (!playing || reduced) return;
    let frame = 0;
    let last = 0;
    let painted = 0;
    const tick = (now: number) => {
      if (last) elapsed.current += Math.min(now-last,120);
      last = now;
      if (now-painted >= 80) { setTime(elapsed.current); painted = now; }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  },[playing,reduced]);
  return useMemo(()=>processingFrame(reduced ? 22000 : time),[time,reduced]);
}

function ApplicationVisual({ frame }: { frame: ProcessingFrame }) {
  const request = `RQ-${String(frame.run).padStart(3,"0")}`;
  return <div className="hero-visual processing-visual app-processing" aria-hidden="true">
    <div className="delivery-window">
      <div className="delivery-window-chrome"><span className="process-window-dots"><i /><i /><i /></span><span>Client workspace</span><LockKeyhole size={10} /></div>
      <div className="delivery-window-body">
        <div className="delivery-window-rail"><span>N</span><i className="is-selected" /><i /><i /><span className="process-rail-avatar">JD</span></div>
        <div className="delivery-window-screen">
          <div className="delivery-window-title"><strong>Project delivery</strong><span className="process-status" data-ready={frame.complete}><i className={frame.stage === "request" ? "process-working-dot" : ""} />{frame.appStatus}</span></div>
          <div className="delivery-window-tabs">{["Requests","Review","Handover"].map((label,index)=><span key={label} data-selected={frame.appTab===index}>{label}</span>)}<i style={{ transform: `translateX(${frame.appTab * 100}%)` }} /></div>
          <div className="process-request" data-typing={frame.typed<25}><div><span>{request}</span><span>Northline · Sample project</span></div><strong>{"Weekly progress reporting".slice(0,frame.typed)}<i className="process-typing-caret" /></strong><p>Scope, source files and review in one place.</p></div>
          <div className="delivery-process-row" data-active={frame.time>=3200 && !frame.ready}><FileSpreadsheet size={15} /><span>Source files<small>progress.xlsx · site-log.csv</small></span><span className="process-row-state">{frame.time>=3200 ? <><Check size={11} />2 linked</> : "Queued"}</span></div>
          <div className="delivery-process-row" data-active={frame.ready && !frame.approved}><FileCheck2 size={15} /><span>Review & approval<small>{frame.approved ? "Decision recorded by JD" : frame.ready ? "Working output ready to review" : "Waiting for a checked model"}</small></span><span className="process-row-state" data-warm={frame.ready && !frame.approved}>{frame.approved ? <Check size={12} /> : frame.ready ? "Review" : "Pending"}</span></div>
          <div className="delivery-process-row" data-active={frame.approved && !frame.complete}><FolderCheck size={15} /><span>Delivery pack<small>{frame.complete ? "Source, report and operating notes" : "Prepared against agreed scope"}</small></span><span className="process-row-state">{frame.complete ? <Check size={12} /> : frame.approved ? "Publishing" : "Pending"}</span></div>
          <div className="delivery-window-event"><span>{clock(frame.time)}</span><span key={frame.appEvent}>{frame.appEvent}</span></div>
          <div className="process-progress"><i style={{ transform:`scaleX(${frame.cycleProgress})` }} /></div>
        </div>
      </div>
    </div>
  </div>;
}

function ReportingVisual({ frame }: { frame: ProcessingFrame }) {
  return <div className="hero-visual processing-visual report-processing" aria-hidden="true">
    <div className="process-files"><span>Source files</span>{["xlsx","csv"].map((format,index)=><span className="process-file" key={format} data-reading={index===0 ? frame.processed>0 && frame.processed<50 : frame.processed>=50 && frame.processed<100}><FileSpreadsheet size={11} />.{format}<i style={{ transform: `scaleX(${index===0 ? frame.xlsxProgress : frame.csvProgress})` }} /></span>)}<span className="process-source-count">100 rows</span></div>
    <div className="processing-report-window">
      <div className="processing-report-title"><strong>Progress reporting</strong><span className="process-status" data-ready={frame.ready}>{frame.ready ? <Check size={10} /> : <i className={frame.processed>0 ? "process-working-dot" : ""} />}{frame.reportState}</span></div>
      <div className="processing-report-metrics"><div><span>Accepted</span><strong>{String(frame.report.accepted).padStart(2,"0")}<small>/ 100</small></strong></div><div><span>Duplicates</span><strong>{String(frame.report.duplicates).padStart(2,"0")}</strong></div><div><span>Total hours</span><strong>{number(frame.report.hours)}</strong></div></div>
      <div className="processing-report-chart"><div className="process-chart-grid"><i /><i /><i /></div><div className="processing-bars">{frame.report.buckets.map((value,index)=><div className={`processing-bar${index===7 ? " is-accent" : ""}`} key={index}><i style={{ transform: `scaleY(${Math.max(.025,value / maximum)})`,transitionDelay: frame.stage==="model" ? `${index*25}ms` : "0ms" }} /></div>)}</div><svg viewBox="0 0 100 100" preserveAspectRatio="none" className="processing-report-trend"><polyline points={trend} pathLength="1" style={{ strokeDashoffset: 1-frame.trendProgress,opacity: frame.trendProgress>0 ? 1 : 0 }} /></svg><div className="process-chart-scan" data-scanning={frame.stage==="validate"} /></div>
      <div className="process-chart-axis"><span>W01</span><span>PROJECT HOURS / WEEK</span><span>W10</span></div>
      <div className="processing-control"><span>{frame.processed===100 ? <Check size={11} /> : <span className="process-control-ring" />}Control total</span><strong>{frame.processed===100 ? "96 + 4 = 100" : `${String(frame.processed).padStart(3,"0")} / 100 checked`}</strong></div>
    </div>
    <div className="process-console" data-active={frame.time>=3200 && !frame.ready}><span className="process-console-marker">{frame.ready ? <Check size={11} /> : ">"}</span><span key={frame.stage}>{frame.reportEvent}</span></div>
  </div>;
}

function Signal({ path, progress, active }: { path: string; progress: number; active: boolean }) {
  return <><path className="processing-wire" d={path} data-ready={progress>=1} /><path className="processing-wire-signal" d={path} pathLength="1" style={{ strokeDashoffset: -progress,opacity: active ? 1 : 0 }} /></>;
}
function NodeCheck({ x,y,ready }: { x: number; y: number; ready: boolean }) {
  return <g className="processing-node-check" data-ready={ready} transform={`translate(${x} ${y})`}><circle r="8" /><path d="M-3 0l2 2 4-4" pathLength="1" /></g>;
}
function AutomationVisual({ frame }: { frame: ProcessingFrame }) {
  const id = useId().replace(/:/g,"");
  return <div className="hero-visual processing-visual automation-processing" aria-hidden="true">
    <div className="processing-run-top"><span><i data-running={frame.ready && !frame.complete} />WORKFLOW EXECUTION</span><span>RUN-{frame.run}</span></div>
    <div className="processing-flow-plane"><svg viewBox="0 0 360 230" className="processing-flow-svg">
      <defs><linearGradient id={`${id}-node`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#30343b" /><stop offset="1" stopColor="#191d24" /></linearGradient></defs>
      <Signal path="M96 118H124" progress={frame.ingressProgress} active={frame.stage==="route" && frame.ingressProgress<1} />
      <Signal path="M156 118C190 118 183 51 218 51" progress={frame.reviewProgress} active={frame.stage==="route" && frame.reviewProgress>0} />
      <Signal path="M280 86V148" progress={frame.publishProgress} active={frame.stage==="dispatch"} />
      <g className="processing-flow-node" data-active={frame.stage==="route"} data-done={frame.ingressProgress>=1}>
        <rect x="10" y="82" width="86" height="72" rx="8" fill={`url(#${id}-node)`} /><text x="53" y="98" className="flow-node-label">TRIGGER</text><g transform="translate(44 108)"><Play size={18} /></g><text x="53" y="144" className="flow-node-title">Model ready</text>
      </g>
      <g className="processing-validation" data-active={frame.stage==="route"} data-done={frame.ingressProgress>=1}><circle cx="140" cy="118" r="15" /><circle cx="140" cy="118" r="20" className="processing-validation-ring" /><path d="M134 118l4 4 8-9" /><text x="140" y="154">Validate</text></g>
      <g className="processing-flow-node" data-active={frame.stage==="review"} data-done={frame.approved}>
        <rect x="218" y="16" width="124" height="70" rx="8" fill={`url(#${id}-node)`} /><text x="280" y="32" className="flow-node-label">HUMAN REVIEW</text><g className="processing-review-avatar" transform="translate(239 44)"><circle r="10" /><text>JD</text></g><text x="291" y="48" className="flow-review-status">{frame.approved ? "Approved" : frame.time>=13800 ? "In review" : "Waiting"}</text><text x="280" y="71" className="flow-node-detail">{frame.approved ? "Decision recorded" : "Review required"}</text><NodeCheck x={336} y={81} ready={frame.approved} />
      </g>
      <g className="processing-flow-node" data-active={frame.stage==="dispatch" || frame.stage==="commit"} data-done={frame.portalWritten}>
        <rect x="218" y="148" width="124" height="70" rx="8" fill={`url(#${id}-node)`} /><text x="280" y="164" className="flow-node-label">SYSTEM UPDATES</text><text x="233" y="183" className="flow-endpoint">Report</text><text x="328" y="183" className="flow-response" data-ready={frame.reportWritten}>{frame.reportWritten ? "200" : frame.approved ? "…" : "—"}</text><text x="233" y="201" className="flow-endpoint">Portal</text><text x="328" y="201" className="flow-response" data-ready={frame.portalWritten}>{frame.portalWritten ? "200" : frame.reportWritten ? "…" : "—"}</text><NodeCheck x={336} y={213} ready={frame.portalWritten} />
      </g>
      <g className="processing-audit" data-ready={frame.complete}><path d="M218 183H153Q140 183 140 197V207H105" /><g transform="translate(32 187)"><FileCheck2 size={16} /></g><text x="62" y="215">{frame.complete ? "Audit recorded" : "Audit trail"}</text></g>
    </svg></div>
    <div className="processing-run-status" data-complete={frame.complete}>{frame.complete ? <Check size={12} /> : frame.approved ? <Send size={12} /> : <LockKeyhole size={12} />}<strong>{frame.complete ? "Execution complete" : frame.approved ? "Publishing approved output" : frame.stage==="review" ? "Waiting for approval" : "Controlled publication"}</strong><span>{frame.complete ? "2 / 2" : frame.portalWritten ? "2 / 2" : frame.reportWritten ? "1 / 2" : "0 / 2"}</span></div>
    <div className="process-console"><span className="process-console-marker">{clock(frame.time)}</span><span key={frame.stage}>{frame.automationEvent}</span></div>
  </div>;
}

export function HeroProcessingPreviews({ playing,reducedMotion,replay }: { playing: boolean; reducedMotion: boolean; replay: number }) {
  const frame = useProcessingTimeline(playing,reducedMotion,replay);
  const focus = ["request","import"].includes(frame.stage) ? "software" : ["validate","reconcile","model"].includes(frame.stage) ? "data" : "automation";
  return <div className="hero-services processing-previews" aria-label="Explore our technical capabilities" data-processing-stage={frame.stage} data-run={frame.run} data-processed={frame.processed}>
    <Link className="hero-service" href="#portals" aria-label="Explore applications and portals" data-active={focus==="software"} data-complete={frame.complete}><div className="hero-service-label"><span>Applications & portals</span><ArrowUpRight size={15} /></div><ApplicationVisual frame={frame} /></Link>
    <Link className="hero-service" href="#reporting" aria-label="Explore data and reporting" data-active={focus==="data"} data-complete={frame.complete}><div className="hero-service-label"><span>Data & reporting</span><ArrowUpRight size={15} /></div><ReportingVisual frame={frame} /></Link>
    <Link className="hero-service" href="#automation" aria-label="Explore automation and integration" data-active={focus==="automation"} data-complete={frame.complete}><div className="hero-service-label"><span>Automation & integration</span><ArrowUpRight size={15} /></div><AutomationVisual frame={frame} /></Link>
  </div>;
}
