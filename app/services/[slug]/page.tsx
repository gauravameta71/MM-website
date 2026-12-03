import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/lib/site";
import { PageHero, CTA, Checklist } from "@/components/Primitives";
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
  return { title: s?.name, description: s?.description };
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
      <PageHero
        label={s.name.toUpperCase()}
        title={s.title}
        description={s.description}
      >
        <Link className="button" href={`/contact/?service=${s.slug}`}>
          Discuss this capability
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
          <h2>What we define together.</h2>
          <Checklist items={s.inputs} />
        </article>
        <article>
          <p className="eyebrow">AT HANDOVER</p>
          <h2>What you receive.</h2>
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
        <h2>Clear boundaries.</h2>
        <p>{s.boundaries}</p>
      </section>
      <CTA />
    </>
  );
}
