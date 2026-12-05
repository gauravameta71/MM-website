# Moryn Network

Technical delivery website for project-based consultancies across sectors. Core capabilities cover business applications and portals, data and reporting, and automation and integration. Agencies and other businesses can also enquire about a defined technical requirement. Built with Next.js, React, TypeScript and self-hosted Geist fonts.

## Development

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

## Checks and production build

```sh
npm run typecheck
npm test
npm run build
```

The production output is static HTML and assets in `out/`. Use `npm start` for a local production preview on 127.0.0.1:3100. Vercel handles the same-domain form relays defined in `vercel.json`; a static-only preview uses isolated HTTP mocks for submission checks.

## Vercel CI

`turbo.json` runs the existing root `typecheck` and `test` scripts with the `ci` tag. Turborepo is pinned to 2.11.7, the documented Vercel CI minimum; npm is declared as 10.9.2. Existing scripts and application behaviour are preserved.

Run the same tasks locally with:

```sh
npx turbo run typecheck test
```

The tasks are independent and need no secrets or running services. Type checking caches its incremental `tsconfig.tsbuildinfo` output; tests have no generated outputs. Default tracked inputs are retained, with no additional environment variables or remote-cache configuration.

The production build is not opted into CI because this repository has no existing GitHub Actions build baseline, as required by the setup skill. `dev` and `start` are persistent servers; `install:ci` changes dependencies. These are excluded. No lint or format-check scripts exist. Production builds can still be checked with `npm run build`.

Vercel CI is enabled at repository level before the setup branch is pushed. Its checks are separate from Vercel website deployments. The discontinued Node.js 20.x project setting was corrected to Node.js 26.x and production deployment was verified.

## Content and contacts

- `lib/site.ts`: capabilities, public email, payments, optional phone and calendar.
- `components/DeliveryStage.tsx` and `lib/demo.ts`: browser-local demonstrations using synthetic sample data.
- `components/QuickEnquiry.tsx`: a separate name/email/question dialog in the navbar and FAQs.
- `components/ScrollEntrances.tsx`: one-time viewport entrances, with immediate hash destinations and keyboard focus.
- `components/EnquiryForm.tsx`: project-brief submission with success, failure and direct-email fallback.
- `app/globals.css`: design tokens, shared layouts and responsive styles.
- `app/calvrenis.css`: transferred Calvrenis layouts and visual styles, scoped to the page content and footer.
- `app/moryn-adaptations.css`: Moryn workspace, enquiry and inner-page adaptations. The existing navigation stays on its original styles.
- `public/resources/*.pdf`: fillable delivery brief, partner delivery standard and three reference scopes.
- `components/ReferenceExplorer.tsx` and `lib/architectures.ts`: technical reference designs with data flow, controls and handover.
- `app/feedback.css`: review-driven readability, layout and dropdown refinements.
- `components/WebsiteAnalytics.tsx`: production-only cookieless analytics with URL parameters removed.

The project form uses `/api/enquiry/`; the separate general-question dialog uses `/api/quick-enquiry/`. Vercel relays them to separate Formspree forms: the existing project form (`mzzgvvke`) and the owner-supplied quick-question form (`myejgdyo`). Formspree is disclosed in the privacy notice. Google SMTP credentials are not needed. Optional `NEXT_PUBLIC_CALENDAR_URL` and `NEXT_PUBLIC_BUSINESS_PHONE` enable verified contact channels. Never put secrets in NEXT_PUBLIC variables. No credentials are required to build.

The forms confirm submission only after Formspree accepts the request. This is not a guarantee of inbox delivery, which is controlled by the receiving settings in Formspree. QA uses an isolated local mock; no live enquiry is sent. A failed request preserves the visitor’s entries and provides a direct-email fallback.

## Migration

Academic pages are retired. `vercel.json` defines permanent redirects for the original paths on Vercel. Static transition pages provide a meta-refresh plus an explicit link on other hosts. Academic URLs go to `/service-update/` rather than pretending they were equivalent technical services.

The primary domain in metadata remains https://morynnetwork.com. A separate owner-private review site is configured in `.openai/hosting.json`. Publishing that preview does not change DNS or replace the current business domain.

## Content boundaries

No client logos, invented reviews, performance claims or completed AMP8 case study are included. Demonstrations are labelled as illustrative. Unverified volume/history proof is removed from public copy. The founding-leadership section remains removed. Reference architectures are proposed patterns, not case studies.

The owner has confirmed bank transfer, Wise and PayPal. Conflicting legacy phone numbers are intentionally not displayed. The owner confirmed Moryn Network Private Limited as the registered name. No unconfirmed registration number, address, named delivery lead, scheduling link or legal guarantee is published. Prices and dates follow the project requirements. See docs/FEEDBACK_IMPLEMENTATION.md.

## Homepage film and capability explorer

The hero uses the supplied Moryn Network film through a native HTML video player, without Vimeo embeds, branding or scripts. The full 48-second film is encoded at 1920×1080 / 60 fps with AAC audio and fast-start metadata; the production MP4 is about 3.6 MB. It loads on play (`preload="none"`) and never autoplays. The poster comes from the supplied film. Native controls provide pause, seeking, volume and fullscreen according to the browser. The original 4K master remains outside the repository.

`components/CapabilityExplorer.tsx` presents reporting, automation and applications in a single accessible tabbed workspace. Arrow keys, Home and End operate the tabs. All panels remain mounted so their current filters and results survive capability changes. Existing `#reporting`, `#automation` and `#portals` links still select the corresponding demo. Only the selected panel is visible; the indicator moves without fading the controls or text.

The local static preview server supports MP4 byte ranges for seeking. Production media is served directly by Vercel. No external video-player account or client-side secret is required.
