import type { Metadata } from "next";
import Link from "@/components/TransitionLink";
import { notFound } from "next/navigation";
import { services } from "@/lib/site";
import { PageHero, CTA, Checklist } from "@/components/Primitives";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { StructuredData } from "@/components/StructuredData";
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((s) => s.slug === slug);
  if (!s) return {};
  return pageMetadata(s.name, s.description, `/services/${s.slug}/`);
}
export default async function Service({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = services.find((s) => s.slug === slug);
  if (!s) notFound();
  return (
    <>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "Service", "@id": `${site.domain}/services/${s.slug}/#service`, name: s.name, description: s.description, serviceType: s.name, url: `${site.domain}/services/${s.slug}/`, provider: { "@id": `${site.domain}/#organization` }, audience: { "@type": "BusinessAudience", audienceType: "Project-based consultancies" } }} />
      <PageHero
        label={s.name.toUpperCase()}
        title={s.title}
        description={s.description}
      >
        <Link className="button" href={`/contact/?service=${s.slug}#delivery-brief`}>
          {s.scopeLabel}
        </Link>
      </PageHero>
      <section className="container service-overview">
        <div>
          <p className="eyebrow">THE WORK</p>
          <h2>{s.outcome}</h2>
        </div>
        <Checklist items={s.items} />
      </section>
      <section className="container requirement-grid">
        <article>
          <p className="eyebrow">BEFORE WE BUILD</p>
          <h2>Requirements we establish before implementation</h2>
          <Checklist items={s.inputs} />
        </article>
        <article>
          <p className="eyebrow">AT HANDOVER</p>
          <h2>Deliverables prepared for your team</h2>
          <Checklist items={s.outputs} />
        </article>
      </section>
      <section className="container example-callout">
        <span className="sample-label">Illustrative engagement</span>
        <h2>{s.example}</h2>
        <p>
          A representative engagement. The implementation and acceptance
          criteria would be agreed for your project.
        </p>
        <Link className="text-link" href="/examples/">
          Explore interactive demonstrations
        </Link>
      </section>
      <section className="container scope-note">
        <h2>What the project agreement needs to cover</h2>
        <p>{s.boundaries}</p>
      </section>
      <CTA title={`Plan your ${s.short.toLowerCase()} implementation with us`} label={s.scopeLabel} href={`/contact/?service=${s.slug}#delivery-brief`} />
    </>
  );
}
