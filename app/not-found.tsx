import Link from "@/components/TransitionLink";
import { PageHero } from "@/components/Primitives";
export default function NotFound() {
  return (
    <PageHero
      label="PAGE NOT FOUND"
      title="Let’s get you back to the work."
      description="This page may have moved as Moryn’s services have evolved."
    >
      <div className="hero-actions">
        <Link className="button" href="/">
          Moryn home
        </Link>
        <Link className="button button-secondary" href="/contact/">
          Contact us
        </Link>
      </div>
    </PageHero>
  );
}
