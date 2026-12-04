import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { DeliveryRoadmap } from "@/components/DeliveryRoadmap";
import { PageHero, CTA } from "@/components/Primitives";
export const metadata: Metadata = pageMetadata("Delivery", "A clear technical delivery process from brief and scope through implementation, acceptance and handover.", "/how-we-work/");
export default function Process() {
  return (
    <>
      <PageHero
        label="DELIVERY FRAMEWORK"
        title="A delivery process with clear responsibilities at every stage"
        description="Our process makes responsibilities visible, so decisions happen at the right time and delivery has a shared definition of done."
      />
      <DeliveryRoadmap standalone />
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
