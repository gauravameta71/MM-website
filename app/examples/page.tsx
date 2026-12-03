import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { PageHero, CTA } from "@/components/Primitives";
import { ReferenceExplorer } from "@/components/ReferenceExplorer";
export const metadata: Metadata = pageMetadata("Reference architectures", "Consultancy reference architectures for operations portals, reporting pipelines and controlled integrations, with interactive examples and delivery scope PDFs.", "/examples/");
export default function Examples() {
  return (
    <>
      <PageHero
        compact
        label="REFERENCE ARCHITECTURES"
        title="Explore sample deliverables"
        description="Try the working examples, then inspect the engineering and handover. These reference designs use fictional data."
      />
      <ReferenceExplorer />
      <section className="container info-band">
        <h2>Your requirements determine the final architecture</h2>
        <p>
          These interfaces demonstrate possible behaviours. Your sources,
          business rules, operating environment and acceptance criteria
          determine the actual implementation.
        </p>
      </section>
      <CTA title="Bring a workflow we can map into a delivery scope" label="Review a technical requirement" />
    </>
  );
}
