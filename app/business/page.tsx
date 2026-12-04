import Link from "@/components/TransitionLink";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Page moved",
  robots: { index: false, follow: true },
  alternates: { canonical: "/services/" },
};
export default function Moved() {
  return (
    <section className="page-hero container">
      <meta httpEquiv="refresh" content="0;url=/services/" />
      <p className="eyebrow">MORYN NETWORK</p>
      <h1>This page has moved.</h1>
      <p className="page-description">Continue to the current Moryn website.</p>
      <Link className="button" href="/services/">
        Continue
      </Link>
    </section>
  );
}
