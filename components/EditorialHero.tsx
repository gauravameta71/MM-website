"use client";

import Link from "./TransitionLink";
import { useContext, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Pause, Play } from "lucide-react";
import { BriefLink } from "./BriefLink";
import { InitialEntranceContext } from "./PageTransition";

function ApplicationVisual() {
  return <div className="hero-visual application-visual" aria-hidden="true">
    <div className="application-window">
      <div className="application-chrome"><span className="window-dots"><i /><i /><i /></span><span>Client workspace</span><span className="window-lock">Private access</span></div>
      <div className="application-body">
        <div className="application-rail"><span className="rail-monogram">N</span><i className="rail-active" /><i /><i /><span className="rail-person" /></div>
        <div className="application-screen">
          <div className="application-title"><span>Project delivery</span><span className="screen-avatar">JD</span></div>
          <div className="application-tabs"><span>Overview</span><span>Requests</span><span>Files</span></div>
          <div className="application-row"><span className="row-symbol" /><span>Requirements agreed<small>Ready for implementation</small></span><Check size={12} /></div>
          <div className="application-row application-review"><span className="row-symbol" /><span>Review working build<small>Feedback in one place</small></span><span className="review-pill">Review</span></div>
          <div className="application-row"><span className="row-symbol" /><span>Source & handover<small>Files and operating notes</small></span><span className="row-pending" /></div>
          <div className="application-progress"><span>One workspace. A clear next step.</span><div><i /></div></div>
        </div>
      </div>
    </div>
  </div>;
}

function ReportingVisual() {
  const heights = [28, 43, 37, 61, 53, 74, 65, 88, 78, 100];
  return <div className="hero-visual reporting-visual" aria-hidden="true">
    <div className="report-source"><span>Source files</span><span className="source-file">.xlsx</span><span className="source-file">.csv</span><span className="source-checked"><Check size={11} /> Checked</span></div>
    <div className="report-surface">
      <div className="report-surface-top"><span>Project reporting</span><span className="report-refresh"><i /> Updated view</span></div>
      <div className="report-chart">
        <div className="report-grid"><i /><i /><i /></div>
        <div className="report-bars">{heights.map((height, index) => <div key={index} className={index === 7 ? "report-bar accent" : "report-bar"} style={{ height: `${height}%`, "--bar-order": index } as React.CSSProperties}><i /></div>)}</div>
        <svg className="report-trend" viewBox="0 0 400 130" preserveAspectRatio="none"><path d="M0 116 C30 118 40 95 75 100 S120 70 152 76 S190 44 225 54 S265 20 300 33 S350 5 400 9" /></svg>
      </div>
      <div className="report-surface-bottom"><span>Connected sources</span><span>Traceable totals</span></div>
    </div>
  </div>;
}

function AutomationVisual() {
  return <div className="hero-visual automation-visual" aria-hidden="true">
    <div className="automation-canvas">
      <svg viewBox="0 0 420 230" className="automation-paths">
        <path className="automation-wire" d="M55 116H148C205 116 196 55 254 55H357 M148 116C205 116 196 177 254 177H357" />
        <path className="automation-signal signal-review" d="M55 116H148C205 116 196 55 254 55H357" pathLength="1" />
        <path className="automation-signal signal-publish" d="M55 116H148C205 116 196 177 254 177H357" pathLength="1" />
      </svg>
      <div className="automation-node source-node"><span className="node-topline">TRIGGER</span><span className="trigger-symbol"><Play size={19} /></span><strong>New request</strong></div>
      <div className="automation-gate"><Check size={13} /><span>Validate</span></div>
      <div className="automation-node review-node"><span className="node-topline">REVIEW</span><span className="node-stack"><i /><i /><i /></span><strong>Human approval</strong><span className="node-check"><Check size={11} /></span></div>
      <div className="automation-node publish-node"><span className="node-topline">INTEGRATE</span><span className="integration-symbol"><i /><i /><i /></span><strong>Update systems</strong><span className="node-check"><Check size={11} /></span></div>
      <span className="automation-caption">The right action. With the right checks.</span>
    </div>
  </div>;
}

export function EditorialHero() {
  const initialEntrance = useContext(InitialEntranceContext);
  const root = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    if (root.current) observer.observe(root.current);
    const visibility = () => setVisible(!document.hidden && Boolean(root.current && root.current.getBoundingClientRect().bottom > 0));
    document.addEventListener("visibilitychange", visibility);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", visibility); };
  }, []);
  return <section className="hero hero-institutional editorial-hero" ref={root} data-entrance={initialEntrance ? "initial" : "route"} data-motion={visible && !paused ? "playing" : "paused"} aria-labelledby="hero-title">
    <div className="container editorial-hero-content">
      <svg className="hero-letterform" viewBox="0 0 700 520" aria-hidden="true"><path d="M35 500V20H134L350 330 566 20H665V500H566V192L350 495 134 192V500Z" /></svg>
      <div className="editorial-hero-top">
        <div className="editorial-title"><p className="editorial-eyebrow">TECHNICAL DELIVERY FOR CONSULTANCIES</p><h1 id="hero-title" aria-label="The technical work. Delivered under your brand."><span className="hero-line"><span>The technical work.</span></span><span className="hero-line hero-line-warm"><span>Delivered under</span></span><span className="hero-line hero-line-warm"><span>your brand.</span></span></h1></div>
        <div className="editorial-hero-aside"><p>Business applications, reporting and automation for project-based consultancies.</p><div className="editorial-hero-actions"><BriefLink className="button button-light">Discuss a project</BriefLink><Link className="editorial-explore" href="#solutions">Explore the work <ArrowUpRight size={17} /></Link></div><p className="editorial-next-step">We review your brief and arrange a call.</p></div>
      </div>
      <div className="hero-services" aria-label="Explore our technical capabilities">
        <Link className="hero-service" href="#portals" aria-label="Explore applications and portals"><div className="hero-service-label"><span>Applications & portals</span><ArrowUpRight size={15} /></div><ApplicationVisual /></Link>
        <Link className="hero-service" href="#reporting" aria-label="Explore data and reporting"><div className="hero-service-label"><span>Data & reporting</span><ArrowUpRight size={15} /></div><ReportingVisual /></Link>
        <Link className="hero-service" href="#automation" aria-label="Explore automation and integration"><div className="hero-service-label"><span>Automation & integration</span><ArrowUpRight size={15} /></div><AutomationVisual /></Link>
      </div>
      <div className="hero-preview-caption"><span>Illustrative interfaces · Built around your requirements</span><button type="button" className="hero-motion-toggle" onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? <Play size={12} /> : <Pause size={12} />}{paused ? "Play previews" : "Pause previews"}</button></div>
    </div>
  </section>;
}
