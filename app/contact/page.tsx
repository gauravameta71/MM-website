import type { Metadata } from "next";
import { Mail, ShieldCheck, Files, MessageSquare } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { site } from "@/lib/site";
export const metadata: Metadata = {
  title: "Discuss a project",
  description:
    "Discuss a business application, reporting, automation or another technical project with Moryn Network. Direct and white-label outsourcing enquiries welcome.",
};
export default function Contact() {
  return (
    <section className="container contact-layout">
      <div className="contact-intro">
        <p className="eyebrow">LET’S TALK ABOUT THE WORK</p>
        <h1>
          Good projects
          <br />
          start here.
        </h1>
        <p>
          Tell us what you need to deliver. We’ll discuss the outcome, the
          practical requirements and how we could work together. Consultancies,
          agencies and other businesses are welcome to enquire.
        </p>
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
