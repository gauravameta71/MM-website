"use client";
import { useState } from "react";
import Link from "./TransitionLink";
import { DeliveryStage, type DeliveryTab } from "./DeliveryStage";

const situations = [
  {
    id: "software" as DeliveryTab,
    problem: "A process that needs a workspace.",
    context:
      "Requests, documents and project updates need a clear place to come together.",
    service: "Business Applications & Portals",
    before: "Requests and updates spread across email, files and separate tools.",
    after: "A shared workspace, with clear roles and visible progress.",
    slug: "software-development",
    evidence: [
      "Role-based access",
      "Project requests & updates",
      "Source & handover",
    ],
  },
  {
    id: "data" as DeliveryTab,
    problem: "Data without clear answers.",
    context:
      "The information exists. Getting a reliable view still takes too much work.",
    service: "Data & Reporting",
    before: "Spreadsheets, separate systems and manual reporting.",
    after: "A consistent view, with traceable figures and repeatable updates.",
    slug: "data-reporting",
    evidence: [
      "Connected sources",
      "Defined calculations",
      "Reconciled reporting",
    ],
  },
  {
    id: "automation" as DeliveryTab,
    problem: "Work that keeps repeating.",
    context:
      "Your team copies, checks and moves the same information again and again.",
    service: "Automation & Integration",
    before: "Repeated handoffs, manual checks and routine preparation.",
    after:
      "A controlled workflow, with exceptions brought to the right person.",
    slug: "automation-integration",
    evidence: [
      "Connected systems",
      "Validation & exceptions",
      "Operating ownership",
    ],
  },
];

export function SolutionExplorer() {
  const [selected, setSelected] = useState<DeliveryTab>("data");
  const current = situations.find((s) => s.id === selected)!;
  return (
    <section
      id="solutions"
      className="solution-section container"
      aria-labelledby="solutions-heading"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">EXPERIENCE THE POSSIBILITIES</p>
          <h2 id="solutions-heading">
            Start with the problem.
            <br />
            See the way forward.
          </h2>
        </div>
        <p>
          Choose the situation closest to yours. Explore how software, data and
          automation can change the way the work gets done.
        </p>
      </div>
      <div className="solution-layout">
        <div
          className="solution-choices"
          role="group"
          aria-label="Choose your business problem"
        >
          {situations.map((s) => (
            <button
              id={`solution-${s.id}`}
              key={s.id}
              className={`solution-choice ${selected === s.id ? "selected" : ""}`}
              aria-pressed={selected === s.id}
              aria-controls="solution-experience"
              onClick={() => setSelected(s.id)}
            >
              <span className="solution-choice-label">{s.service}</span>
              <strong>{s.problem}</strong>
              <span>{s.context}</span>
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="solution-experience" id="solution-experience">
          <div className="experience-title">
            <span>{current.service}</span>
            <span>Explore the interface</span>
          </div>
          <DeliveryStage compact activeTab={selected} showNavigation={false} />
        </div>
      </div>
      <div className="solution-result" key={selected}>
        <div className="solution-before">
          <span className="eyebrow">THE STARTING POINT</span>
          <p>{current.before}</p>
        </div>
        <div className="solution-after">
          <span className="eyebrow">WHAT CHANGES</span>
          <h3>{current.after}</h3>
          <div className="outcome-evidence">
            {current.evidence.map((e) => (
              <span key={e}>{e}</span>
            ))}
          </div>
        </div>
        <Link
          className="button button-secondary"
          href={`/contact/?service=${current.slug}#delivery-brief`}
        >
          Discuss this outcome
        </Link>
      </div>
    </section>
  );
}
