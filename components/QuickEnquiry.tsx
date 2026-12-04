"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, X } from "lucide-react";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

export function QuickEnquiry({ onOpen, onClose, label, className = "button button-small header-cta" }: { onOpen?: () => void; onClose?: () => void; label?: string; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [values, setValues] = useState({ name: "", email: "", message: "" });

  useEffect(() => { setMounted(true); }, []);
  useLayoutEffect(() => {
    if (mounted && open && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [open, mounted]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    if (status === "success") result.current?.focus();
    else if (status === "idle") dialog.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus();
  }, [status, open]);

  function show() {
    onOpen?.();
    setOpen(true);
  }
  function update(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setValues(current => ({ ...current, [event.target.name]: event.target.value }));
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    if (data.get("_gotcha")) return;
    setStatus("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(site.quickEnquiryEndpoint, {
        method: "POST",
        signal: controller.signal,
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, enquiry_type: "General question", _subject: "Moryn Network — Quick enquiry", _gotcha: "" }),
      });
      if (!response.ok) throw new Error("Submission was not accepted");
      setStatus("success");
    } catch { setStatus("error"); }
    finally { window.clearTimeout(timeout); }
  }

  return <>
    <button type="button" className={className} onClick={show} aria-haspopup="dialog" aria-expanded={open} aria-controls={id}>
      {label || <><span className="cta-label-full">Quick enquiry</span><span className="cta-label-short">Enquire</span></>}
    </button>
    {mounted && createPortal(<dialog data-lenis-prevent className="quick-enquiry" id={id} ref={dialog} aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`} onClose={() => { setOpen(false); onClose?.(); }} onClick={event => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.current?.close(); } }}>
      <button type="button" className="quick-enquiry-close" aria-label="Close quick enquiry" onClick={() => dialog.current?.close()}><X size={20} /></button>
      <p className="quick-enquiry-eyebrow">GENERAL ENQUIRIES</p>
      <h2 id={`${id}-title`}>A question before we begin?</h2>
      <p className="quick-enquiry-description" id={`${id}-description`}>Ask about our capabilities, delivery or working together. No project brief needed.</p>
      {status === "success" ? <div className="quick-enquiry-success" ref={result} tabIndex={-1} role="status"><Check size={26} /><h3>Your question has been submitted.</h3><p>We’ll reply to the email address you provided.</p><button type="button" className="quick-enquiry-submit" onClick={() => { setValues({ name: "", email: "", message: "" }); setStatus("idle"); }}>Ask another question</button></div> : <form onSubmit={submit} className="quick-enquiry-form">
        <div className="quick-enquiry-fields"><label htmlFor={`${id}-name`}>Name<input id={`${id}-name`} name="name" autoFocus autoComplete="name" required maxLength={120} value={values.name} onChange={update} placeholder="Your name" /></label><label htmlFor={`${id}-email`}>Email<input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} value={values.email} onChange={update} placeholder="you@company.com" /></label></div>
        <label htmlFor={`${id}-message`}>Your question<textarea id={`${id}-message`} name="message" required maxLength={4000} rows={4} value={values.message} onChange={update} placeholder="What would you like to know?" /></label>
        <div className="honeypot" aria-hidden="true"><label>Leave this blank<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
        {status === "error" && <p className="quick-enquiry-error" role="alert">Your question has not been submitted. Your entries are still here. Try again or <a href={`mailto:${site.quickEnquiryEmail}`}>email us directly</a>.</p>}
        <button className="quick-enquiry-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send question"}</button>
        <p className="quick-enquiry-note">Please leave out confidential information. <a href="/privacy/" target="_blank" rel="noopener">Privacy notice</a></p>
      </form>}
    </dialog>, document.body)}
  </>;
}
