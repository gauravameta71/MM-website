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


## Deliverable-first review — 3 December 2026

- Replaced the hero company ledger and repeated Scope / Review / Handover strip with an explicitly illustrative reporting pack. Removed the intermediate company introduction so working samples follow the trust strip.
- Reused the supplied Moryn wordmark artwork. A native SVG display filter converts its existing ink to white and its light background to alpha; the source PNG remains unchanged. Removed unrelated vendor marks from service navigation and service summaries.
- Added fictional project-controls issue snapshots, project filtering, baseline variance and movement since the previous issue. The earlier reference issue deliberately has no invented prior movement. Dates use UTC calendar-day comparisons.
- Preserved the project-values example and its working period/project filters. Added clear instructions and expandable data tables; mobile shows two readable key metrics.
- Removed the nonfunctional workspace sidebars, text entrance fades and scale reveals. Deliberate anchors arrive immediately; Lenis wheel smoothing and floating-header transitions remain. Milestone movement respects reduced-motion preferences.
- Increased scrolled-header opacity and CTA touch targets. Adjusted typography, grid bounds and sticky offsets. Kept the registered legal name in company/legal information rather than the hero.
- Brief CTAs now say “Send a short brief” and explain brief review before a call. Added a real form anchor plus explicit repeat-click scrolling/focus when already on Contact. Service and white-label links retain contextual prefills.
- Moved reporting sample instructions above controls, compacted the examples intro, and moved supporting technology details into the technical disclosure. Added a concrete Project context prompt.
- Put the automation publication outcome beside Run, including “Publish blocked · Last accepted data retained”. No live form test message was sent.

### Validation

- Production export: 30 static routes. TypeScript and all seven data tests pass.
- Browser checked desktop, 390px and 320px widths; no page-level horizontal overflow in reviewed homepage, contact and services views, including expanded reporting tables.
- Confirmed current/previous issue and project filtering; Last month totals £86,000; invalid batch blocks publication while retaining accepted data.
- Confirmed Contact footer repeat-click reaches the form, focuses the name field, and reporting links preselect Data & Reporting.
- Confirmed sticky headings remain below the index and are fully opaque. Physical-device and cross-browser checks were not performed.


## Hero hierarchy correction — 3 December 2026

Removed the illustrative project-controls card from the hero. The hero now introduces the full technical delivery offering in a single editorial column, with a concise headline, capability description and brief CTA. The detailed fictional project-controls example remains within Data & Reporting. The hero exploration link goes to all capabilities, and the capability heading now reads “See what we build.” Removed the unused hero-card component and styling.


## Animated editorial hero — 3 December 2026

Implemented the approved third concept as responsive native HTML/SVG, with the existing supplied wordmark, floating navigation and Geist typography. The hero now combines a large warm-grey editorial headline with three linked visual windows. Applications shows a project workspace/review state; reporting shows checked sources resolving into a chart; automation shows a validated request travelling to review and system updates. These are explicitly illustrative interfaces, not client results.

Motion follows a restrained 12-second staggered sequence. Previews include a persistent pause/play control, pause outside the viewport and when the document is hidden, and render without animation for reduced-motion preferences. First document load uses a short masked type entrance, preview entrance and header arrival. Returning home through client navigation uses the page transition instead of restarting the text reveal.

Added React 19.3 ViewTransition around the keyed route content, following the installed Next 16.5 view-transitions guide. Internal Link navigation crossfades content with a small vertical offset while the shared header remains stationary. BriefLink now retains Next client navigation and its explicit same-page anchor focus behaviour. Same-page service anchors remain immediate and controls do not fade on arrival. Browsers without View Transition support retain normal navigation; browser Back/Forward deliberately keeps framework scroll/form restoration behaviour.

Navigation opening now uses a short transform/opacity transition and a restrained item stagger for desktop and mobile, with immediate visibility on open, inert hidden links, Escape dismissal and focus return. Existing floating-header scroll easing remains.

