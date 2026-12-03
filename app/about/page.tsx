import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { PageHero, CTA } from "@/components/Primitives";
import { site } from "@/lib/site";
export const metadata: Metadata = pageMetadata("About Moryn", "Moryn Network Private Limited is a technical delivery partner for project-based consultancies, with direct and white-label engagements.", "/about/");
export default function About() {
  return (
    <>
      <PageHero
        label="MORYN NETWORK"
        title="Technical delivery built around your consultancy’s commitments"
        description="Moryn Network Private Limited builds business applications, reporting and automation for project-based consultancies. We support your internal operations and the implementations you deliver for clients."
      />
      <section className="container editorial-grid">
        <h2>Your team defines the business outcome</h2>
        <div>
          <p>
            A consultancy can define a better process without having the
            engineering capacity to implement it. Moryn provides that technical
            execution, connecting applications, data and workflows around an
            agreed business requirement.
          </p>
          <p>
            Our primary focus is project-based consultancies across sectors.
            We support their own operations and the work they deliver for clients.
            Each engagement starts with a review of the existing systems,
            users, dependencies and acceptance criteria.
          </p>
          <p>
            We assess a problem in the context of the tools already in place.
            Sometimes the right answer is a new application. Sometimes it is an
            integration, a better reporting model or a simpler workflow.
          </p>
        </div>
      </section>
      <section className="container company-record">
        <p className="eyebrow">COMPANY INFORMATION</p>
        <dl>
          <div><dt>Registered company</dt><dd>{site.legalName}</dd></div>
          <div><dt>Role</dt><dd>Technical delivery partner</dd></div>
          <div><dt>Business enquiries</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
        </dl>
      </section>
      <CTA title="See how we would approach your implementation" label="Share your requirements" />
    </>
  );
}
