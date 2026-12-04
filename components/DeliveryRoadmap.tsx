"use client";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "./TransitionLink";
import { deliveryStages } from "@/lib/delivery";

export function DeliveryRoadmap({ standalone = false }: { standalone?: boolean }) {
  const [stage, setStage] = useState(0);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const id = useId();
  const current = deliveryStages[stage];
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } }, { threshold: 0.15 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  return <section className={`delivery-roadmap dark-section${standalone ? " roadmap-standalone" : ""}`} id={standalone ? "delivery-roadmap" : "onboarding"} ref={root} data-visible={visible} aria-labelledby={`${id}-heading`}><div className="container">
    {!standalone && <div className="section-intro"><span className="eyebrow">DELIVERY, FROM START TO FINISH</span><h2 id={`${id}-heading`}>A clear route from brief to handover</h2><p>Four stages. Defined responsibilities. A tangible output at every step.</p></div>}
    {standalone && <h2 className="sr-only" id={`${id}-heading`}>The delivery roadmap</h2>}
    <div className="roadmap-track" role="group" aria-label="Select a delivery stage" ref={rail} style={{ "--roadmap-progress": stage / 3 } as CSSProperties} onKeyDown={event => {
      const next = event.key === "ArrowRight" ? (stage + 1) % 4 : event.key === "ArrowLeft" ? (stage + 3) % 4 : event.key === "Home" ? 0 : event.key === "End" ? 3 : -1;
      if (next < 0) return;
      event.preventDefault(); setStage(next); rail.current?.querySelectorAll("button")[next]?.focus();
    }}><div className="roadmap-line" aria-hidden="true"><i /></div>{deliveryStages.map((item, index) => <button type="button" className={`roadmap-stop${index <= stage ? " reached" : ""}`} key={item.name} onClick={() => setStage(index)} aria-pressed={stage === index} aria-controls={`${id}-detail`} style={{ "--stop-order": index } as CSSProperties}><span className="roadmap-node">{index < stage ? <Check size={15} /> : String(index + 1).padStart(2,"0")}</span><strong>{item.name}</strong><span className="roadmap-output">{item.output}</span></button>)}</div>
    <div className="roadmap-detail" id={`${id}-detail`}><div className="roadmap-copy" key={`copy-${stage}`} aria-live="polite"><span className="roadmap-stage-number">{String(stage + 1).padStart(2,"0")} / 04</span><h3>{current.title}</h3><p>{current.description}</p><ul>{current.items.map(item => <li key={item}><Check size={13} />{item}</li>)}</ul></div><div className="roadmap-art" key={`art-${stage}`} aria-label={`Illustrative ${current.output.toLowerCase()}`}><div className="roadmap-sheet-back" /><div className="roadmap-sheet"><div className="roadmap-sheet-top"><span>MORYN NETWORK</span><span>{String(stage + 1).padStart(2,"0")}</span></div><span className="roadmap-sheet-code">{current.file}</span><h4>{current.output}</h4>{current.preview.map((line,index) => <div className="roadmap-sheet-row" key={line}><span>{String(index + 1).padStart(2,"0")}</span>{line}<i /></div>)}<div className="roadmap-sheet-base"><span>Agreed for the engagement</span><Check size={14} /></div></div><p>Illustrative delivery documentation</p></div></div>
    <div className="roadmap-bottom"><span>Select a stage to inspect its responsibilities and output.</span>{!standalone && <Link href="/how-we-work/">Delivery framework <ArrowUpRight size={14} /></Link>}</div>
  </div></section>;
}
