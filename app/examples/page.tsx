import type { Metadata } from "next";
import { PageHero, CTA } from "@/components/Primitives";
import { DeliveryStage } from "@/components/DeliveryStage";
export const metadata: Metadata = {
  title: "Explore the work",
  description:
    "Interactive software, reporting and automation demonstrations using illustrative sample data.",
};
export default function Examples() {
  return (
    <>
      <PageHero
        label="EXPLORE THE WORK"
        title="Make the possibilities tangible."
        description="Try an illustrative reporting view, partner portal and validation workflow. Explore the interaction using fictional sample data."
      />
      <section className="container examples-stage">
        <DeliveryStage />
      </section>
      <section className="container info-band">
        <h2>Useful work starts with real context.</h2>
        <p>
          These interfaces demonstrate possible behaviours. Your sources,
          business rules, operating environment and acceptance criteria
          determine the actual implementation.
        </p>
      </section>
      <CTA />
    </>
  );
}
