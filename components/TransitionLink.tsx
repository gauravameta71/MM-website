"use client";
import NextLink from "next/link";
import { useContext, type ComponentProps } from "react";
import { NavigationMotionContext } from "./PageTransition";

export default function TransitionLink({ href, scroll, replace, onNavigate, ...props }: ComponentProps<typeof NextLink>) {
  const navigate = useContext(NavigationMotionContext);
  return <NextLink {...props} href={href} scroll={scroll} replace={replace} onNavigate={event => {
    if (onNavigate) { onNavigate(event); return; }
    if (!navigate || typeof href !== "string") return;
    const destination = new URL(href, window.location.href);
    // Preserve normal anchors, query-only updates, downloads and modified clicks.
    if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;
    event.preventDefault(); navigate(href, scroll, replace);
  }} />;
}