Validation: production export and TypeScript pass; all seven reporting/control tests pass. Browser verified the page-in transition while navigating, returning-home entrance suppression, desktop/mobile menu opening and Escape, preview pause state across all three graphics, section-anchor clearance and repeated Contact footer brief focus. Narrow-screen views reviewed at requested 390px and 320px overrides with no observed page overflow. No browser errors observed. Reduced-motion rules checked in source; physical-device and older-browser checks were not performed.


## Navigation and client document refinement - 4 December 2026

- Primary desktop/mobile labels now read Capabilities, Partnerships, Delivery and Company. Existing URLs, keyboard handling, menus and motion remain in place.
- Redesigned the two core footer resources, Delivery Brief and Partner Delivery Standard, as minimal A4 documents using the approved Moryn wordmark, Geist typography, white space, thin rules and a restrained terracotta section marker. Removed the heavy dark banner and replaced conversational headings with concise operating language.
- Both documents remain two pages. Delivery Brief retains all 12 interactive fields, including the confidentiality checkbox; no completed example data is published. Regeneration is available through scripts/generate-resources.py --core-only, preserving the three separate architecture PDFs.
- Reviewed all four rendered pages and a separately filled QA copy. Verified canonical form values, widget appearance streams, field count, page sizes and page-level contact details. Added the PDF binary attribute so Git does not treat PDF object spacing as source-code whitespace.
- Headline options were proposed for selection; the approved hero artwork, previews, animations and service content remain unchanged.


## Enquiry, roadmap and navigation refinement — 4 December 2026

- Consolidated repeated contact calls to action: a concise Enquire action in the shared header, Discuss a project in the hero, and one engagement enquiry link after the three engagement descriptions. Removed the repeated footer invitation and mobile-menu contact button.
- Replaced YOUR FIRM / YOUR COMPANY with YOUR BRAND in the white-label illustrations. Homepage browser and social titles now use Moryn Network; inner page titles use short page names. Added SVG, PNG and Safari mask favicons drawn from the wordmark’s open M geometry.
- Replaced the previous process rail with a responsive, keyboard-operable four-stage roadmap on the homepage and Delivery page. Each stage shows responsibilities and an explicitly illustrative document output. The rail traces once on arrival and the selected stage changes on interaction.
- Added a restrained context-to-scope illustration beside the homepage enquiry, with a one-time document/path entrance. Improved heading/body spacing in What happens next and removed the duplicated divider above it. Responsive enquiry grid tracks and native controls now shrink within the available width.
- Superseded the native React ViewTransition dependency with explicit CSS exit/entrance phases driven by internal Next Link navigation. The header remains stationary, destination content enters after pathname changes, and initial document arrival is animated. External links, downloads and same-page anchors retain their native handling. Reduced-motion users receive immediate visible content. Pending navigation retains legible content and has a recovery timeout.
- The approved headline, hero previews and minimal core PDFs are retained.

Validation: production export, TypeScript and all seven reporting/control tests; desktop and narrow-screen browser review of roadmap selection/keyboard behaviour, enquiry navigation, menu and contact spacing. Browser confirmed the route entrance animation and no console errors in reviewed flows. No live enquiry message submitted. Physical-device and Safari verification were not performed.


## Separate quick enquiries and scroll entrances — 4 December 2026

- Added an accessible native dialog for general questions from the navbar and FAQ question action. It asks only for name, email and question, preserving the separate project-brief route. Includes native validation, honeypot, pending/error/success states, request timeout, retained entries on failure, direct-email fallback and keyboard focus handling. Intended quick-enquiry recipient confirmed by the owner: gaurav@morynnetwork.com; receiving inbox settings remain controlled by Formspree.
- Connected /api/quick-enquiry/ to the owner-supplied https://formspree.io/f/myejgdyo endpoint through a same-domain Vercel rewrite. The project form keeps its existing mzzgvvke endpoint. Both trailing-slash variants are configured and use no-store response headers.
- Removed the unshipped direct SMTP implementation, dependencies, environment example and setup guide after the owner chose Formspree. Restored static Next export and the static production preview. No Google mail authorization is required.
- Added one-time viewport entrances for below-fold content. Initial visible content, direct hash destinations, keyboard focus and reduced-motion preferences bypass the effect. The sticky capability index stays outside animated elements. Content remains readable without JavaScript.
- Updated privacy text to cover both forms and Formspree processing.

