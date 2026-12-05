"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { AppWindow, ArrowUpRight, ChartNoAxesCombined, Workflow } from "lucide-react";
import Link from "./TransitionLink";
import { DeliveryStage, type DeliveryTab } from "./DeliveryStage";

const capabilities = [
  { id: "data" as DeliveryTab, hash: "reporting", label: "Data & reporting", short: "Reporting", icon: ChartNoAxesCombined, title: "Make project reporting repeatable.", description: "Turn source files into a checked reporting view, with traceable figures and a dependable update process.", href: "/services/data-reporting/" },
  { id: "automation" as DeliveryTab, hash: "automation", label: "Automation & integration", short: "Automation", icon: Workflow, title: "Move routine work through a controlled workflow.", description: "Connect existing tools, validate information and keep exceptions visible before anything is published.", href: "/services/automation-integration/" },
  { id: "software" as DeliveryTab, hash: "portals", label: "Applications & portals", short: "Applications", icon: AppWindow, title: "Give project work a shared workspace.", description: "Bring requests, approvals and project updates together in an application built around your workflow.", href: "/services/software-development/" },
];

export function CapabilityExplorer() {
  const [selected,setSelected] = useState<DeliveryTab>("data");
  const rail = useRef<HTMLDivElement>(null);
  const activeIndex = capabilities.findIndex(item => item.id === selected);
  useLayoutEffect(() => {
    const followHash = () => { const item = capabilities.find(item => `#${item.hash}` === window.location.hash); if (item) setSelected(item.id); };
    followHash();
    window.addEventListener("hashchange",followHash);
    return () => window.removeEventListener("hashchange",followHash);
  },[]);
  function choose(index: number,focus = false) {
    const item = capabilities[index];
    setSelected(item.id);
    window.history.replaceState(window.history.state,"",`#${item.hash}`);
    if (focus) rail.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[index]?.focus();
  }
  return <section className="capabilities capability-explorer" id="solutions" aria-labelledby="capability-explorer-title"><div className="container">
    {capabilities.map(item=><span key={item.id} id={item.hash} className="capability-deep-link" aria-hidden="true" />)}
    <div className="capability-explorer-intro"><div><span className="eyebrow">THE WORK, MADE TANGIBLE</span><h2 id="capability-explorer-title">Three capabilities. One place to explore.</h2></div><p>Choose a service and try the sample. Every example uses fictional data.</p></div>
    <div className="capability-explorer-shell">
      <div className="capability-explorer-tabs" role="tablist" aria-label="Explore Moryn capabilities" ref={rail} onKeyDown={event=>{
        const next = event.key === "ArrowRight" ? (activeIndex+1)%3 : event.key === "ArrowLeft" ? (activeIndex+2)%3 : event.key === "Home" ? 0 : event.key === "End" ? 2 : -1;
        if (next<0) return;
        event.preventDefault(); choose(next,true);
      }}><i className="capability-tab-marker" aria-hidden="true" style={{ transform:`translateX(${activeIndex*100}%)` }} />{capabilities.map((item,index)=>{ const Icon=item.icon; return <button type="button" role="tab" id={`capability-tab-${item.id}`} key={item.id} aria-controls={`capability-panel-${item.id}`} aria-selected={selected===item.id} tabIndex={selected===item.id ? 0 : -1} onClick={()=>choose(index)}><Icon size={18} aria-hidden="true" /><span className="capability-tab-full">{item.label}</span><span className="capability-tab-short">{item.short}</span></button>; })}</div>
      {capabilities.map(item=><div className="capability-explorer-panel" role="tabpanel" key={item.id} id={`capability-panel-${item.id}`} aria-labelledby={`capability-tab-${item.id}`} hidden={selected!==item.id} tabIndex={0}>
        <div className="capability-explorer-context"><div><h3>{item.title}</h3><p>{item.description}</p></div><Link className="text-link" href={item.href}>Explore capability <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
        <div className="moryn-workspace"><DeliveryStage activeTab={item.id} showNavigation={false} /></div>
      </div>)}
    </div>
  </div></section>;
}
