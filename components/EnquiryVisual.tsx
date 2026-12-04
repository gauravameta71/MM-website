"use client";
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

export function EnquiryVisual() {
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } }, { threshold: 0.25 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  return <div className="enquiry-visual" ref={root} data-visible={visible} aria-label="A project requirement becomes a reviewed delivery scope"><div className="enquiry-visual-heading"><span>FROM CONTEXT TO COMMITMENT</span><span>01 → 02</span></div><div className="enquiry-visual-canvas" aria-hidden="true"><svg viewBox="0 0 480 260" className="enquiry-visual-path"><path d="M150 150H205Q235 150 235 118V100Q235 80 270 80H320" pathLength="1" /></svg><div className="enquiry-context-sheet"><span>PROJECT CONTEXT</span><h3>The requirement</h3><div className="context-text-lines"><i /><i /><i /></div><div className="context-source"><span>Current workflow</span><span>Required outcome</span></div></div><div className="enquiry-review-gate"><Check size={13} /><span>Review</span></div><div className="enquiry-scope-sheet"><div className="scope-sheet-top"><span>DELIVERY SCOPE</span><span>↗</span></div><h3>A shared baseline.</h3>{["Scope & deliverables", "Review milestones", "Acceptance & handover"].map(line => <div className="enquiry-scope-row" key={line}><Check size={11} /><span>{line}</span></div>)}<div className="enquiry-scope-base">Defined before implementation</div></div></div><p>A considered scope starts with the right context.</p></div>;
}
