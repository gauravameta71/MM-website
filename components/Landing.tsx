"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { Check, Download, Minus, Plus, ShieldCheck } from "lucide-react";
import { DeliveryStage, type DeliveryTab } from "./DeliveryStage";
import { EnquiryForm } from "./EnquiryForm";
import { Reveal, Tabs } from "./ui";
import { faqs, services, site } from "@/lib/site";

const capabilities: {
  id: string; name: string; eyebrow: string; title: string; emphasis: string;
  copy: string; tab: DeliveryTab; path: string; flow: string;
}[] = [
  {
    id: "reporting", name: "Data & reporting", eyebrow: "EXCEL SYSTEMS & POWER BI REPORTING",
    title: "From scattered information.", emphasis: "To a clear working view.",
    copy: "Bring project data into one dependable view. Connected sources, traceable calculations and a repeatable update process, built around the decisions your team needs to make.",
    tab: "data", path: "data-reporting", flow: "SOURCE FILES → CHECKED DATA → DECISION-READY REPORTING",
  },
  {
    id: "automation", name: "Automation & integration", eyebrow: "CONNECTED SYSTEMS & PRACTICAL AI WORKFLOWS",
    title: "Less repetitive handling.", emphasis: "More work moving forward.",
    copy: "Connect the tools already in place. Automate repeatable steps, keep exceptions visible and use AI where it has a defined role, with review before important decisions.",
    tab: "automation", path: "automation-integration", flow: "SOURCE EVENT → VALIDATION → REVIEWED OUTPUT",
  },
  {
    id: "portals", name: "Applications & portals", eyebrow: "BUSINESS APPLICATIONS, CLIENT PORTALS & INTERNAL TOOLS",
    title: "Your way of working.", emphasis: "Built into the software.",
    copy: "Give requests, approvals and project updates a shared home. Purpose-built applications that fit the people, access rules and systems behind your operation.",
    tab: "software", path: "software-development", flow: "YOUR WORKFLOW → WORKING APPLICATION → PRACTICAL HANDOVER",
  },
];

function FirmLedger() {
  return <aside className="firm-ledger" aria-label="Moryn Network company profile">
    <div className="ledger-label"><span>THE NETWORK</span><span>SINCE {site.since}</span></div>
    <div className="ledger-mandate"><span>YOUR TECHNICAL DELIVERY PARTNER</span><strong>One delivery lead.<br />Connected expertise.</strong></div>
    <p>Technical execution,<br /><strong>under your brand.</strong></p>
    <dl>
      <div><dt>Primary focus</dt><dd>Project-based consultancies</dd></div>
      <div><dt>Capabilities</dt><dd>Software · Data · Automation</dd></div>
      <div><dt>Engagements</dt><dd>Direct & white-label</dd></div>
      <div><dt>Commitment</dt><dd>Agreed scope & deadline</dd></div>
    </dl>
    <Link className="text-link" href="/about/">The company behind the work</Link>
  </aside>;
}

function FirmIntroduction() {
  return <section className="firm-introduction light-section" id="firm">
    <div className="container">
      <div className="firm-section-top"><span className="eyebrow">BUILT AROUND YOUR CLIENT COMMITMENTS</span><span className="mono">MORYN NETWORK</span></div>
      <div className="firm-introduction-grid firm-focus-grid">
        <h2>A clear role.<br /><span>Behind your delivery.</span></h2>
        <div className="firm-introduction-copy">
          <p>Moryn Network is a technical delivery partner for project-based consultancies. We build the applications, reporting and workflows that put your plans into practice.</p>
          <p>Your team understands the business and sets the direction. We take responsibility for the agreed technical work, whether it supports your own operation or a project for your client.</p>
          <div className="firm-page-links"><Link className="text-link" href="/about/">About Moryn</Link><Link className="text-link" href="/how-we-work/">Read the delivery process</Link></div>
        </div>
      </div>
      <div className="firm-operating-line"><span>Established in 2023</span><span>200+ projects across our network · 2023–2026</span><span>One accountable contact</span><span>Direct or behind your brand</span></div>
    </div>
  </section>;
}

