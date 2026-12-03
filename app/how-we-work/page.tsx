import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { PageHero, CTA, Checklist } from "@/components/Primitives";
export const metadata: Metadata = pageMetadata("How we work", "A clear technical delivery process from brief and scope through implementation, acceptance and handover.", "/how-we-work/");
const stages = [
  {
    title: "Understand the outcome",
    description:
      "We discuss the users, the current process and the result that would make this project useful.",
    items: [
      "Business problem and intended users",
      "Existing tools and representative information",
      "Decision-maker, constraints and important dates",
    ],
  },
  {
    title: "Agree the commitment",
    description:
      "The scope, fixed fee and delivery plan become a shared baseline.",
    items: [
      "Deliverables, exclusions and acceptance criteria",
      "Client inputs, access and dependencies",
      "Milestones, review rounds and payment points",
    ],
  },
  {
    title: "Build with review points",
    description:
      "We implement against the agreed scope and bring meaningful work forward for review.",
    items: [
      "A named delivery contact",
      "Consolidated feedback and recorded decisions",
      "Changes assessed for scope, timing and price",
    ],
  },
  {
    title: "Verify and transfer",
    description:
      "We check the agreed behaviour and hand over what you need to use the result.",
    items: [
      "Relevant tests and reconciliation",
      "Recorded acceptance and known limitations",
      "Source files, operating notes and agreed support",
    ],
  },
];
export default function Process() {
  return (
    <>
      <PageHero
        label="HOW WE WORK"
        title="A delivery process with clear responsibilities at every stage"
        description="Our process makes responsibilities visible, so decisions happen at the right time and delivery has a shared definition of done."
      />
      <section className="container process-details">
        {stages.map((s) => (
          <article key={s.title}>
            <div>
              <span className="process-line-mark" />
              <h2>{s.title}</h2>
              <p>{s.description}</p>
            </div>
            <Checklist items={s.items} />
          </article>
        ))}
      </section>
      <section className="container info-band">
        <h2>Fees and deadlines follow the requirements</h2>
        <p>
          We commit after reviewing the requirements and dependencies. If a
          source, decision or requirement changes, we explain its effect and
          agree the next step before extending the work.
        </p>
      </section>
      <section className="container scope-note">
        <h2>Bring a brief, or start with the problem.</h2>
        <p>
          Our project brief template helps you describe the outcome, inputs,
          access, review and handover. You don’t need every answer before the
          first conversation.
        </p>
        <a className="text-link" href="/resources/delivery-brief.pdf" download>
          Scope a delivery brief (fillable PDF)
        </a>
      </section>
      <CTA title="Start by describing the result your team needs" label="Request a scope review" />
    </>
  );
}