Validation: desktop and mobile browser checks covered dialog fields, local failure/retry/success, focus restoration, Escape and viewport-triggered entrances. Local HTTP mocks intercepted submissions; no live test enquiry or email was sent. Production static export (30 routes), TypeScript, all seven reporting/control tests, and the distinct trailing-slash relay mappings passed. Inbox delivery was not verified by a live submission.


## Mobile enquiry placement and navigation symbols — 4 December 2026

- Moved the mobile Enquire action into the expanded navigation with a concise general-question note. The compact mobile header now contains the wordmark and menu toggle; desktop retains its Quick enquiry action.
- Added consistent, decorative line icons to primary navigation, capability links and the mobile examples link. Labels remain the accessible names and primary visual cues; no vendor logos or implied endorsements were introduced.
- Rendered enquiry dialogs in the document body so closing the mobile menu cannot hide or make the open question form inert. Dismissal restores focus to the mobile toggle; desktop restores its own trigger. Existing question values survive closing and reopening.
- Kept mobile menu animation, smooth header behaviour and the configured Formspree endpoint.

Validation: production export, TypeScript and seven existing tests passed. Browser reviewed 390px and 320px mobile overrides plus the 1000px desktop breakpoint: no page overflow, mobile enquiry remains visible, form opens after menu closes, entries persist, Escape/close restore focus and body scrolling, and desktop dropdown/enquiry remain functional. No browser console errors in these flows; no live form submission or physical-device check.


## Advanced hero processing sequence — 4 December 2026

- Replaced the three independent decorative loops with one state-driven 24-second sample job: request capture, linked source records, validation/deduplication, reconciliation, model construction, simulated human review, publication receipts and audit completion. Each loop gets a new sample request/run identifier.
- A deterministic fictional dataset contains 100 source rows, 96 unique records and four duplicates. Accepted counts, duplicate counts, total hours and weekly chart columns are computed from the rows processed so far. Chart totals reconcile to the displayed metric; no client files or external systems are accessed.
- Added typed request capture, active workspace tabs, delivery-state changes, file-read progress, checked counters, chart scan/draw, travelling workflow signals, gated approval, response receipts and concise changing event lines. Preserved the supplied identity, headline, service destinations and restrained palette. The visible label states that this is an illustrative workflow using fictional data.
- Pause freezes the shared processing clock and continuous micro-animation; entrance fades and new label appearances can finish. Replay restarts and resumes the sample. Processing suspends when the preview area leaves the viewport or the document is hidden. Reduced-motion users receive a completed static view. No live status announcements overwhelm assistive technology.
- Reframed the small workspace so its handover and event log stay visible. Tablet layouts stack the three examples with labels beside the interfaces; phone layouts stack each label above its interface. Removed obsolete CSS-only processing styles.

Validation: 30-route production export, TypeScript and all eleven tests passed. Four new tests check dataset reconciliation, every intermediate count/chart total, approval-before-publication ordering and deterministic reset/completion. Browser observed processing, review, successful simulated receipts, stable pause state, replay, offscreen pause and responsive layouts. No simulation requests or messages are sent to external systems. Physical-device, Safari and performance benchmark checks were not performed.


## 5 December 2026 — Film and compact service exploration

- Replaced the three simulated hero previews with the owner-supplied explainer film. The approved headline and enquiry flow remain.
- Used native HTML video controls, a film-derived poster, 16:9 proportions and click-to-load playback. No Vimeo branding, iframe or player script is loaded.
- Encoded the complete film to 1080p60 H.264/AAC, approximately 3.6 MB from the 54.7 MB 4K master.
- Consolidated the three stacked service demonstrations into one tabbed workspace. Existing interactive samples and deep links remain available.
- Retired the unused hero simulation component, state machine, stylesheet and associated simulation-only tests.
