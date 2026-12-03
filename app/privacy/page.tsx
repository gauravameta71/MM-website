import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
export const metadata: Metadata = { title: "Privacy notice" };
export default function Privacy() {
  return (
    <LegalPage
      title="Privacy notice."
      description="How information shared through this website is handled."
    >
      <h2>Project enquiries</h2>
      <p>
        The enquiry form asks for your name, email address, company, project
        context and optional budget. We use those details to assess and respond
        to your enquiry. Please do not include confidential client records,
        credentials or sensitive personal information in the first message.
      </p>
      <h2>Form processing</h2>
      <p>
        Enquiries submitted through the form are processed by Formspree. Its
        service may process technical information needed to operate and protect
        the form. You can instead email{" "}
        <a href="mailto:hello@morynnetwork.com">hello@morynnetwork.com</a>{" "}
        directly. Email and hosting providers also process information needed to
        deliver their services.
      </p>
      <h2>Website operation</h2>
      <p>
        This version of the site does not add advertising trackers or an
        analytics script. Hosting infrastructure can process ordinary request
        logs for delivery and security. Interactive demonstrations run in your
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
