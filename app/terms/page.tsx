import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";
export const metadata: Metadata = pageMetadata("Website terms", "Website and engagement information for Moryn Network Private Limited, including scope, ownership, payments and demonstrations.", "/terms/");
export default function Terms() {
  return (
    <LegalPage
      title="Website terms."
      description="The role of this website and the agreements behind our work."
    >
      <p>This website is operated by {site.legalName}. Project services are governed by the agreement for the specific engagement.</p>
      <h2>Information and demonstrations</h2>
      <p>
        This site introduces Moryn Network’s technical services. Examples and
        interactive workspaces are illustrative. They are not client
        endorsements, production systems or a commitment to deliver an
        unspecified result.
      </p>
      <h2>Project agreements</h2>
      <p>
        Services begin under an agreed project scope and commercial arrangement.
        That agreement sets the deliverables, fee, payment points, dates,
        dependencies, acceptance, ownership, confidentiality and support.
        Website descriptions do not replace it.
      </p>
      <h2>Changes and third-party costs</h2>
      <p>
        Additional requirements are assessed for their effect on scope, timing
        and price before implementation. Licences, hosting, operating costs and
        third-party services are included only when explicitly stated in the
        quotation.
      </p>
      <h2>Payment and cancellation</h2>
      <p>
        Bank transfer, Wise and PayPal are available payment methods, subject to
        the agreed invoice arrangements. Payment milestones, cancellation,
        refunds and work already performed are governed by the engagement
        agreement.
      </p>
      <h2>Names and materials</h2>
      <p>
        Do not submit materials you are not authorised to share. Use of client
        names, logos or project work for publication requires permission.
        Third-party names mentioned in service descriptions identify
        technologies; they do not imply endorsement or partnership.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about this site or a proposed engagement can be sent to{" "}
        <a href="mailto:hello@morynnetwork.com">hello@morynnetwork.com</a>.
      </p>
    </LegalPage>
  );
}