function Governance() {
  const [side, setSide] = useState("What your client sees");
  const [expanded, setExpanded] = useState<number | null>(0);
  const items = [
    ["Your brand at every handover", "For white-label projects, branding and client communication are agreed before implementation. We review deliverables against those requirements before you share them with your client."],
    ["Confidentiality established early", "We agree confidentiality, authorised access and subcontracting responsibilities before sensitive information is shared. Client names and project materials stay private unless you authorise publication."],
    ["One accountable delivery contact", "A named contact keeps scope, review points and decisions connected. You receive a clear delivery plan, acceptance checks and the files and instructions agreed for handover."],
  ];
  return <section className="light-section governance" id="white-label">
    <div className="container">
      <div className="section-intro"><span className="eyebrow">THE WHITE-LABEL STANDARD</span><h2>Entirely behind you.<br /><span>Never between you and your client.</span></h2><p>Your relationships stay yours. Branding, access, communication and ownership are defined together from the start.</p><Link className="text-link standard-page-link" href="/white-label/">Explore white-label delivery</Link></div>
      <Reveal className="governance-layout">
        <div className="governance-accordion">{items.map(([title, copy], i) => <div className="accordion-item" key={title}><h3><button type="button" onClick={() => setExpanded(expanded === i ? null : i)} aria-expanded={expanded === i} aria-controls={`standard-${i}`}><span className="mono">0{i + 1}</span>{title}{expanded === i ? <Minus size={16} /> : <Plus size={16} />}</button></h3><div id={`standard-${i}`} hidden={expanded !== i}><p>{copy}</p></div></div>)}</div>
        <div className="governance-preview"><Tabs options={["What your client sees", "Behind the scenes"]} value={side} onChange={setSide} label="White-label delivery perspective" /><div className="governance-diagram"><span className="diagram-top mono">{side === "What your client sees" ? "THE CLIENT RELATIONSHIP" : "THE DELIVERY RELATIONSHIP"}</span><div className="diagram-firm">{side === "What your client sees" ? "YOUR FIRM" : "MORYN NETWORK"}<small>{side === "What your client sees" ? "Your expertise. Your point of contact." : "Your private technical delivery partner."}</small></div><div className="diagram-line"><span>{side === "What your client sees" ? "Your brand. Every touchpoint." : "Agreed scope · Confidential delivery"}</span></div><div className="diagram-client">{side === "What your client sees" ? "Your client" : "Your accountable delivery lead"}</div><div className="diagram-caption"><ShieldCheck size={15} />{side === "What your client sees" ? "A consistent client experience, under your brand." : "Scope, build, validate. You own the client relationship."}</div></div></div>
      </Reveal>
    </div>
  </section>;
}

const steps = [
  ["Understand the outcome", "Start with the work that needs to change.", "Bring a real workflow, a client requirement or a project brief. We discuss who uses it, what happens today and what a useful outcome looks like.", "CONTEXT · USERS · OUTCOME"],
  ["Agree the commitment", "A clear scope. A shared definition of done.", "We agree deliverables, inputs, access, a fixed fee and a deadline. Acceptance criteria and responsibilities become the baseline for the project.", "SCOPE · FEE · DELIVERY PLAN"],
  ["Build with visibility", "Review working progress at meaningful points.", "Your delivery contact brings forward working milestones, gathers consolidated feedback and records decisions. Changes are assessed before they extend the commitment.", "IMPLEMENTATION · REVIEW · DECISIONS"],
  ["Verify and transfer", "A proper handover, ready for the next step.", "Check the agreed behaviour, review the result and receive the source files, operating instructions and ownership set out in the agreement. Continued support can be scoped around the need.", "ACCEPTANCE · FILES · OPERATING NOTES"],
];

