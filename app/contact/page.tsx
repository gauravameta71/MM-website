import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { Mail, ShieldCheck, Files, MessageSquare } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { site } from "@/lib/site";
export const metadata: Metadata = pageMetadata("Request a scoping conversation", "Scope a business application, reporting or automation project with Moryn Network Private Limited. Fees and delivery schedules depend on your requirements.", "/contact/");
export default function Contact() {
  return (
    <section className="container contact-layout">
      <div className="contact-intro">
        <p className="eyebrow">LET’S TALK ABOUT THE WORK</p>
        <h1>Let’s scope the work your team needs to deliver</h1>
        <p>
          Tell us what you need to deliver. We’ll discuss the outcome, the
          practical requirements and how we could work together.
        </p>
        <p className="contact-entity">{site.legalName}</p>
        <a className="contact-email" href={`mailto:${site.email}`}>
          <Mail size={19} />
          {site.email}
        </a>
        {site.phone && (
          <a className="contact-email" href={`tel:${site.phone}`}>
            {site.phone}
          </a>
        )}
        {site.calendarUrl && (
          <a href={site.calendarUrl} className="button button-secondary">
            Book a conversation
          </a>
        )}
        <div className="contact-commercial">
          <h2>Every proposal follows the requirements</h2>
          <p>Fees, delivery dates and payment milestones are quoted after reviewing the project. Start with a non-confidential brief; we can arrange a scoping conversation from there.</p>
          <a className="text-link" href="/resources/delivery-brief.pdf" download>Use the fillable delivery brief (PDF)</a>
        </div>
        <div className="contact-next">
          <h2>What happens next</h2>
          <div>
            <MessageSquare size={17} />
            <p>We review the context and discuss the problem you’re solving.</p>
          </div>
          <div>
            <Files size={17} />
            <p>
              We clarify scope, inputs, access and the proposed delivery plan.
            </p>
          </div>
          <div>
            <ShieldCheck size={17} />
            <p>
              You review the quotation and responsibilities before work begins.
            </p>
          </div>
        </div>
        <p className="contact-private">
          Private delivery can start with a confidentiality agreement. We’ll
          agree what can be shared and with whom.
        </p>
      </div>
      <EnquiryForm />
    </section>
  );
}
