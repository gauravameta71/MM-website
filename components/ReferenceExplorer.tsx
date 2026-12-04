"use client";

import Link from "./TransitionLink";
import { useRef, useState } from "react";
import { DeliveryStage, type DeliveryTab } from "./DeliveryStage";
import { architectures } from "@/lib/architectures";

export function ReferenceExplorer() {
  const [selected, setSelected] = useState<DeliveryTab>("data");
  const [open, setOpen] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const current = architectures.find(a => a.id === selected)!;
  function change(id: DeliveryTab) { setSelected(id); setOpen(false); }
  return <section className="container reference-explorer" aria-label="Consultancy reference architectures">
    <div className="reference-tabs" role="tablist" aria-label="Select reference architecture" ref={rail} onKeyDown={event => {
      const index = architectures.findIndex(a => a.id === selected);
      const next = event.key === "ArrowRight" ? (index + 1) % 3 : event.key === "ArrowLeft" ? (index + 2) % 3 : event.key === "Home" ? 0 : event.key === "End" ? 2 : -1;
      if (next < 0) return;
      event.preventDefault(); change(architectures[next].id); rail.current?.querySelectorAll("button")[next]?.focus();
    }}>{architectures.map(a => <button type="button" key={a.id} role="tab" id={`reference-tab-${a.id}`} aria-controls="reference-panel" aria-selected={selected === a.id} tabIndex={selected === a.id ? 0 : -1} onClick={() => change(a.id)}>{a.id === "software" ? "Operations portal" : a.id === "data" ? "Reporting pipeline" : "Controlled integration"}</button>)}</div>
    <div id="reference-panel" role="tabpanel" aria-labelledby={`reference-tab-${selected}`} tabIndex={0}>
      <div className="reference-intro"><div><p className="eyebrow">REFERENCE DESIGN</p><h2>{current.title}</h2><p>{current.subtitle}</p></div><a className="button button-secondary" href={current.pdf} download>Download reference scope (PDF)</a></div>
      <div className="reference-workspace"><DeliveryStage key={selected} activeTab={selected} showNavigation={false} /></div>
      <div className="reference-detail-control"><button className="button button-secondary" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="reference-specification">{open ? "Close technical specification" : "Inspect architecture and handover"}</button><span>The demo runs locally with fictional data. It illustrates behaviour, not a connected production system.</span></div>
      <div id="reference-specification" hidden={!open}>
      <p className="reference-use-case">{current.useCase}</p>
      <div className="reference-stack" aria-label="Illustrative technology choices">{current.stack.map(item => <span key={item}>{item}</span>)}</div>

        <div className="reference-flow" aria-label="Proposed data flow">{current.flow.map((node, i) => <article key={node.title}><span className="mono">0{i + 1}</span><h3>{node.title}</h3><p>{node.detail}</p></article>)}</div>
        <div className="reference-model"><h3>Logical data model</h3><code>{current.model}</code></div>
        <div className="reference-spec-grid">{[{title:"Access and failure controls",items:current.controls},{title:"Acceptance checks",items:current.acceptance},{title:"Handover artifacts",items:current.handover}].map(group => <article key={group.title}><h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
        <div className="reference-sequence"><h3>Delivery sequence</h3><p>{current.sequence}</p><p>These are proposed patterns. Technology, security controls and deployment arrangements are selected and validated for the actual project.</p><Link className="text-link" href={`/contact/?service=${current.slug}#delivery-brief`}>{current.scopeLabel}</Link></div>
      </div>
    </div>
  </section>;
}
