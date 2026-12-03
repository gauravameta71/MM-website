import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CTA, Checklist, FAQ } from "@/components/Primitives";
export const metadata: Metadata = {
  title: "White-label technical delivery",
  description:
    "Technical outsourcing for your consultancy’s client projects. Business applications, reporting and automation under your brand, with clear confidentiality and handover.",
};
export default function WhiteLabel() {
  return (
    <>
      <PageHero
        label="WHITE-LABEL DELIVERY"
        title="Your delivery team. Behind the scenes."
        description="Keep the relationship you’ve built. Add the technical execution your next project needs, with branding and communication defined together."
      />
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
      <FAQ />
      <CTA title="The next project can carry your name." />
    </>
  );
}
