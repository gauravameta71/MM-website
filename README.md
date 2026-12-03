# Moryn Network

Technical outsourcing website for project-based consultancies across sectors. Core capabilities cover business applications and portals, data and reporting, and automation and integration. Agencies and other businesses can also enquire about a defined technical requirement. Built with Next.js, React, TypeScript and self-hosted Geist fonts.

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

The production output is static HTML and assets in `out/`. Serve that directory with a static HTTP server or a static hosting provider. `next start` is not used with a static export.

## Vercel CI

`turbo.json` runs the existing root `typecheck` and `test` scripts with the `ci` tag. Turborepo is pinned to 2.11.7, the documented Vercel CI minimum; npm is declared as 10.9.2. Existing scripts and application behaviour are preserved.

Run the same tasks locally with:

```sh
npx turbo run typecheck test
```

The tasks are independent and need no secrets or running services. Type checking caches its incremental `tsconfig.tsbuildinfo` output; tests have no generated outputs. Default tracked inputs are retained, with no additional environment variables or remote-cache configuration.

The production build is not opted into CI because this repository has no existing GitHub Actions build baseline, as required by the setup skill. `dev` and `start` are persistent servers; `install:ci` changes dependencies. These are excluded. No lint or format-check scripts exist. Production builds can still be checked with `npm run build`.

Vercel CI is enabled at repository level before the setup branch is pushed. Its checks are separate from Vercel website deployments. The existing website deployment failed before this setup because its Vercel project used the discontinued Node.js 20.x setting; that project setting requires separate correction.

## Content and contacts

- `lib/site.ts`: capabilities, public email, payments, optional phone and calendar.
- `components/DeliveryStage.tsx` and `lib/demo.ts`: browser-local demonstrations using synthetic sample data.
- `components/EnquiryForm.tsx`: existing Formspree contact endpoint with success, failure and direct-email fallback.
- `app/globals.css`: design tokens, shared layouts and responsive styles.
- `app/calvrenis.css`: transferred Calvrenis layouts and visual styles, scoped to the page content and footer.
- `app/moryn-adaptations.css`: Moryn workspace, enquiry and inner-page adaptations. The existing navigation stays on its original styles.
- `public/resources/project-brief.txt`: downloadable scoping template.

`NEXT_PUBLIC_CONTACT_ENDPOINT` can override the existing Formspree endpoint at build time. Optional `NEXT_PUBLIC_CALENDAR_URL` and `NEXT_PUBLIC_BUSINESS_PHONE` enable verified contact channels. Never put secrets in NEXT_PUBLIC variables. No credentials are required to build.

The form confirms submission only after the endpoint accepts it. Provider delivery to the business inbox must be verified by the owner. QA uses a local mock; no live test enquiry is sent.

## Migration

Academic pages are retired. `vercel.json` defines permanent redirects for the original paths on Vercel. Static transition pages provide a meta-refresh plus an explicit link on other hosts. Academic URLs go to `/service-update/` rather than pretending they were equivalent technical services.

The primary domain in metadata remains https://morynnetwork.com. A separate owner-private review site is configured in `.openai/hosting.json`. Publishing that preview does not change DNS or replace the current business domain.

## Content boundaries

No client logos, invented reviews, performance claims or completed AMP8 case study are included. Demonstrations are labelled as illustrative. The since-2023 reference describes network history. The founding-leadership section is removed. The owner-supplied 200+ project figure is labelled as network-wide history for 2023–2026, not as 200+ technical engagements.

The owner has confirmed bank transfer, Wise and PayPal. Conflicting legacy phone numbers are intentionally not displayed. Confirm a business number, scheduling URL, exact legal entity/registration details and applicable privacy/project terms before replacing the public business site.
