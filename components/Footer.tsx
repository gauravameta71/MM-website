import { BriefLink } from "./BriefLink";
import Link from "next/link";
import { Brand } from "./Brand";
import { services, site } from "@/lib/site";

export function Footer() {
  return <footer className="site-footer"><div className="container">
    <div className="site-footer-invitation"><div><span className="site-footer-eyebrow">A CLEAR NEXT STEP</span><h2>Put your next implementation in motion</h2><p>Send a short brief about the outcome you need. We’ll review the requirement and arrange a call.</p></div><div className="site-footer-invitation-actions"><BriefLink className="button button-light" href="/contact/#delivery-brief">Send a short brief</BriefLink><a className="site-footer-direct-email" href={`mailto:${site.email}`}>{site.email}</a></div></div>
    <div className="site-footer-directory">
      <div className="site-footer-profile"><Brand footer /><p>Technical delivery for consultancies. Business applications, reporting and automation, direct or under your brand.</p><dl><div><dt>Primary focus</dt><dd>Project-based consultancies</dd></div><div><dt>Delivery model</dt><dd>Direct & white-label</dd></div></dl><span className="site-footer-heritage">{site.legalName}</span></div>
      <nav aria-label="Footer capabilities"><h3>Capabilities</h3>{services.map(s => <Link key={s.slug} href={`/services/${s.slug}/`}>{s.name}</Link>)}<Link href="/examples/">Reference architectures</Link></nav>
      <nav aria-label="Footer partnership"><h3>Working together</h3><Link href="/white-label/">White-label delivery</Link><Link href="/how-we-work/">Delivery process</Link><Link href="/contact/?engagement=project#delivery-brief">Project enquiries</Link><Link href="/contact/?engagement=ongoing#delivery-brief">Ongoing support</Link></nav>
      <nav aria-label="Footer resources"><h3>Project resources</h3><a href="/resources/delivery-brief.pdf" download>Scope a delivery brief <span className="site-footer-filetype">PDF</span></a><Link href="/services/">Scope & deliverables</Link><Link href="/how-we-work/">Review & handover</Link><a href="/resources/partner-delivery-standard.pdf" download>Partner delivery standard <span className="site-footer-filetype">PDF</span></a></nav>
      <nav aria-label="Footer company and contact"><h3>Company & contact</h3><Link href="/about/">About Moryn</Link><Link href="/contact/">Contact the team</Link><a href={`mailto:${site.email}`}>Email us directly</a>{site.calendarUrl && <a href={site.calendarUrl}>Book a conversation</a>}{site.phone && <a href={`tel:${site.phone}`}>{site.phone}</a>}<Link href="/accessibility/">Accessibility</Link></nav>
    </div>
    <div className="site-footer-commercial"><div><strong>Commercial terms</strong><span>Project-specific quotations and invoicing. Confidentiality, ownership and payment milestones agreed in writing.</span></div><Link href="/how-we-work/">How engagements work</Link></div>
    <div className="site-footer-base"><span>© {new Date().getFullYear()} {site.legalName}.</span><nav aria-label="Footer legal"><Link href="/privacy/">Privacy</Link><Link href="/terms/">Terms</Link><Link href="/accessibility/">Accessibility</Link></nav></div>
  </div></footer>;
}
