"use client";
import Link from "./TransitionLink";
import type { AnchorHTMLAttributes } from "react";

// Native anchors also re-scroll when the visitor is already on the same hash.
export function BriefLink({ href = "/contact/#delivery-brief", children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <Link {...props} href={href} onClick={event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const destination = new URL(href, window.location.href);
    const form = document.getElementById("delivery-brief");
    if (destination.origin === window.location.origin && destination.pathname === window.location.pathname && destination.search === window.location.search && form) {
      event.preventDefault();
      form.scrollIntoView({ behavior: "instant", block: "start" });
      form.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
      window.history.replaceState(null, "", destination.href);
    }
  }}>{children}</Link>;
}
