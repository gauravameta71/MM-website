import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";
export const metadata: Metadata = pageMetadata("Privacy notice", "How Moryn Network Private Limited handles project enquiries, website analytics and information shared through this site.", "/privacy/");
export default function Privacy() {
  return (
    <LegalPage
      title="Privacy notice."
      description="How information shared through this website is handled."
    >
      <p>{site.legalName} operates this website and uses the information described below to respond to enquiries and maintain the service.</p>
      <h2>Project enquiries</h2>
      <p>
        The enquiry form asks for your name, email address, company, project
        context and optional budget. We use those details to assess and respond
        to your enquiry. Please do not include confidential client records,
        credentials or sensitive personal information in the first message.
      </p>
      <h2>Quick enquiries</h2>
      <p>The separate quick-enquiry form asks for your name, email address and question. We use those details to answer your question; a project specification or budget is not required.</p>
      <h2>Form processing</h2>
      <p>
        Enquiry forms are submitted through addresses on morynnetwork.com and forwarded to Formspree for processing. Its service may process the submitted details and technical information needed to operate and protect the forms. You can instead email <a href="mailto:hello@morynnetwork.com">hello@morynnetwork.com</a> directly. Email and hosting providers also process information needed to deliver their services.
      </p>
      <h2>Website operation</h2>
      <p>
        We use Vercel Web Analytics to understand aggregate website use. It does not use analytics cookies. Page-view data can include the page path, referring site, device and browser information, and approximate country. We remove URL query parameters and fragments before sending page views and do not send enquiry contents as analytics events. See <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel’s analytics privacy information</a>.
      </p>
      <p>
        Hosting infrastructure can process ordinary request logs for delivery and security. Interactive demonstrations run in your
        browser using sample data; they do not upload client information.
      </p>
      <h2>Project information</h2>
      <p>
        Access, confidentiality, processing responsibilities and retention for
        actual project data are agreed separately for the engagement. This
        website notice does not replace that agreement.
      </p>
      <h2>Questions and requests</h2>
      <p>
        Contact{" "}
        <a href="mailto:hello@morynnetwork.com">hello@morynnetwork.com</a> with
        questions or requests about information you have shared. Include enough
        context to identify the enquiry without resending sensitive material.
      </p>
    </LegalPage>
  );
}
