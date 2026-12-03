import type { Metadata } from "next";
import { PageHero, CTA } from "@/components/Primitives";
export const metadata: Metadata = {
  title: "About Moryn",
  description:
    "Moryn Network is a technical outsourcing partner for project-based consultancies, with direct and white-label delivery. Our network began in 2023.",
};
export default function About() {
  return (
    <>
      <PageHero
        label="MORYN NETWORK"
        title="The team behind your next delivery."
        description="A technical outsourcing partner for project-based consultancies, with delivery shaped around your operations and your client commitments."
      />
      <section className="container editorial-grid">
        <h2>
          Built around
          <br />
          the work.
        </h2>
        <div>
          <p>
            Moryn Network began in 2023, bringing people and delivery together
            through outsourcing. Today, our technical offering connects business
            applications, reporting and automation around clearly defined
            business requirements.
          </p>
          <p>
            Our primary focus is project-based consultancies across sectors.
            We support their own operations and the work they deliver for clients.
            Agencies and other businesses can also bring us a defined technical
            requirement. Each engagement starts with a review of scope and fit.
          </p>
          <p>
            We assess a problem in the context of the tools already in place.
            Sometimes the right answer is a new application. Sometimes it is an
            integration, a better reporting model or a simpler workflow.
          </p>
        </div>
      </section>
      <section className="container network-history">
        <p className="eyebrow">MORYN NETWORK · 2023–2026</p>
        <div>
          <strong>200+</strong>
          <h2>
            Projects completed
            <br />
            across our network.
          </h2>
        </div>
        <p>
          Our project history spans Moryn Network’s delivery work since 2023.
          Today, we bring that delivery focus to software, data and automation.
        </p>
      </section>
      <CTA />
    </>
  );
}
