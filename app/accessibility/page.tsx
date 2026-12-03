import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
export const metadata: Metadata = pageMetadata("Accessibility", "Accessibility features, keyboard navigation and ways to report a barrier on the Moryn Network website.", "/accessibility/");
export default function Accessibility() {
  return (
    <LegalPage
      title="Accessibility."
      description="A website designed to be clear, usable and open to feedback."
    >
      <h2>Using the site</h2>
      <p>
        The site includes a skip link, keyboard-operable navigation, labelled
        form fields, visible focus styles and responsive layouts. Service
        demonstrations can be operated with buttons and selectors.
        Reduced-motion preferences are respected by decorative transitions.
      </p>
      <h2>Reporting a barrier</h2>
      <p>
        If something prevents you from using the site, email{" "}
        <a href="mailto:hello@morynnetwork.com">hello@morynnetwork.com</a>. Tell
        us the page, what you were trying to do and the browser or assistive
        technology you use. You can also use email instead of the enquiry form.
      </p>
      <h2>Ongoing improvement</h2>
      <p>
        Accessibility is part of our review process. This statement describes
        the implementation approach; it does not claim an independent
        certification.
      </p>
    </LegalPage>
  );
}
