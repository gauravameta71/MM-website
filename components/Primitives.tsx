import Link from "./TransitionLink";
import { BriefLink } from "./BriefLink";
import { Check, Plus } from "lucide-react";
import { faqs } from "@/lib/site";
export function PageHero({
  label,
  title,
  description,
  children,
  compact = false,
}: {
  label: string;
  title: string;
  description: string;
  children?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <section className={`page-hero container${compact ? " page-hero-compact" : ""}`}>
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p className="page-description">{description}</p>
      {children}
    </section>
  );
}
export function CTA({
  title = "Get a delivery plan for the work you need to move forward",
  description = "Share the requirement, existing tools and intended outcome. We’ll clarify the scope before proposing fees and a delivery schedule.",
  label = "Discuss a project",
  href = "/contact/#delivery-brief",
}: {
  title?: string;
  description?: string;
  label?: string;
  href?: string;
}) {
  return (
    <section className="cta-section">
      <div className="container">
        <p className="eyebrow">PLAN THE IMPLEMENTATION</p>
        <h2>{title}</h2>
        <p>{description}</p>
        <BriefLink href={href} className="button">
          {label}
        </BriefLink>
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
        <h2>How the partnership works</h2>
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