function Onboarding() {
  const [step, setStep] = useState(0);
  return <section className="dark-section onboarding" id="onboarding"><div className="container">
    <div className="section-intro"><span className="eyebrow">A MEASURED WAY TO BEGIN</span><h2>Start with a clear brief.<br /><span>Build confidence in the work.</span></h2><p>A practical path from first conversation to a working deliverable, with decisions and responsibilities visible throughout.</p></div>
    <div className="onboarding-rail" role="group" aria-label="Delivery process steps">{steps.map(([title], i) => <button type="button" key={title} onClick={() => setStep(i)} aria-pressed={step === i}><span className="step-number mono">0{i + 1}{step === i && <motion.i layoutId="onboarding-dot" />}</span><span>{title}</span></button>)}</div>
    <div className="onboarding-detail" aria-live="polite"><span className="mono">0{step + 1} / 04</span><div><h3>{steps[step][1]}</h3><p>{steps[step][2]}</p><small className="mono">{steps[step][3]}</small></div><Link className="text-link" href="/how-we-work/">Our delivery process</Link></div>
  </div></section>;
}

function Models() {
  const models = [
    { title: "Defined project", label: "A FOCUSED FIRST ENGAGEMENT", price: "Fixed scope. Agreed fee.", unit: "quoted around your deliverable", copy: "A dashboard, a workflow or an application with a clear outcome. A useful first project with an explicit commitment.", features: ["Deliverables and exclusions agreed upfront", "Acceptance criteria you can review", "Milestones and a practical handover"], cta: "Discuss a project", href: "/contact/?engagement=project" },
    { title: "White-label delivery", label: "FOR YOUR CLIENT COMMITMENTS", price: "Your brand. Our execution.", unit: "private technical delivery", copy: "Add implementation capacity to a client engagement. Your firm sets the direction and keeps the relationship.", features: ["Branding and communication defined early", "Confidentiality and access agreed", "Technical files and handover rights in scope"], cta: "Discuss a partnership", href: "/contact/?engagement=white-label" },
    { title: "Ongoing delivery", label: "FOR A RECURRING TECHNICAL NEED", price: "Continuity, by agreement.", unit: "scope and capacity planned together", copy: "Continue with a partner who understands the work. Agree priorities and delivery commitments around a recurring requirement.", features: ["A named point of accountability", "Agreed priorities and review points", "Support and changes scoped explicitly"], cta: "Explore ongoing support", href: "/contact/?engagement=ongoing" },
  ];
  return <section className="light-section models" id="models"><div className="container">
    <div className="section-intro"><span className="eyebrow">ENGAGEMENTS, WITH CLARITY</span><h2>The right delivery model.<br /><span>For the work ahead.</span></h2><p>Work with us directly or behind your brand. Scope, fees and responsibilities are agreed before implementation begins.</p></div>
    <div className="model-comparison">{models.map((model, i) => <article className="engagement" key={model.title}><div className="engagement-label"><span className="mono">0{i + 1}</span><span className="model-kicker">{model.label}</span></div><h3>{model.title}</h3><div className="engagement-price">{model.price}<small>{model.unit}</small></div><p>{model.copy}</p><ul>{model.features.map(f => <li key={f}><Check size={14} />{f}</li>)}</ul><Link className={`button ${i === 0 ? "button-dark" : "button-outline"}`} href={model.href}>{model.cta}</Link></article>)}</div>
    <p className="pricing-note">Final scope, fees, payment milestones and ongoing support are confirmed in the project agreement. <Link href="/how-we-work/">How we scope and deliver</Link></p>
  </div></section>;
}

function PartnerQuestions() {
  const [expanded, setExpanded] = useState<number | null>(null);
  return <section className="light-section partner-questions" aria-labelledby="partner-questions-heading"><div className="container questions-layout"><div><span className="eyebrow">BEFORE WE WORK TOGETHER</span><h2 id="partner-questions-heading">The questions<br />worth asking.</h2><p>A delivery relationship should be clear before it becomes a commitment.</p><Link className="text-link" href="/contact/">Ask us something else</Link></div><div>{faqs.map((item, i) => <div className="partner-question" key={item.q}><h3><button type="button" aria-expanded={expanded === i} aria-controls={`question-${i}`} onClick={() => setExpanded(expanded === i ? null : i)}>{item.q}{expanded === i ? <Minus size={16} /> : <Plus size={16} />}</button></h3><div hidden={expanded !== i} id={`question-${i}`}><p>{item.a}</p></div></div>)}</div></div></section>;
}

