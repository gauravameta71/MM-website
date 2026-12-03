import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { faqs } from "@/lib/site";
export function PageHero({
  label,
  title,
  description,
  children,
}: {
  label: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="page-hero container">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p className="page-description">{description}</p>
      {children}
    </section>
  );
}
export function CTA({
  title = "Your next project starts with a conversation.",
  description = "Tell us what you need to build, improve or connect. We’ll discuss the scope and the right way forward.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="cta-section">
      <div className="container">
        <p className="eyebrow">LET’S BUILD WHAT’S NEXT</p>
        <h2>{title}</h2>
        <p>{description}</p>
        <Link href="/contact/" className="button">
          Discuss a project
        </Link>
        <a className="quiet-link" href="mailto:hello@morynnetwork.com">
          Or email us directly
        </a>
      </div>
    </section>
  );
}
export function Checklist({ items }: { items: readonly string[] }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>
          <Check size={16} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
export function FAQ() {
  return (
    <section className="section container faq-section">
      <div>
        <p className="eyebrow">A FEW PRACTICAL DETAILS</p>
        <h2>
          Before we
          <br />
          get started.
        </h2>
        <p>Clear expectations make better projects.</p>
        <Link className="text-link" href="/contact/">
          Ask us something else
        </Link>
      </div>
      <div className="faq-list">
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>
              {f.q}
              <Plus size={17} aria-hidden="true" />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
