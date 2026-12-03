import type { Metadata } from "next";
import Link from "next/link";
import { Code2, ChartNoAxesCombined, Workflow } from "lucide-react";
import { PageHero, CTA, Checklist } from "@/components/Primitives";
import { services } from "@/lib/site";
export const metadata: Metadata = {
  title: "Our capabilities",
  description:
    "Software development, data and reporting, and automation and integration. Three connected capabilities for your next technical project.",
};
const icons = [Code2, ChartNoAxesCombined, Workflow];
export default function Services() {
  return (
    <>
      <PageHero
        label="OUR CAPABILITIES"
        title="The right expertise. A shared outcome."
        description="Three connected disciplines, shaped around the project you need to deliver. Work with us on one defined requirement or a connected implementation."
      />
      <section className="container service-detail-list">
        {services.map((s, i) => {
          const Icon = icons[i];
          return (
            <article key={s.slug}>
              <div className="service-list-copy">
                <img
                  className="service-technology-mark"
                  src={`/technology/${["nextdotjs", "postgresql", "n8n"][i]}.svg`}
                  width="32"
                  height="32"
                  alt=""
                />
                <h2>{s.name}</h2>
                <p>{s.description}</p>
                <Link
                  className="button button-secondary"
                  href={`/services/${s.slug}/`}
                >
                  Explore {s.short.toLowerCase()}
                </Link>
              </div>
              <div>
                <p className="eyebrow">WHAT WE CAN HELP WITH</p>
                <Checklist items={s.items} />
                <p className="outcome-note">{s.outcome}</p>
              </div>
            </article>
          );
        })}
      </section>
      <section className="container info-band">
        <h2>Start with the problem.</h2>
        <p>
          We assess the existing tools and workflow before choosing the
          implementation. Configuration, integration or a custom build should
          each earn their place.
        </p>
      </section>
      <CTA />
    </>
  );
}
