# Direct Google Workspace email delivery

The website sends enquiries through Google Workspace SMTP. It does not require Formspree or another form-processing dashboard. Both form types deliver to the owner-confirmed business inbox, gaurav@morynnetwork.com. Replies address the visitor through Reply-To; the sender remains the authenticated business mailbox.

## Owner setup

1. Sign into the Google account for gaurav@morynnetwork.com and open https://myaccount.google.com/apppasswords. Google requires 2-Step Verification and eligible account policy. Create an app password named Moryn website. If the option is unavailable, stop and use an administrator-approved OAuth or relay connection; do not weaken account protection.
2. In the Vercel mm-website project, add SMTP_USER=gaurav@morynnetwork.com and SMTP_APP_PASSWORD with the generated app password as **server-only** environment variables in Production (and Preview if previews should deliver mail). Never prefix credentials with NEXT_PUBLIC_, put them in source, or paste them into chat.
3. Redeploy only after configuration is complete. Check a real enquiry and its Reply-To with the owner, then confirm receipt in the inbox. No live message was sent during automated QA.

Official references: https://support.google.com/accounts/answer/185833 and https://knowledge.workspace.google.com/admin/gmail/send-email-from-a-printer-scanner-or-app

## Implementation

- Node.js Next Route Handlers: app/api/quick-enquiry/route.ts and app/api/enquiry/route.ts. The site no longer uses output: export because these POST handlers execute at request time. Public pages remain prerendered by Next.
- SMTP uses smtp.gmail.com:465 with TLS and bounded timeouts. The From address comes from server configuration. Recipient and subject are server-controlled; visitor input cannot turn the endpoint into an arbitrary-recipient relay. Message contents are plain text; attachments, filesystem and URL content access are disabled.
- Server validation checks types, lengths and header-injection characters, plus a 32 KiB streamed body limit, same-origin JSON requests and a honeypot. A bounded per-instance limiter allows five requests per 15 minutes. It is best-effort across warm server instances, not a distributed global limit; use Vercel edge rate limiting if stronger protection is needed.
- The application does not log message contents, SMTP credentials or raw SMTP errors. It does not create a separate enquiry database; normal Google mailbox and hosting retention still apply.
- Missing credentials or SMTP rejection returns 503. The UI retains the input and offers a direct email fallback. Success is shown only after SMTP acceptance, which does not prove final inbox placement.

## Verification

Use npm test for request validation, fixed-subject composition, honeypot, body limits, rate expiry, project-context requirements and failure responses. Local UI QA must use an isolated HTTP stub so it cannot contact Google or send to a business inbox. Build and typecheck need no mail credentials.
