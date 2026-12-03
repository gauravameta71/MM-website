import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CTA, Checklist } from "@/components/Primitives";
import { services } from "@/lib/site";
export const metadata: Metadata = pageMetadata("Our capabilities", "Business applications, data reporting and automation. Connected technical delivery for consultancies, with direct and white-label engagements.", "/services/");
export default function Services() {
  return (
    <>
      <PageHero
        label="OUR CAPABILITIES"
        title="Three technical capabilities for consultancy engagements"
        description="Technical execution for your consultancy’s operations or your client’s project. Work with us on a defined requirement or a connected implementation."
      />
      <section className="container service-detail-list">
        {services.map((s, i) => {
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
        <h2>A related technical requirement?</h2>
        <p>
          Share the outcome and the tools already in place. We assess the
          expertise and delivery requirements before agreeing a scope.
          Configuration, integration or a custom build should each earn their place.
        </p>
      </section>
      <CTA title="Choose the capability your next engagement needs" label="Send a technical brief" />
    </>
  );
}
