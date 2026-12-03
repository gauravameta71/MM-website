import Link from "next/link";
import { Brand } from "./Brand";
import { services, site } from "@/lib/site";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Brand footer />
          <p>Your technical delivery partner.</p>
          <a className="email-link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
        <div className="footer-column">
          <h2>Services</h2>
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}/`}>
              {s.name}
            </Link>
          ))}
          <Link href="/examples/">Explore solutions</Link>
        </div>
        <div className="footer-column">
          <h2>Working with Moryn</h2>
          <Link href="/white-label/">White-label delivery</Link>
          <Link href="/how-we-work/">Our process</Link>
          <a href="/resources/project-brief.txt" download>
            Project brief
          </a>
          <Link href="/contact/">Discuss a project</Link>
        </div>
        <div className="footer-column">
          <h2>Company</h2>
          <Link href="/about/">About Moryn</Link>
          <Link href="/privacy/">Privacy notice</Link>
          <Link href="/terms/">Website terms</Link>
          <Link href="/accessibility/">Accessibility</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Moryn Network{" "}
          <span className="footer-since">Since 2023</span>
        </span>
        <div className="payment-methods">
          <span>Payments</span>
          {site.payments.map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