export default function Landing() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState("reporting");
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.05, anchors: true, autoRaf: true });
    return () => lenis.destroy();
  }, [reduce]);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-20% 0px -55% 0px" });
    capabilities.forEach(c => { const el = document.getElementById(c.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return <MotionConfig reducedMotion="user">
    <section className="hero hero-institutional"><div className="hero-grid" aria-hidden="true" /><div className="container hero-content"><div className="hero-editorial"><div className="hero-narrative"><div className="hero-eyebrow"><span>TECHNICAL DELIVERY FOR PROJECT-BASED CONSULTANCIES</span></div><h1>The technical delivery partner behind <span>your next commitment.</span></h1><p>We build business applications, reporting and automation for consultancies. For your own operations or your client’s project, with a technical team accountable for the agreed work.</p><div className="hero-actions"><Link className="button button-light" href="/contact/">Discuss your project<span className="cta-dot" /></Link><a className="button button-ghost" href="/resources/project-brief.txt" download><Download size={15} />Project brief<span className="quiet">TXT</span></a></div></div><FirmLedger /></div><div className="hero-mandate"><span>Your expertise.<br /><strong>Sets the direction.</strong></span><span>Our execution.<br /><strong>Carries the technical work.</strong></span><span>Your brand.<br /><strong>Owns the relationship.</strong></span><span className="mono">SOFTWARE · DATA · AUTOMATION<br />DIRECT & WHITE-LABEL DELIVERY</span></div></div></section>
    <div className="trust-strip"><div className="container">{["Private delivery, under your brand", "Confidentiality agreed early", "One accountable contact", "Fixed scope & agreed deadline"].map(text => <span key={text}><Check size={13} />{text}</span>)}</div></div>
    <FirmIntroduction />
    <section id="solutions" className="capabilities"><div className="container capability-preface"><div><span className="eyebrow">THE WORK, MADE TANGIBLE</span><h2>Quiet infrastructure.<br /><span>Visible impact.</span></h2></div><p>Three connected ways to move the work forward.<br />Explore the examples before we talk about your project.</p></div><div className="capability-index"><nav className="container" aria-label="Capability demos">{capabilities.map((c, i) => <a className={active === c.id ? "active" : ""} href={`#${c.id}`} key={c.id} aria-current={active === c.id ? "location" : undefined}><span className="mono">0{i + 1}</span>{c.name}{active === c.id && <motion.i layoutId="capability-indicator" />}</a>)}</nav></div>{capabilities.map((c, i) => <section className={`capability-section ${i % 2 === 1 ? "capability-light" : ""}`} key={c.id} id={c.id}><div className="container"><Reveal><div className="capability-heading"><div className="section-number mono">0{i + 1}<span>/</span>03</div><div><span className="eyebrow">{c.eyebrow}</span><h2>{c.title}<br /><span>{c.emphasis}</span></h2></div><p>{c.copy}</p></div><div className="moryn-workspace" id={`solution-${c.tab}`}><DeliveryStage activeTab={c.tab} showNavigation={false} /></div></Reveal><div className="capability-bottom"><span>{c.flow}</span><Link href={`/services/${c.path}/`}>EXPLORE {services.find(s => s.slug === c.path)?.short.toUpperCase()}</Link></div></div></section>)}</section>
    <Governance />
    <Onboarding />
    <Models />
    <PartnerQuestions />
    <section className="dark-section enquiry" id="partner-enquiry"><div className="container enquiry-layout"><div className="enquiry-intro"><span className="eyebrow">LET’S START WITH A CONVERSATION</span><h2>Your next delivery<br />partner should<br /><span>understand the work.</span></h2><p>Tell us a little about your firm and what you need to move forward. Agencies and other businesses are welcome to enquire too.</p><a href={`mailto:${site.email}`} className="email-link">{site.email}</a><Link className="text-link enquiry-contact-link" href="/contact/">All contact options</Link><div className="enquiry-promise"><ShieldCheck size={17} /><span>Start with a non-confidential brief.<br />Confidentiality can be agreed before sharing files.</span></div></div><div className="enquiry-form-wrap"><EnquiryForm /></div></div></section>
  </MotionConfig>;
}
