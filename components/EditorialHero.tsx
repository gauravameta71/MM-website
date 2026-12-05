"use client";

import Link from "./TransitionLink";
import { useContext } from "react";
import { ArrowUpRight } from "lucide-react";
import { ExplainerVideo } from "./ExplainerVideo";
import { BriefLink } from "./BriefLink";
import { InitialEntranceContext } from "./PageTransition";

export function EditorialHero() {
  const initialEntrance = useContext(InitialEntranceContext);
  return <section className="hero hero-institutional editorial-hero" data-entrance={initialEntrance ? "initial" : "route"} aria-labelledby="hero-title">
    <div className="container editorial-hero-content">
      <svg className="hero-letterform" viewBox="0 0 700 520" aria-hidden="true"><path d="M35 500V20H134L350 330 566 20H665V500H566V192L350 495 134 192V500Z" /></svg>
      <div className="editorial-hero-top editorial-film-layout"><div className="editorial-film-copy">
        <div className="editorial-title"><p className="editorial-eyebrow">TECHNICAL DELIVERY FOR CONSULTANCIES</p><h1 id="hero-title" aria-label="The technical work. Delivered under your brand."><span className="hero-line"><span>The technical work.</span></span><span className="hero-line hero-line-warm"><span>Delivered under</span></span><span className="hero-line hero-line-warm"><span>your brand.</span></span></h1></div>
        <div className="editorial-hero-aside"><p>Business applications, reporting and automation for project-based consultancies.</p><div className="editorial-hero-actions"><BriefLink className="button button-light">Discuss a project</BriefLink><Link className="editorial-explore" href="#solutions">Explore the work <ArrowUpRight size={17} /></Link></div><p className="editorial-next-step">We review your brief and arrange a call.</p></div>
      </div><ExplainerVideo /></div>
    </div>
  </section>;
}
