import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CTA, Checklist, FAQ } from "@/components/Primitives";
export const metadata: Metadata = pageMetadata("White-label technical delivery", "Technical delivery for your consultancy’s client projects. Business applications, reporting and automation under your brand, with clear confidentiality and handover.", "/white-label/");
export default function WhiteLabel() {
  return (
    <>
      <PageHero
        label="WHITE-LABEL DELIVERY"
        title="Deliver technical projects through an implementation partner under your brand"
        description="Keep the relationship you’ve built. Add the technical execution your next project needs, with branding and communication defined together."
      />
      <div className="container white-label-signature">Your expertise. Our execution. Your brand.</div>
      <section className="container partner-flow">
        <div>
          <span>YOUR COMPANY</span>
          <h2>
            Client relationship.
            <br />
            Direction. Approval.
          </h2>
        </div>
        <div className="partner-connector" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div>
          <span>MORYN NETWORK</span>
          <h2>
            Implementation.
            <br />
            Checks. Handover.
          </h2>
        </div>
      </section>
      <section className="container requirement-grid">
        <article>
          <p className="eyebrow">YOUR PARTNER EXPERIENCE</p>
          <h2>A clear extension of your operation.</h2>
          <Checklist
            items={[
              "A scope and delivery plan you can review",
              "Agreed branding and client-facing communication",
              "Meaningful review points and a named contact",
              "Technical files and instructions at handover",
            ]}
          />
        </article>
        <article>
          <p className="eyebrow">PRIVATE BY AGREEMENT</p>
          <h2>Responsibilities established early.</h2>
          <Checklist
            items={[
              "Confidentiality before sensitive information is shared",
              "Authorised access and agreed subcontracting arrangements",
              "Ownership and third-party licensing recorded in scope",
              "No public client names or materials without permission",
            ]}
          />
        </article>
      </section>
      <section className="container info-band">
        <h2>One project or an ongoing relationship.</h2>
        <p>
          Start with a defined engagement. If there is a recurring need, we can
          agree capacity, priorities and review arrangements for continued
          delivery. Every commitment has an explicit scope.
        </p>
      </section>
      <section className="container scope-note">
        <h2>Review the working arrangements before sharing client information</h2>
        <p>Our partner delivery standard outlines the scope, access, branding, review and handover decisions to establish together. Engagement-specific legal terms are agreed separately.</p>
        <a className="text-link" href="/resources/partner-delivery-standard.pdf" download>Read the partner delivery standard (PDF)</a>
      </section>
      <FAQ />
      <CTA title="Plan the implementation behind your next client engagement" label="Explore a white-label engagement" href="/contact/?engagement=white-label#delivery-brief" />
    </>
  );
}
