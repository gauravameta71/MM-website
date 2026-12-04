"use client";

import { createContext, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ScrollEntrances } from "./ScrollEntrances";

export const InitialEntranceContext = createContext(true);
export const NavigationMotionContext = createContext<null | ((href: string, scroll?: boolean, replace?: boolean) => void)>(null);

export function PageTransition({ children, header }: { children: React.ReactNode; header: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [initialPath] = useState(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);
  const [phase, setPhase] = useState<"entering" | "leaving" | "idle">("entering");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const previousPath = useRef(pathname);
  const clearTimers = useCallback(() => { timers.current.forEach(clearTimeout); timers.current = []; }, []);
  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    clearTimers(); setHasNavigated(true); setPhase("entering");
  }, [pathname, clearTimers]);
  useEffect(() => () => clearTimers(), [clearTimers]);
  const navigate = useCallback((href: string, scroll = true, replace = false) => {
    clearTimers();
    const go = () => { if (replace) router.replace(href, { scroll }); else router.push(href, { scroll }); };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { go(); return; }
    setPhase("leaving");
    // Retain legible content while a destination loads; never hold a blank screen.
    timers.current.push(setTimeout(go, 160));
    timers.current.push(setTimeout(() => setPhase("idle"), 8000));
  }, [router, clearTimers]);
  return <NavigationMotionContext.Provider value={navigate}><InitialEntranceContext.Provider value={!hasNavigated && pathname === initialPath}>
    {header}
    <div className="navigation-progress" data-active={phase === "leaving"} aria-hidden="true"><i /></div>
    {phase === "leaving" && <span className="sr-only" role="status">Loading page</span>}
    <div key={pathname} className="page-transition-content" data-phase={phase} data-initial={!hasNavigated} onAnimationEnd={event => {
      if (event.target === event.currentTarget && event.animationName === "moryn-page-enter") setPhase("idle");
    }}>{children}<ScrollEntrances /></div>
  </InitialEntranceContext.Provider></NavigationMotionContext.Provider>;
}
