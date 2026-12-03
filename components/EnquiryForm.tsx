"use client";
import { useEffect, useState } from "react";
import { Check, ChevronDown, CircleAlert, Copy } from "lucide-react";
import { services, site } from "@/lib/site";
export function EnquiryForm() {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [service, setService] = useState("");
  const [values, setValues] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    budget: "",
    relationship: "Direct project",
    nda: false,
  });
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const value = params.get("service");
    if (value && services.some((s) => s.slug === value)) setService(value);
    const engagement = params.get("engagement");
    if (engagement === "white-label") setValues(v => ({ ...v, relationship: "White-label partnership" }));
    if (engagement === "ongoing") setValues(v => ({ ...v, relationship: "Ongoing delivery" }));
  }, []);
  useEffect(() => {
    if (state === "success") document.getElementById("enquiry-result")?.focus();
  }, [state]);
  const update = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) =>
    setValues((v) => ({
      ...v,
      [e.target.name]:
        e.target.type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : e.target.value,
    }));
  const serviceName = services.find((s) => s.slug === service)?.name ||
    (service === "other-technical" ? "Other technical project" : "To discuss");
  const draft = `Name: ${values.name}\nCompany: ${values.company}\nEmail: ${values.email}\nService: ${serviceName}\nWorking arrangement: ${values.relationship}\nBudget: ${values.budget || "To discuss"}\nConfidentiality agreement requested: ${values.nda ? "Yes" : "No"}\n\n${values.message}`;
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const data = new FormData(e.currentTarget);
    if (data.get("_gotcha")) return;
    setState("sending");
    setError("");
    try {
      const response = await fetch(site.contactEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          service: serviceName,
          _subject: "Moryn Network — Project enquiry",
          _gotcha: String(data.get("_gotcha") || ""),
        }),
      });
      if (!response.ok)
        throw new Error("The form service could not accept your enquiry.");
      setState("success");
      document.getElementById("enquiry-result")?.focus();
    } catch {
      setError(
        "Your enquiry has not been submitted. Please try again or send the details directly by email. Your entries are still here.",
      );
      setState("error");
    }
  }
  if (state === "success")
    return (
      <div className="enquiry-success" id="enquiry-result" tabIndex={-1}>
        <span className="success-symbol">
          <Check size={26} />
        </span>
        <p className="eyebrow">ENQUIRY SUBMITTED</p>
        <h2>Thank you for the brief.</h2>
        <p>
          The form service has accepted your enquiry. We’ll use the email you
          provided to continue the conversation.
        </p>
        <button
          className="button button-secondary"
          onClick={() => setState("idle")}
        >
          Review or send another enquiry
        </button>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
    );
  return (
    <form id="delivery-brief" className="enquiry-form" onSubmit={submit}>
      <h2>Share your delivery brief</h2>
      <p>Start with the outcome, the systems in place and any important dates.</p>
      <div className="field-grid">
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={update}
            placeholder="Full name"
            maxLength={120}
          />
        </label>
        <label>
          Work email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={update}
            placeholder="you@company.com"
            maxLength={254}
          />
        </label>
      </div>
      <label>
        Company
        <input
          name="company"
          autoComplete="organization"
          required
          value={values.company}
          onChange={update}
          placeholder="Company or consultancy name"
          maxLength={160}
        />
      </label>
      <div className="field-grid">
        <label>
          What do you need?
          <span className="select-wrap">
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              required
              name="service"
            >
              <option value="">Choose a capability</option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
              <option value="other-technical">Other technical project</option>
              <option value="not-sure">Let’s work it out together</option>
            </select>
            <ChevronDown size={15} />
          </span>
        </label>
        <label>
          Working arrangement
          <span className="select-wrap">
            <select
              value={values.relationship}
              name="relationship"
              onChange={update}
            >
              <option>Direct project</option>
              <option>White-label partnership</option>
              <option>Ongoing delivery</option>
              <option>Existing project support</option>
            </select>
            <ChevronDown size={15} />
          </span>
        </label>
      </div>
      <label>
        Project context
        <textarea
          name="message"
          aria-describedby="project-context-help"
          required
          minLength={20}
          maxLength={6000}
          rows={5}
          value={values.message}
          onChange={update}
          placeholder="What are you building or improving? Include the outcome, existing tools and any important dates."
        />
      </label>
      <p id="project-context-help" className="form-example">For example: “We export P6 updates weekly and need a client-ready progress pack.”</p>
      <details className="enquiry-optional-details">
        <summary>Indicative budget <span>Optional</span></summary>
      <label>
        Indicative budget <span className="optional">(optional)</span>
        <span className="select-wrap">
          <select name="budget" value={values.budget} onChange={update}>
            <option value="">Select a range, or discuss with us</option>
            <option>Under £2,500</option>
            <option>£2,500–£10,000</option>
            <option>£10,000–£25,000</option>
            <option>£25,000+</option>
            <option>Not decided yet</option>
          </select>
          <ChevronDown size={15} />
        </span>
      </label>
      </details>
      <label className="checkbox-label">
        <input
          type="checkbox"
          name="nda"
          checked={values.nda}
          onChange={update}
        />
        I’d like to discuss a confidentiality agreement before sharing details.
      </label>
      <div className="honeypot" aria-hidden="true">
        <label>
          Leave this blank
          <input name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state === "error" && (
        <div className="form-error" role="alert">
          <CircleAlert size={18} />
          <p>{error}</p>
        </div>
      )}
      <button
        className="button submit-button"
        disabled={state === "sending"}
        type="submit"
      >
        {state === "sending" ? "Submitting enquiry…" : "Send project enquiry"}
      </button>
      <p className="form-note">
        Please leave confidential client data out of this first message.
        See how we handle your information in our{" "}
        <a href="/privacy/">privacy notice</a>.
      </p>
      {state === "error" && (
        <a
          className="text-link"
          href={`mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(draft)}`}
        >
          Open this enquiry in your email app
        </a>
      )}
      <div className="email-alternative">
        <span>
          Prefer email? <a href={`mailto:${site.email}`}>{site.email}</a>
        </span>
        <button
          type="button"
          className="icon-button"
          aria-label="Copy contact email"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(site.email);
              setCopied(true);
            } catch {
              setCopied(false);
            }
          }}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
        </button>
        <span className="sr-only" role="status">
          {copied ? "Email address copied." : ""}
        </span>
      </div>
    </form>
  );
}
