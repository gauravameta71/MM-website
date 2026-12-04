"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

// Only below-the-fold sections wait for the viewport. Content stays visible without JS.
export function ScrollEntrances() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    const main = document.getElementById("main");
    if (!main || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const blocks = [...main.querySelectorAll<HTMLElement>(":scope > section:not(.editorial-hero):not(.page-hero):not(.capabilities), .capability-preface, .capability-section > .container")];
    const reveal = (element: HTMLElement, immediate = false) => {
      element.dataset.scrollState = immediate ? "instant" : "revealed";
      observer.unobserve(element);
    };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) reveal(entry.target as HTMLElement); });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.01 });
    blocks.forEach(element => {
      element.classList.add("scroll-entrance");
      const rect = element.getBoundingClientRect();
      if (preference.matches || rect.top < window.innerHeight - 40) element.dataset.scrollState = "instant";
      else { element.dataset.scrollState = "pending"; observer.observe(element); }
    });
    function showTarget(target: Element | null) {
      if (!target) return;
      const containers = blocks.filter(element => element.contains(target));
      if (containers.length) containers.forEach(element => reveal(element,true));
      else {
        // A broad anchor such as #solutions reveals its first block, leaving later
        // service sections ready to enter when the visitor actually scrolls to them.
        const first = blocks.find(element => target.contains(element));
        if (first) reveal(first,true);
      }
    }
    function showHash(hash: string) {
      try { showTarget(hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null); } catch { /* Malformed hashes leave normal navigation intact. */ }
    }
    const anchor = (event: MouseEvent) => {
      const link = (event.target as Element)?.closest?.("a[href]");
      if (!link) return;
      const url = new URL(link.getAttribute("href")!, window.location.href);
      if (url.origin === window.location.origin && url.pathname === window.location.pathname) showHash(url.hash);
    };
    const hashChange = () => showHash(window.location.hash);
    const focus = (event: FocusEvent) => showTarget(event.target as Element);
    const reduce = () => { if (preference.matches) blocks.forEach(element => reveal(element, true)); };
    showHash(window.location.hash);
    document.addEventListener("click", anchor, true);
    main.addEventListener("focusin", focus);
    window.addEventListener("hashchange", hashChange);
    preference.addEventListener("change", reduce);
    return () => {
      observer.disconnect();
      blocks.forEach(element => { element.classList.remove("scroll-entrance"); delete element.dataset.scrollState; });
      document.removeEventListener("click", anchor, true);
      main.removeEventListener("focusin", focus);
      window.removeEventListener("hashchange", hashChange);
      preference.removeEventListener("change", reduce);
    };
  }, [pathname]);
  return null;
}
