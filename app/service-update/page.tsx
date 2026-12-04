import type { Metadata } from "next";
import Link from "@/components/TransitionLink";
import { PageHero } from "@/components/Primitives";
export const metadata: Metadata = {
  title: "Our services have evolved",
  robots: { index: false, follow: true },
};
export default function Update() {
  return (
    <PageHero
      label="MORYN NETWORK"
      title="Our services have evolved."
      description="Moryn’s main website now introduces software, reporting and automation delivery. If you followed an older academic-services link, contact us for help with an existing enquiry."
    >
      <div className="hero-actions">
        <Link href="/services/" className="button">
          Explore technical services
        </Link>
        <Link href="/contact/" className="button button-secondary">
          Contact Moryn
        </Link>
      </div>
    </PageHero>
  );
}
