export const site = {
  name: "Moryn Network",
  legalName: "Moryn Network Private Limited",
  email: "hello@morynnetwork.com",
  domain: "https://morynnetwork.com",
  contactEndpoint: "/api/enquiry/",
  quickEnquiryEndpoint: "/api/quick-enquiry/",
  quickEnquiryEmail: "gaurav@morynnetwork.com",
  calendarUrl: process.env.NEXT_PUBLIC_CALENDAR_URL || "",
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "",
  payments: ["Bank transfer", "Wise", "PayPal"],
};

export const services = [
  {
    slug: "software-development",
    name: "Business Applications & Portals",
    short: "Software",
    title: "Business applications that keep project work in one place",
    scopeLabel: "Scope a portal build",
    description:
      "Business applications, client portals and internal tools built around the way your projects run.",
    items: [
      "Client & partner portals",
      "Internal business applications",
      "Project requests & approval systems",
      "Application improvements & integrations",
    ],
    outcome:
      "A working application, with ownership and handover agreed from the start.",
    inputs: [
      "User journeys and the decisions the application supports",
      "The current workflow, representative records and existing systems",
      "User roles, access rules and deployment requirements",
    ],
    outputs: [
      "Responsive, accessible interface and agreed functionality",
      "Source code, configuration and deployment notes",
      "Acceptance checks and a practical handover",
    ],
    boundaries:
      "Hosting, third-party subscriptions, content creation and ongoing operations are scoped separately. Access and security requirements are agreed before implementation.",
    example:
      "A partner portal that collects project requests, routes them for review and keeps approved updates in one place.",
  },
  {
    slug: "data-reporting",
    name: "Data & Reporting",
    short: "Data",
    title: "Reporting your team can trace back to the source",
    scopeLabel: "Scope a reporting build",
    description:
      "Connected Excel systems and Power BI reporting, with clear definitions and a repeatable update process.",
    items: [
      "Power BI dashboards & reporting",
      "Advanced Excel systems",
      "Data preparation & modelling",
      "Reconciliation & refresh workflows",
    ],
    outcome:
      "Clear reporting, with traceable calculations and a dependable update process.",
    inputs: [
      "Representative, authorised source files or system access",
      "Agreed metric definitions and control totals",
      "A business reviewer and the reporting audience",
    ],
    outputs: [
      "Reporting model, transformations and agreed views",
      "Source mappings, calculation notes and quality exceptions",
      "Refresh instructions, reconciliation and handover",
    ],
    boundaries:
      "Your business owner confirms metric definitions and source corrections. Licences, automated extraction and historical reconstruction require explicit scope.",
    example:
      "A contract reporting workspace that brings values, changes and action owners together without duplicating totals.",
  },
  {
    slug: "automation-integration",
    name: "Automation & Integration",
    short: "Automation",
    title: "Connected workflows that reduce repetitive handling",
    scopeLabel: "Scope an automation build",
    description:
      "Connect existing tools, automate repeatable steps and add AI where it serves a defined workflow.",
    items: [
      "System & API integrations",
      "Workflow & data automation",
      "Document processing",
      "AI-assisted search & extraction",
    ],
    outcome:
      "A repeatable process with visible exceptions, clear ownership and a way to recover.",
    inputs: [
      "The current process, systems and authorised access",
      "Rules for exceptions, approvals and corrections",
      "An operating owner, cadence and deployment environment",
    ],
    outputs: [
      "Workflow or pipeline with editable implementation assets",
      "Validation, run status and agreed failure handling",
      "Operating instructions and acceptance evidence",
    ],
    boundaries:
      "AI outputs need appropriate verification for their use. Source-system extraction, operating costs, data retention and ongoing monitoring are agreed explicitly.",
    example:
      "An upload-to-report workflow that checks complete batches, flags exceptions and refreshes only accepted information.",
  },
] as const;

export const faqs = [
  {
    q: "Do you only work with consultancies?",
    a: "Project-based consultancies are our primary focus. We also welcome agencies and other businesses with a defined technical requirement. Share the project with us; we assess the expertise, scope and delivery fit before making a commitment.",
  },
  {
    q: "Can you deliver under our brand?",
    a: "Yes. We can work as your external technical delivery team. Branding, client communication, confidentiality and handover responsibilities are agreed before the project starts.",
  },
  {
    q: "Do we need a finished specification?",
    a: "A clear problem and some context are enough for the first discussion. We then confirm the users, inputs, scope, dependencies and acceptance criteria before committing to delivery.",
  },
  {
    q: "Can you work with our existing tools?",
    a: "Yes. We assess the current setup first. Configuration or integration may be more useful than building a replacement. Access and platform constraints form part of the scope.",
  },
  {
    q: "How do you price projects?",
    a: "Fees and timelines depend on your requirements, source systems, access and acceptance criteria. After reviewing the brief, we propose a defined scope, delivery plan and quotation. Payment milestones and the handling of changes are agreed before work begins.",
  },
  {
    q: "Who owns the finished work?",
    a: "Ownership, source files, third-party components and handover rights are documented in the project agreement. We make those responsibilities clear before implementation.",
  },
  {
    q: "Will you publish our name or project?",
    a: "We do not publish client names, logos, project details or materials without authorisation. Public demonstrations on this site use illustrative sample data.",
  },
];
