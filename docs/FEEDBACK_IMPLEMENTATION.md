# Website feedback implementation

Owner decisions confirmed on 3 December 2026:

- Keep project-based consultancies as the primary audience, with direct and white-label delivery.
- The registered company name is Moryn Network Private Limited.
- Prices, dates and contractual commitments depend on the project requirements.
- Retain hello@morynnetwork.com. No alternative mailbox, calendar, registration number, address or delivery-lead profile was supplied.

## Applied

- Opaque obsidian service dropdown with a stacking layer and shadow; existing floating header blur and scroll interactions retained.
- White, specific homepage H1; outcome-led page headings and service-specific calls to action.
- Registered company name in About, Contact, footer, legal pages and Organization structured data.
- Unsupported volume/history proof removed from the public pages. No invented case studies, clients, certifications, team size or financial promises.
- Payment-method pills removed from the footer. Project-specific commercial wording replaces them; actual available methods remain documented in the terms.
- Hero brief download replaced with sample deliverables. A branded, two-page fillable PDF brief is linked from Contact, process and footer, with an old-TXT-to-PDF redirect.
- Partner delivery standard PDF describes working decisions to agree; it is not presented as a signed or lawyer-reviewed legal agreement.
- Three reference architectures add use cases, candidate technology, data flow, logical model, controls, acceptance criteria, handover and project-dependent sequencing. Each has a two-page reference scope PDF. Fictional-data demonstrations remain explicitly identified.
- Repeated footer slogan removed; used once on the white-label page.
- Bottom CTA headings centered; legal heading spacing corrected.
- Canonicals and page-specific social metadata added for the 13 primary pages; Organization/WebSite and Service JSON-LD added with the confirmed facts only.
- Existing robots and sitemap already allow the primary pages. Their existence was checked rather than treating a `site:` search as proof of a crawl block.
- Vercel Web Analytics was already enabled on the existing Hobby project. Added the official Next.js client; production-host filtering and query/fragment removal are applied before page-view events. No enquiry data or custom analytics events are sent. Privacy disclosure updated.

## Enquiry processing

The browser submits to `/api/enquiry` on the website's domain. Vercel rewrites that request to the existing Formspree form. This preserves the processing account and static Next.js export rather than introducing an unconfigured email service. Formspree remains disclosed in the privacy notice; the visible form uses a concise privacy link.

This is a same-origin relay backed by the existing processor, not a claim that Formspree has been replaced. Local form checks use an isolated stub and must never send a test message to the live endpoint. A live inbox-delivery check still requires the business owner to send and confirm a real enquiry.

## Deliberately not invented

No 48-hour proposal SLA, 2–8 week delivery guarantee, minimum price, fixed non-solicitation duration, blanket IP promise, new currency support or legal-review claim is published. No fake booking link, leadership identity, office address or registration number is added. The site requests a scoping conversation until a real calendar URL is configured.

## Resource regeneration

Export `architectures` from `lib/architectures.ts` to a temporary JSON file using Node's TypeScript stripping, then run `scripts/generate-resources.py --architectures <absolute-json-path>` with the bundled Python runtime. The generator uses the SIL-licensed Geist fonts from the installed npm package. It verifies the brief's 12 AcroForm fields; final PDFs also require rendered-page inspection and fill/save/reopen checks.

## External indexing

Google Search Console ownership and sitemap submission are external account state. Do not claim they are complete based on source code, robots, schema or a search query. Verify them in Search Console before reporting submission.
