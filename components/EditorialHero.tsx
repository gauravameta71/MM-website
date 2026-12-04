"use client";

import Link from "./TransitionLink";
import { useContext, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { HeroProcessingPreviews } from "./HeroProcessingPreviews";
import { BriefLink } from "./BriefLink";
import { InitialEntranceContext } from "./PageTransition";

export function EditorialHero() {
  const initialEntrance = useContext(InitialEntranceContext);
  const root = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const [replay,setReplay] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const previews = root.current?.querySelector(".hero-services");
    const observer = new IntersectionObserver(([entry]) => setVisible(!document.hidden && entry.isIntersecting), { threshold: 0 });
    if (previews) observer.observe(previews);
    const visibility = () => { const bounds = previews?.getBoundingClientRect(); setVisible(!document.hidden && Boolean(bounds && bounds.bottom > 0 && bounds.top < window.innerHeight)); };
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
      <HeroProcessingPreviews playing={visible && !paused} reducedMotion={Boolean(reduced)} replay={replay} />
      <div className="hero-preview-caption"><span>Illustrative workflow · Fictional data</span><div className="hero-preview-controls"><button type="button" className="hero-motion-toggle hero-replay" onClick={() => { setReplay(value=>value+1); setPaused(false); }} aria-label="Replay preview sequence"><RotateCcw size={13} /></button><button type="button" className="hero-motion-toggle" onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? <Play size={12} /> : <Pause size={12} />}{paused ? "Play previews" : "Pause previews"}</button></div></div>
    </div>
  </section>;
}
